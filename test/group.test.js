// Each group's data must stay behind its own code. Uses a fake in-memory Upstash.
const test = require('node:test');
const assert = require('node:assert');

process.env.KV_REST_API_URL = 'http://fake';
process.env.KV_REST_API_TOKEN = 'storage-token';
process.env.GROUP_CODE = 'Test-Code';

const commands = [], db = {};
const hash = k => db[k] ||= {}, set = k => db[k] ||= new Set();
const fake = {
    INCR: k => db[k] = (db[k] || 0) + 1, DECR: k => db[k] = (db[k] || 0) - 1, EXPIRE: () => 1, DEL: k => delete db[k],
    HSET: (k, f, v) => { hash(k)[f] = v; return 1; }, HGET: (k, f) => hash(k)[f] ?? null, HGETALL: k => Object.entries(hash(k)).flat(),
    HDEL: (k, f) => { const had = f in hash(k); delete hash(k)[f]; return Number(had); }, HLEN: k => Object.keys(hash(k)).length, HEXISTS: (k, f) => Number(f in hash(k)),
    SADD: (k, v) => { set(k).add(v); return 1; }, SREM: (k, v) => Number(set(k).delete(v)), SMEMBERS: k => [...set(k)]
};
global.fetch = async (_url, { body }) => {
    const [cmd, ...args] = JSON.parse(body);
    commands.push([cmd, ...args]);
    return { json: async () => ({ result: fake[cmd](...args) }) };
};

const group = require('../api/group');
const reviews = require('../api/reviews');
const picks = require('../api/picks');

async function call(handler, method, { body, cookies = {}, query = {}, ip = '1.1.1.1' } = {}) {
    const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(s) { this.code = s; return this; }, json(d) { this.data = d; return this; } };
    await handler({ method, body, cookies, query, headers: { 'x-real-ip': ip } }, res);
    return res;
}
const cookiesFrom = res => ({ group: res.headers['Set-Cookie'].match(/^group=([^;]*)/)[1] });
const start = ip => call(group, 'POST', { body: { create: true }, ip });
const join = (code, ip) => call(group, 'POST', { body: { code }, ip });

test('without a valid cookie, no method reaches shared data', async () => {
    commands.length = 0;
    const id = 'a'.repeat(32);
    for (const handler of [reviews, picks])
        for (const method of ['GET', 'POST', 'PUT', 'DELETE'])
            for (const token of [undefined, '', 'Test-Code', 'f'.repeat(64), id, `${id}.`, `${id}.${'f'.repeat(64)}`])
                assert.equal((await call(handler, method, { cookies: { group: token }, body: { country: 'Italy' } })).code, 401);
    assert.deepEqual(commands, []);
});

test('the home code, in any case, opens the original keys', async () => {
    const res = await join(' test-CODE ', '2.2.2.2');
    assert.equal(res.code, 200);
    assert.match(res.headers['Set-Cookie'], /HttpOnly; Secure; SameSite=Lax/);
    // Members who joined before groups could be created hold exactly this cookie.
    assert.equal(cookiesFrom(res).group, require('crypto').createHmac('sha256', 'storage-token').update('group:test-code').digest('hex'));
    commands.length = 0;
    for (const handler of [reviews, picks]) assert.equal((await call(handler, 'GET', { cookies: cookiesFrom(res) })).code, 200);
    assert.deepEqual(commands, [['HGETALL', 'globalEats:reviews'], ['SMEMBERS', 'globalEats:picks']]);
    // The home code is never shown, not even to members.
    const info = await call(group, 'GET', { cookies: cookiesFrom(res) });
    assert.deepEqual(info.data, { joined: true, code: undefined });
    assert.ok(!JSON.stringify([res.headers, res.data]).toLowerCase().includes('test-code'));
});

