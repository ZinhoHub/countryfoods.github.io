// Everything that talks to OpenStreetMap's Overpass API: query building, mirror failover
// and normalising the raw elements into restaurant records. Shared by the API function
// and the snapshot builder script.

const { CUISINES, REGIONS } = require('./cuisines');

const USER_AGENT = 'GlobalEats/1.0 (+https://countryfoods-github-io.vercel.app)';
// Greater London bounding box (south, west, north, east), for the saved list.
const CITY = { name: 'London', bbox: '51.28,-0.51,51.70,0.33' };
const MAX_RESULTS = 8;
const NEARBY_RESULTS = 16;       // more than the page shows: it re-sorts them from the visitor's exact spot
const RADII_M = [8000, 25000];   // the wide search is only for places with little around; big cities time out on it
const FEW_PLACES = 300;

// overpass-api.de, the best known server, is left out on purpose: its rules exclude websites like this one.
// Private.coffee welcomes any project and covers the world, but is often overloaded. dresel.systems backs it
// up, with one server per continent. These boxes overlap at the edges, where the next one is tried.
const WORLD_SERVER = 'https://overpass.private.coffee/api/interpreter';
const CONTINENTS = [   // path, south, north, west, east
    ['api', 34, 82, -32, 45], ['api-na', 14, 84, -180, -10], ['api-ca', 7, 28, -93, -59], ['api-sa', -56, 13, -93, -33],
    ['api-af', -36, 38, -26, 64], ['api-as', -12, 56, 25, 180], ['api-oc', -56, 29, 110, 180], ['api-oc', -56, 29, -180, -120]
];
const serversFor = ({ lat, lon }) => [WORLD_SERVER, ...CONTINENTS
    .filter(([, south, north, west, east]) => lat >= south && lat <= north && lon >= west && lon <= east)
    .map(([path]) => `https://ovp.dresel.systems/${path}/interpreter`)];

function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// Whole words only: "omani" must not match "romanian", nor "lao" match "pilao".
const wordsCache = new Map();
function wordsRe(terms) {
    const key = terms.join('|');
    if (!wordsCache.has(key)) wordsCache.set(key, new RegExp(`(?<!\\p{L})(?:${terms.map(t => escapeRegex(t).replace(/ /g, '[ _]')).join('|')})(?!\\p{L})`, 'iu'));
    return wordsCache.get(key);
}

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

// Every named place to eat within reach of a spot, matched to countries afterwards.
const nearbyQuery = ({ lat, lon }, radius) => `[out:json][timeout:25];
nwr["amenity"~"^(restaurant|cafe|fast_food)$"]["name"](around:${radius},${lat},${lon});
out center tags;`;

