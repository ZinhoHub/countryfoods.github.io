// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');

process.env.KV_REST_API_URL = 'http://redis.test';
process.env.KV_REST_API_TOKEN = 'x';
const handler = require('../api/restaurants');

async function lookup(country, { cached = null, live = [] } = {}) {
    global.fetch = async url => String(url).startsWith('http://redis.test')
        ? Response.json({ result: cached && JSON.stringify(cached) })
        : Response.json({ elements: live });
    let body;
    const res = { setHeader() {}, status() { return this; }, json(data) { body = data; } };
    await handler({ query: cached ? { country } : { country, refresh: '' } }, res);
    return body;
}

const place = name => ({ lat: 51.5, lon: 0, tags: { name, amenity: 'restaurant' } });

test('a live lookup with no direct match still offers regional places', async () => {
    const data = await lookup('Fiji');
    assert.equal(data.cached, false);
    assert.ok(data.regional.results.length > 0);
});

test('an already cached lookup gets regional places too', async () => {
    const data = await lookup('Fiji', { cached: { country: 'Fiji', results: [], fetchedAt: Date.now() } });
    assert.equal(data.cached, true);
    assert.ok(data.regional.results.length > 0);
});

test('regional places are left out when there are enough direct matches', async () => {
    const data = await lookup('Fiji', { live: ['Fijian A', 'Fijian B', 'Fijian C'].map(place) });
    assert.equal(data.results.length, 3);
    assert.equal(data.regional, undefined);
});

const { servesCuisine, cleanWebsite } = require('../lib/overpass');
const { CUISINES } = require('../lib/cuisines');
const snapshot = require('../data/restaurants.json');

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

test('a wrong match cached earlier is dropped and replaced by regional places', async () => {
    const wrong = { name: 'La Roata', cuisine: ['romanian'], website: null };
    const data = await lookup('Oman', { cached: { country: 'Oman', results: [wrong], fetchedAt: Date.now() } });
    assert.deepEqual(data.results, []);
    assert.ok(data.regional.results.length > 0);
});

test('every country in the snapshot has somewhere to go, all of it matching', () => {
    for (const [country, { results, regional }] of Object.entries(snapshot.countries)) {
        assert.ok(results.length + (regional?.results.length || 0) > 0, country);
        for (const r of results) assert.ok(servesCuisine(CUISINES[country], r.name, r.cuisine.join(';')), `${country}: ${r.name}`);
    }
});

test('website links are always real web links', () => {
    assert.equal(cleanWebsite('www.isarn.co.uk'), 'https://www.isarn.co.uk');
    assert.equal(cleanWebsite('javascript:alert(1)'), null);
    assert.equal(cleanWebsite(null), null);
});
