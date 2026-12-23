// Creating, joining and leaving a group. The visitor gets a cookie the page's own scripts can't read.
//   GET                 the group this visitor is in, with its code if a visitor created it
//   POST { code }       join
//   POST { create }     start a new group and join it
//   DELETE              forget the group on this device

const { redis, configured, readBody } = require('../lib/redis');
const { COOKIE, GROUPS_KEY, open, homeToken, isHome, newCode, createdId, createdToken, groupOf } = require('../lib/group');

const HOUR = 3600, DAY = 86400;
const TRIES_PER_IP = 10;       // wrong codes per hour
const TRIES_OVERALL = 100;     // wrong codes per hour, for guessing spread over many addresses
const GROUPS_PER_IP = 5;       // created per day
const GROUPS_OVERALL = 100;    // created per day

const cookie = (value, maxAge) => `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
const remember = (res, token) => res.setHeader('Set-Cookie', cookie(token, 365 * DAY));

const counterKey = (what, seconds, who) => `globalEats:${what}:${Math.floor(Date.now() / 1000 / seconds)}:${who}`;
async function count(key, seconds) {
    const n = await redis('INCR', key);
    await redis('EXPIRE', key, seconds);
    return n;
}

async function create(ip, res) {
    const blocked = await count(counterKey('groupsMade', DAY, ip), DAY) > GROUPS_PER_IP
        || await count(counterKey('groupsMade', DAY, 'all'), DAY) > GROUPS_OVERALL;
    if (blocked) return res.status(429).json({ error: 'Too many new groups today. Try again tomorrow.' });

    const code = newCode(), id = createdId(code);
    await redis('HSET', GROUPS_KEY, id, JSON.stringify({ code, createdAt: new Date().toISOString() }));
    remember(res, createdToken(id));
    return res.status(201).json({ joined: true, code });
}

async function join(code, ip, res) {
    const tooMany = () => res.status(429).json({ error: 'Too many tries. Wait an hour and try again.' });

    // Counted before the code is checked, so parallel guesses can't slip past the limit; a right code is uncounted again.
    const mine = counterKey('codeTries', HOUR, ip), all = counterKey('codeTries', HOUR, 'all');
    if (await count(mine, HOUR) > TRIES_PER_IP) return tooMany();

    // Generated codes can't be guessed, so they still work when the overall limit has been hit.
    const id = createdId(code);
    if (id && await redis('HEXISTS', GROUPS_KEY, id)) {
        await redis('DECR', mine);
        remember(res, createdToken(id));
        return res.status(200).json({ joined: true });
    }

    if (await count(all, HOUR) > TRIES_OVERALL) return tooMany();
    const token = homeToken(code);
    if (!isHome(token)) return res.status(401).json({ error: "That code isn't right." });
    await redis('DECR', mine);
    await redis('DECR', all);
    remember(res, token);
    return res.status(200).json({ joined: true });
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    if (req.method === 'DELETE') {
        res.setHeader('Set-Cookie', cookie('', 0));
        return res.status(200).json({ joined: false });
    }
    if (req.method !== 'GET' && req.method !== 'POST') {
        res.setHeader('Allow', 'GET, POST, DELETE');
        return res.status(405).json({ error: 'Method not allowed' });
    }
    if (!configured || !open) return res.status(503).json({ error: 'Groups are not set up here.' });

    try {
        if (req.method === 'GET') {
            const group = groupOf(req);
            const saved = group && !group.home && await redis('HGET', GROUPS_KEY, group.id);
            return res.status(200).json({ joined: Boolean(group), code: saved ? JSON.parse(saved).code : undefined });
        }
        // Vercel sets x-real-ip itself; a visitor can't fake it.
        const ip = req.headers['x-real-ip'] || 'unknown';
        const body = await readBody(req);
        return body.create ? await create(ip, res) : await join(body.code, ip, res);
    } catch (err) {
        return res.status(500).json({ error: 'Something went wrong. Try again.' });
    }
};
