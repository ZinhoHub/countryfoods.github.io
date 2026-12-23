// The group's data must stay behind the invitation code. Uses a fake in-memory Upstash.
const test = require('node:test');
const assert = require('node:assert');

process.env.KV_REST_API_URL = 'http://fake';
process.env.KV_REST_API_TOKEN = 'storage-token';
process.env.GROUP_CODE = 'Test-Code';

const commands = [], counters = {};
global.fetch = async (_url, { body }) => {
    const [cmd, key] = JSON.parse(body);
    commands.push(cmd);
    const result = cmd === 'INCR' ? (counters[key] = (counters[key] || 0) + 1) : cmd === 'EXPIRE' ? 1 : [];
    return { json: async () => ({ result }) };
};

const group = require('../api/group');
const reviews = require('../api/reviews');
const picks = require('../api/picks');

async function call(handler, method, { body, cookies = {}, ip = '1.1.1.1' } = {}) {
    const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(s) { this.code = s; return this; }, json(d) { this.data = d; return this; } };
    await handler({ method, body, cookies, query: {}, headers: { 'x-real-ip': ip } }, res);
    return res;
}
const tokenIn = res => res.headers['Set-Cookie'].match(/^group=([^;]*)/)[1];

test('without the cookie, no method reaches the shared data', async () => {
    commands.length = 0;
    for (const handler of [reviews, picks])
        for (const method of ['GET', 'POST', 'PUT', 'DELETE'])
            for (const cookies of [{}, { group: '' }, { group: 'Test-Code' }, { group: 'f'.repeat(64) }])
                assert.equal((await call(handler, method, { cookies, body: { country: 'Italy' } })).code, 401);
    assert.deepEqual(commands, []);
});

test('the right code, in any case, opens the shared data', async () => {
    const res = await call(group, 'POST', { body: { code: ' test-CODE ' }, ip: '2.2.2.2' });
    assert.equal(res.code, 200);
    assert.match(res.headers['Set-Cookie'], /HttpOnly; Secure; SameSite=Lax/);
    assert.ok(!JSON.stringify([res.headers, res.data]).toLowerCase().includes('test-code'));
    for (const handler of [reviews, picks])
        assert.equal((await call(handler, 'GET', { cookies: { group: tokenIn(res) } })).code, 200);
});

test('wrong or missing codes give no cookie', async () => {
    for (const body of [{ code: 'nope' }, { code: '' }, {}, { code: ['x'] }]) {
        const res = await call(group, 'POST', { body, ip: '3.3.3.3' });
        assert.equal(res.code, 401);
        assert.equal(res.headers['Set-Cookie'], undefined);
    }
});

test('guessing is cut off per address, then overall', async () => {
    for (let i = 0; i < 10; i++) assert.equal((await call(group, 'POST', { body: { code: 'x' }, ip: '4.4.4.4' })).code, 401);
    assert.equal((await call(group, 'POST', { body: { code: 'Test-Code' }, ip: '4.4.4.4' })).code, 429);
    for (let i = 0; i < 100; i++) await call(group, 'POST', { body: { code: 'x' }, ip: `5.5.5.${i}` });
    assert.equal((await call(group, 'POST', { body: { code: 'Test-Code' }, ip: '6.6.6.6' })).code, 429);
});

test('with no GROUP_CODE set, nobody gets in', async () => {
    const paths = ['../lib/group', '../api/reviews'].map(p => require.resolve(p));
    paths.forEach(p => delete require.cache[p]);
    process.env.GROUP_CODE = '';
    const { tokenFor } = require('../lib/group');
    assert.equal((await call(require('../api/reviews'), 'GET', { cookies: { group: tokenFor('') } })).code, 401);
});
