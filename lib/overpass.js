// Everything that talks to OpenStreetMap's Overpass API: query building, mirror failover
// and normalising the raw elements into restaurant records. Shared by the API function
// and the snapshot builder script.

const { CUISINES } = require('./cuisines');

// Greater London bounding box (south, west, north, east).
const CITY = { name: 'London', bbox: '51.28,-0.51,51.70,0.33' };
const TOTAL_BUDGET_MS = 24000;   // stay under the function's 30s limit

function searchUrlFor(country) {
    const terms = CUISINES[country] || [country];
    return `https://www.google.com/maps/search/${encodeURIComponent(`${terms[0]} restaurant ${CITY.name}`)}`;
}
const MAX_RESULTS = 8;
const MIRRORS = [
    'https://z.overpass-api.de/api/interpreter',
    'https://overpass-api.de/api/interpreter',
    'https://lz4.overpass-api.de/api/interpreter',
    'https://overpass.private.coffee/api/interpreter'
];

function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// Whole words only: "omani" must not match "romanian", nor "lao" match "pilao".
const wordsRe = terms => new RegExp(`(?<!\\p{L})(?:${terms.map(t => escapeRegex(t).replace(/ /g, '[ _]')).join('|')})(?!\\p{L})`, 'iu');

// "South American" isn't American food, and "South Sudanese" isn't Sudanese.
const PREFIXED = { american: /(south|latin|central)[ _]american/gi, sudanese: /south[ _]sudanese/gi };
// Names that mention a nationality but aren't that cuisine.
const NAME_TRAPS = /swiss cottage|german doner|dutch kebab|dutch barn|lao dao/i;
// Wrong in OpenStreetMap itself.
const MISTAGGED = { 'massala indian takeaway': 'indian' };

// Does a place, by its name and cuisine tags, serve what these terms describe?
function servesCuisine(terms, name, cuisine, { names = true } = {}) {
    const re = wordsRe(terms);
    const clean = terms.reduce((text, t) => PREFIXED[t] ? text.replace(PREFIXED[t], '') : text, MISTAGGED[name.toLowerCase()] || String(cuisine || ''));
    return re.test(clean) || (names && !NAME_TRAPS.test(name) && re.test(name));
}

// Nearest regional food, closest term first (Uzbek before Turkish for Kazakhstan), then places that
// cook little else. Cuisine tags only, because names mislead here: "Pacific Pizza" isn't Pacific food.
function regionalFor(terms, places) {
    const rank = p => terms.findIndex(t => servesCuisine([t], p.name, p.cuisine.join(';'), { names: false }));
    const ranked = places.map(p => [rank(p), p]).filter(([r]) => r >= 0).sort((a, b) => a[0] - b[0] || a[1].cuisine.length - b[1].cuisine.length).slice(0, MAX_RESULTS);
    return ranked.length ? { terms: [...new Set(ranked.map(([r]) => terms[r]))], results: ranked.map(([, p]) => p) } : null;
}

// OSM websites often lack the https://, and anyone can edit them, so only web links get through.
function cleanWebsite(url) {
    if (!url) return null;
    const full = /^[a-z][a-z0-9+.-]*:/i.test(url) ? url : `https://${url}`;
    return /^https?:\/\/[^\s]+$/i.test(full) ? full : null;
}

function buildQuery(terms, timeoutSec = 12) {
    // "sri lankan" should match the tag "sri_lankan" and the name "Sri Lankan". Overpass has no
    // lookbehind, so whole words are spelled out; servesCuisine does the strict check afterwards.
    const re = `(^|[^a-z])(${terms.map(t => escapeRegex(t).replace(/ /g, '[ _]')).join('|')})([^a-z]|$)`;
    return `[out:json][timeout:${Math.round(Math.max(10, timeoutSec))}];
(
  nwr["amenity"~"^(restaurant|cafe|fast_food)$"]["cuisine"~"${re}",i](${CITY.bbox});
  nwr["amenity"~"^(restaurant|cafe|fast_food)$"]["name"~"${re}",i](${CITY.bbox});
);
out center tags 40;`;
}

async function queryOverpass(query, budgetMs = TOTAL_BUDGET_MS, perRequestMs = 12000) {
    let lastError;
    const deadline = Date.now() + budgetMs;
    for (const url of MIRRORS) {
        const remaining = deadline - Date.now();
        if (remaining < 3000) break;
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'GlobalEats/1.0 (group food challenge site)' },
                body: 'data=' + encodeURIComponent(query),
                signal: AbortSignal.timeout(Math.min(perRequestMs, remaining))
            });
            const text = await res.text();
            if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}: ${text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 160)}`);
            let data;
            try { data = JSON.parse(text); } catch (_) { throw new Error(`${url} -> non-JSON: ${text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 160)}`); }
            if (!Array.isArray(data.elements)) throw new Error(`${url} -> unexpected response`);
            return data.elements;
        } catch (err) {
            lastError = new Error(`${lastError ? lastError.message + ' | ' : ''}${err.name === 'TimeoutError' ? url + ' -> timed out' : err.message}`);
        }
    }
    throw lastError || new Error('All Overpass mirrors failed');
}

function formatAddress(t) {
    const street = [t['addr:housenumber'], t['addr:street']].filter(Boolean).join(' ');
    return [street, t['addr:city'] && t['addr:city'] !== CITY.name ? t['addr:city'] : null, t['addr:postcode']]
        .filter(Boolean).join(', ');
}

function normalise(elements, max = MAX_RESULTS) {
    const seen = new Set();
    const results = [];
    for (const el of elements) {
        const t = el.tags || {};
        if (!t.name) continue;
        const key = t.name.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
        const address = formatAddress(t);
        results.push({
            name: t.name,
            type: t.amenity === 'fast_food' ? 'Fast food' : t.amenity === 'cafe' ? 'Café' : 'Restaurant',
            cuisine: (t.cuisine || '').split(';').map(c => c.trim().replace(/_/g, ' ')).filter(Boolean),
            address,
            website: cleanWebsite(t.website || t['contact:website']),
            phone: t.phone || t['contact:phone'] || null,
            hours: t.opening_hours || null,
            lat, lon,
            mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.name} ${address || CITY.name}`)}`
        });
    }
    // Places with an address or website are more useful — surface them first.
    results.sort((a, b) => (Boolean(b.address) + Boolean(b.website)) - (Boolean(a.address) + Boolean(a.website)));
    return results.slice(0, max);
}

module.exports = { CITY, MIRRORS, TOTAL_BUDGET_MS, buildQuery, queryOverpass, normalise, searchUrlFor, servesCuisine, regionalFor, cleanWebsite };
