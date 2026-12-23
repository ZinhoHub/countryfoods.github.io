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
    const data = await lookup('Fiji', { live: ['A', 'B', 'C'].map(place) });
    assert.equal(data.results.length, 3);
    assert.equal(data.regional, undefined);
});
