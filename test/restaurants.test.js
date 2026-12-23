// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');

process.env.KV_REST_API_URL = 'http://redis.test';
process.env.KV_REST_API_TOKEN = 'x';
const handler = require('../api/restaurants');
const { servesCuisine, cleanWebsite, serversFor } = require('../lib/overpass');
const { CUISINES } = require('../lib/cuisines');
const snapshot = require('../data/restaurants.json');

const LYON = { lat: 45.7578, lon: 4.8321 }, LONDON = { lat: 51.5074, lon: -0.1278 };
const place = (name, lat, lon, cuisine) => ({ type: 'node', lat, lon, tags: { name, amenity: 'restaurant', cuisine } });

// Answers one lookup with a fake map service and store, and records what was sent to each.
async function lookup(body, { live = () => ({ elements: [] }), count = 1, method = 'POST' } = {}) {
    const sent = { map: [], redis: [] };
    global.fetch = async (url, { body: data }) => {
        if (String(url).startsWith('http://redis.test')) { sent.redis.push(data); return Response.json({ result: count }); }
        sent.map.push(decodeURIComponent(data));
        const answer = live(sent.map.length);
        return answer ? Response.json(answer) : new Response('busy', { status: 504 });
    };
    let status, data;
    const res = { setHeader() {}, status(s) { status = s; return this; }, json(d) { data = d; } };
    await handler({ method, body, headers: { 'x-real-ip': '1.2.3.4' } }, res);
    return { status, data, sent };
}

test('one lookup covers every country, nearest first, wherever the visitor is', async () => {
    const elements = [place('Far Sushi', 45.80, 4.90, 'japanese'), place('Near Sushi', 45.758, 4.833, 'japanese'),
        place('Sofra', 45.76, 4.84, 'turkish'), place('Bouchon', 45.76, 4.83, 'french')];
    const { status, data } = await lookup(LYON, { live: () => ({ elements }) });
    assert.equal(status, 200);
    assert.deepEqual(data.countries.Japan.results.map(r => r.name), ['Near Sushi', 'Far Sushi']);
    assert.deepEqual(data.countries.France.results.map(r => r.name), ['Bouchon']);
    assert.equal(data.countries.Kazakhstan.regional.results[0].name, 'Sofra');   // nothing Kazakh, so the closest thing
    assert.equal(Object.keys(data.countries).length, Object.keys(CUISINES).length);
});

test('the nearest branch of a chain is the one kept', async () => {
    const elements = [place('Wasabi', 45.80, 4.90, 'japanese'), place('Wasabi', 45.758, 4.833, 'japanese')];
    const { data } = await lookup(LYON, { live: () => ({ elements }) });
    assert.deepEqual(data.countries.Japan.results.map(r => r.lat), [45.758]);
});

test('the map service only gets a rounded location, and storage gets none', async () => {
    process.env.VERCEL_ENV = 'production';
    try {
        const { sent } = await lookup(LYON);
        assert.ok(sent.map.length && sent.redis.length);
        for (const q of sent.map) assert.match(q, /around:\d+,45\.76,4\.83\)/);
        for (const c of sent.redis) assert.doesNotMatch(c, /45\.|4\.8/);
    } finally { delete process.env.VERCEL_ENV; }
});

test('previews leave the shared database alone', async () => {
    const { sent } = await lookup(LYON);
    assert.equal(sent.redis.length, 0);
});

test('a quiet area is searched wider, and keeps the close places if that fails', async () => {
    // The world server answers the close search, then every server fails the wide one.
    const close = { elements: [place('Trattoria', 45.758, 4.833, 'italian')] };
    const { status, data, sent } = await lookup(LYON, { live: n => n === 1 ? close : null });
    assert.match(sent.map[1], /around:25000/);
    assert.equal(status, 200);
    assert.equal(data.countries.Italy.results.length, 1);
});

test('when the map service is busy, London gets the saved list and elsewhere gets an error', async () => {
    const london = await lookup(LONDON, { live: () => null });
    assert.equal(london.status, 200);
    assert.equal(london.data.saved, true);
    assert.ok(london.data.countries.Fiji.regional.results.length > 0);
    assert.equal((await lookup(LYON, { live: () => null })).status, 502);
});

test('a map query that ran out of time counts as busy, not as no restaurants', async () => {
    const { status } = await lookup(LYON, { live: () => ({ elements: [], remark: 'runtime error: Query timed out' }) });
    assert.equal(status, 502);
});

test('too many lookups are turned away before reaching the map service', async () => {
    process.env.VERCEL_ENV = 'production';
    try {
        const { status, sent } = await lookup(LYON, { count: 1000 });
        assert.equal(status, 429);
        assert.equal(sent.map.length, 0);
    } finally { delete process.env.VERCEL_ENV; }
});

test('anything that is not a spot on Earth is refused', async () => {
    for (const body of [{}, { lat: '45', lon: 4 }, { lat: 91, lon: 0 }, { lat: null, lon: null }, { lat: NaN, lon: 1 }]) {
        assert.equal((await lookup(body)).status, 400);
    }
    assert.equal((await lookup(LYON, { method: 'GET' })).status, 405);
});

test('a spot between two continents is looked up on both', async () => {
    const TUNIS = { lat: 36.8, lon: 10.18 };   // also inside the box for Europe
    const elements = [place('Dar Zarrouk', 36.81, 10.18, 'tunisian')];
    const { data } = await lookup(TUNIS, { live: n => n === 1 ? null : { elements: n === 2 ? [] : elements } });
    assert.equal(data.countries.Tunisia.results.length, 1);
});

test('servers that exclude websites are never used', () => {
    for (const spot of [LYON, LONDON, { lat: 40.7, lon: -74 }, { lat: 35.7, lon: 139.7 }]) {
        assert.ok(serversFor(spot).length > 0);
        assert.ok(serversFor(spot).every(url => !url.includes('overpass-api.de')));
    }
});

test('cuisines match on whole words only', () => {
    const serves = (country, name, cuisine) => servesCuisine(CUISINES[country], name, cuisine);
    assert.ok(!serves('Oman', 'La Roata', 'romanian'));
    assert.ok(!serves('Mali', 'Bilan Cafe', 'somalian'));
    assert.ok(!serves('Laos', 'Haidilao Hot Pot', 'chinese;hot_pot'));
    assert.ok(!serves('United States', 'Paloma', 'south_american'));
    assert.ok(!serves('Switzerland', 'Nona Swiss Cottage', 'italian'));
    assert.ok(serves('Laos', 'Lao Café', ''));
    assert.ok(serves('Somalia', 'LIBAN', 'somalian'));
    assert.ok(serves('Sri Lanka', 'Hoppers', 'curry;sri_lankan'));
});

test('every country in the snapshot has somewhere to go, all of it matching', () => {
    for (const [country, { terms, results, regional }] of Object.entries(snapshot.countries)) {
        assert.deepEqual(terms, CUISINES[country], `${country}: rebuild the saved list`);
        assert.ok(results.length + (regional?.results.length || 0) > 0, country);
        for (const r of results) assert.ok(servesCuisine(CUISINES[country], r.name, r.cuisine.join(';')), `${country}: ${r.name}`);
    }
});

test('website links are always real web links', () => {
    assert.equal(cleanWebsite('www.isarn.co.uk'), 'https://www.isarn.co.uk');
    assert.equal(cleanWebsite('javascript:alert(1)'), null);
    assert.equal(cleanWebsite(null), null);
});