async function queryOverpass(query, servers, deadline) {
    let lastError, answered = false;
    for (const url of [...servers]) {
        const remaining = deadline - Date.now();
        if (remaining < 3000) break;
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': USER_AGENT },
                body: 'data=' + encodeURIComponent(query),
                signal: AbortSignal.timeout(Math.min(url === WORLD_SERVER ? 14000 : 26000, remaining))
            });
            const text = await res.text();
            if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}: ${text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 160)}`);
            let data;
            try { data = JSON.parse(text); } catch (_) { throw new Error(`${url} -> non-JSON: ${text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 160)}`); }
            if (!Array.isArray(data.elements)) throw new Error(`${url} -> unexpected response`);
            // A query that ran out of time still answers 200, with a remark and some or all places missing.
            if (/error/i.test(data.remark || '')) throw new Error(`${url} -> ${data.remark}`);
            // Nothing at all from a continent's server can mean the spot is on the next one.
            if (data.elements.length || url === WORLD_SERVER) return data.elements;
            answered = true;
            servers.splice(servers.indexOf(url), 1);
        } catch (err) {
            servers.splice(servers.indexOf(url), 1);   // so a second search skips it
            lastError = new Error(`${lastError ? lastError.message + ' | ' : ''}${err.name === 'TimeoutError' ? url + ' -> timed out' : err.message}`);
        }
    }
    if (answered) return [];
    throw lastError || new Error('No time left for the map service');
}

function formatAddress(t, defaultCity) {
    const street = [t['addr:housenumber'], t['addr:street']].filter(Boolean).join(' ');
    return [street, t['addr:city'] && t['addr:city'] !== defaultCity ? t['addr:city'] : null, t['addr:postcode']]
        .filter(Boolean).join(', ');
}

function normalise(elements, max = MAX_RESULTS, defaultCity = CITY.name) {
    const seen = new Set();
    const results = [];
    for (const el of elements) {
        const t = el.tags || {};
        if (!t.name) continue;
        const key = t.name.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
        const address = formatAddress(t, defaultCity);
        results.push({
            name: t.name,
            type: t.amenity === 'fast_food' ? 'Fast food' : t.amenity === 'cafe' ? 'Café' : 'Restaurant',
            cuisine: (t.cuisine || '').split(';').map(c => c.trim().replace(/_/g, ' ')).filter(Boolean),
            address,
            website: cleanWebsite(t.website || t['contact:website']),
            phone: t.phone || t['contact:phone'] || null,
            hours: t.opening_hours || null,
            lat, lon,
            mapsUrl: address || defaultCity || lat == null
                ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.name} ${address || defaultCity || ''}`.trim())}`
                : `https://www.google.com/maps/search/${encodeURIComponent(t.name)}/@${lat},${lon},17z`
        });
    }
    // Places with an address or website are more useful — surface them first.
    results.sort((a, b) => (Boolean(b.address) + Boolean(b.website)) - (Boolean(a.address) + Boolean(a.website)));
    return results.slice(0, max);
}

const EARTH_KM = 6371, rad = Math.PI / 180;
function distanceKm(a, b) {
    const h = Math.sin((b.lat - a.lat) * rad / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lon - a.lon) * rad / 2) ** 2;
    return 2 * EARTH_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}
const nearestFirst = (places, spot) => places.filter(p => p.lat != null).map(p => [distanceKm(spot, p), p]).sort((a, b) => a[0] - b[0]).map(([, p]) => p);

// Suggestions for every country at once, so one lookup covers all the countries a visitor picks.
function byCountry(places, max) {
    const countries = {};
    // A plain text search first: running every country's pattern on every place in a big city takes seconds.
    const texts = places.map(p => [`${p.name};${p.cuisine.join(';')}`.toLowerCase().replace(/_/g, ' '), p]);
    const mentioning = terms => texts.filter(([text]) => terms.some(t => text.includes(t))).map(([, p]) => p);
    for (const country of Object.keys(CUISINES)) {
        const results = mentioning(CUISINES[country]).filter(p => servesCuisine(CUISINES[country], p.name, p.cuisine.join(';'))).slice(0, max);
        countries[country] = { terms: CUISINES[country], results };
        // Thin direct coverage: add the nearest regional cuisine so there's still somewhere to go.
        if (results.length < 3 && REGIONS[country]) {
            const regional = regionalFor(REGIONS[country], mentioning(REGIONS[country]).filter(p => !results.includes(p)));
            if (regional) countries[country].regional = regional;
        }
    }
    return countries;
}

async function nearby(spot, budgetMs) {
    const deadline = Date.now() + budgetMs, servers = serversFor(spot);
    let elements = await queryOverpass(nearbyQuery(spot, RADII_M[0]), servers, deadline);
    if (elements.length < FEW_PLACES) {
        try { elements = await queryOverpass(nearbyQuery(spot, RADII_M[1]), servers, deadline); }
        catch (err) { if (!elements.length) throw err; }   // the close ones are still worth showing
    }
    const located = elements.map(el => ({ ...el, lat: el.lat ?? el.center?.lat, lon: el.lon ?? el.center?.lon }));
    // Sorted before normalise, which keeps the first branch of a chain.
    return byCountry(nearestFirst(normalise(nearestFirst(located, spot), Infinity, null), spot), NEARBY_RESULTS);
}

module.exports = { CITY, USER_AGENT, serversFor, queryOverpass, nearby, byCountry, nearestFirst, normalise, servesCuisine, regionalFor, cleanWebsite };
