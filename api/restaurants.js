// Restaurant suggestions near a visitor, from OpenStreetMap.
// POST { lat, lon } -> { countries: { Hungary: { terms, results, regional? }, ... }, fetchedAt, saved? }
//
// One lookup answers for every country, and the browser keeps it for a week, so the free map
// service gets about one request per visitor per place instead of one per spin.
// Where someone is stays private: it comes in the body (never the URL, which hosts log), is
// rounded to about a kilometre, and isn't stored or logged here.
// If the map service is busy, visitors in London get the saved list in data/restaurants.json.

const { redis, configured, readBody } = require('../lib/redis');
const { CUISINES } = require('../lib/cuisines');
const { CITY, nearby, nearestFirst } = require('../lib/overpass');
const snapshot = require('../data/restaurants.json');

const LOOKUPS_PER_IP = 20;      // per hour
const LOOKUPS_OVERALL = 400;    // per hour, to stay a polite guest of the map service

const withTerms = countries => Object.fromEntries(Object.entries(countries).map(([name, entry]) => [name, { terms: CUISINES[name], ...entry }]));

function savedNear(spot) {
    const [south, west, north, east] = CITY.bbox.split(',').map(Number);
    if (spot.lat < south || spot.lat > north || spot.lon < west || spot.lon > east) return null;
    const countries = Object.fromEntries(Object.entries(snapshot.countries)
        .map(([name, { results, regional }]) => [name, { results: nearestFirst(results, spot), ...(regional && { regional }) }]));
    return { countries: withTerms(countries), fetchedAt: snapshot.generatedAt, saved: true };
}

async function tooMany(who, limit) {
    const key = `globalEats:nearby:${Math.floor(Date.now() / 3600000)}:${who}`;
    const lookups = await redis('INCR', key);
    await redis('EXPIRE', key, 3600);
    return lookups > limit;
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    let spot;
    try {
        const { lat, lon } = await readBody(req);
        spot = { lat: Math.round(lat * 100) / 100, lon: Math.round(lon * 100) / 100 };
        if (typeof lat !== 'number' || typeof lon !== 'number' || !(Math.abs(spot.lat) <= 90 && Math.abs(spot.lon) <= 180)) throw new Error('bad spot');
    } catch (_) { return res.status(400).json({ error: 'Unknown place' }); }

    // Only counted on the real site: previews share its database.
    if (configured && process.env.VERCEL_ENV === 'production') {
        try {
            if (await tooMany(req.headers['x-real-ip'] || 'unknown', LOOKUPS_PER_IP) || await tooMany('all', LOOKUPS_OVERALL)) {
                const saved = savedNear(spot);
                return saved ? res.status(200).json(saved) : res.status(429).json({ error: 'Too many lookups' });
            }
        } catch (_) { /* a storage hiccup shouldn't stop anyone eating */ }
    }

    try {
        return res.status(200).json({ countries: withTerms(await nearby(spot, 50000)), fetchedAt: Date.now() });
    } catch (_) {
        const saved = savedNear(spot);
        return saved ? res.status(200).json(saved) : res.status(502).json({ error: 'The map service is busy' });
    }
};