test('a created group shares one list, apart from every other group', async () => {
    const a = await start('3.0.0.1'), b = await start('3.0.0.2'), home = await join('test-code', '3.0.0.3');
    assert.match(a.data.code, /^[a-z2-9]{5}-[a-z2-9]{5}$/);
    const mate = await join(a.data.code.toUpperCase().replace('-', ' '), '3.0.0.4');
    const [A, B, H, M] = [a, b, home, mate].map(cookiesFrom);
    assert.deepEqual((await call(group, 'GET', { cookies: M })).data, { joined: true, code: a.data.code });

    const entry = (await call(reviews, 'POST', { cookies: A, body: { country: 'Italy' } })).data;
    await call(picks, 'POST', { cookies: A, body: { country: 'Peru' } });
    assert.equal((await call(reviews, 'GET', { cookies: M })).data[0].id, entry.id);
    assert.deepEqual((await call(picks, 'GET', { cookies: M })).data, ['Peru']);
    for (const cookies of [B, H]) {
        assert.deepEqual((await call(reviews, 'GET', { cookies })).data, []);
        assert.deepEqual((await call(picks, 'GET', { cookies })).data, []);
        assert.equal((await call(reviews, 'PUT', { cookies, body: { id: entry.id, country: 'Italy' } })).code, 404);
        assert.equal((await call(reviews, 'DELETE', { cookies, query: { id: entry.id } })).code, 404);
        await call(picks, 'DELETE', { cookies });
    }
    assert.deepEqual((await call(picks, 'GET', { cookies: A })).data, ['Peru']);
    assert.equal(db['globalEats:groupReviews'], 1);
    assert.equal((await call(reviews, 'DELETE', { cookies: M, query: { id: entry.id } })).code, 200);
    assert.equal(db['globalEats:groupReviews'], 0);
});

test('created groups cannot fill the storage; the home group is never capped', async () => {
    const A = cookiesFrom(await start('4.0.0.1')), H = cookiesFrom(await join('test-code', '4.0.0.2'));
    const add = cookies => call(reviews, 'POST', { cookies, body: { country: 'Italy' } });
    db['globalEats:groupReviews'] = 20000;
    assert.equal((await add(A)).code, 409);
    assert.equal(db['globalEats:groupReviews'], 20000);
    assert.equal((await add(H)).code, 201);
    db['globalEats:groupReviews'] = 0;
    for (let i = 0; i < 500; i++) assert.equal((await add(A)).code, 201);
    assert.equal((await add(A)).code, 409);
    assert.equal((await call(picks, 'POST', { cookies: A, body: { country: 'x'.repeat(80) } })).code, 400);
});

test('one address can only start a few groups a day', async () => {
    for (let i = 0; i < 5; i++) assert.equal((await start('5.0.0.1')).code, 201);
    const res = await start('5.0.0.1');
    assert.equal(res.code, 429);
    assert.equal(res.headers['Set-Cookie'], undefined);
});

test('wrong or missing codes give no cookie', async () => {
    for (const code of ['nope', '', undefined, ['x'], 'abcde-fghjk']) {
        const res = await join(code, '6.0.0.1');
        assert.equal(res.code, 401);
        assert.equal(res.headers['Set-Cookie'], undefined);
    }
});

test('guessing is cut off per address, then overall; right codes do not count', async () => {
    const made = (await start('7.0.0.1')).data.code;
    for (let i = 0; i < 15; i++) assert.equal((await join('test-code', '7.0.0.2')).code, 200);
    for (let i = 0; i < 10; i++) assert.equal((await join('x', '7.0.0.3')).code, 401);
    assert.equal((await join('test-code', '7.0.0.3')).code, 429);
    for (let i = 0; i < 100; i++) await join('x', `7.0.1.${i}`);
    assert.equal((await join('test-code', '7.0.0.4')).code, 429);
    assert.equal((await join(made, '7.0.0.4')).code, 200);   // someone hammering the home code can't lock created groups
});

test('with no GROUP_CODE set, as on preview deployments, every group is shut', async () => {
    const made = cookiesFrom(await start('8.0.0.1'));
    ['../lib/group', '../api/reviews', '../api/group'].forEach(p => delete require.cache[require.resolve(p)]);
    process.env.GROUP_CODE = '';
    const { homeToken } = require('../lib/group');
    for (const cookies of [made, { group: homeToken('') }]) assert.equal((await call(require('../api/reviews'), 'GET', { cookies })).code, 401);
    assert.equal((await call(require('../api/group'), 'POST', { body: { create: true }, ip: '8.0.0.2' })).code, 503);
});
