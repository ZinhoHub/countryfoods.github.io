// Joining and leaving the group. POST { code } swaps the invitation code for a cookie
// the page's own scripts can't read; DELETE forgets it on this device.

const { redis, configured, readBody } = require('../lib/redis');
const { COOKIE, tokenFor, matches } = require('../lib/group');

const TRIES_PER_IP = 10;       // per hour
const TRIES_OVERALL = 100;     // per hour, for guessing spread over many addresses

const cookie = (value, maxAge) => `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

async function countTry(who) {
    const key = `globalEats:codeTries:${Math.floor(Date.now() / 3600000)}:${who}`;
    const tries = await redis('INCR', key);
    await redis('EXPIRE', key, 3600);
    return tries;
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    if (req.method === 'DELETE') {
        res.setHeader('Set-Cookie', cookie('', 0));
        return res.status(200).json({ joined: false });
    }
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST, DELETE');
        return res.status(405).json({ error: 'Method not allowed' });
    }
    if (!configured) return res.status(503).json({ error: 'Shared storage is not configured yet.' });

    try {
        // Counted before the code is checked, so parallel guesses can't slip past the limit.
        // Vercel sets x-real-ip itself; a visitor can't fake it.
        const blocked = await countTry(req.headers['x-real-ip'] || 'unknown') > TRIES_PER_IP
            || await countTry('all') > TRIES_OVERALL;
        if (blocked) return res.status(429).json({ error: 'Too many tries. Wait an hour and try again.' });

        const token = tokenFor((await readBody(req)).code);
        if (!matches(token)) return res.status(401).json({ error: "That code isn't right." });

        res.setHeader('Set-Cookie', cookie(token, 365 * 24 * 60 * 60));
        return res.status(200).json({ joined: true });
    } catch (err) {
        return res.status(500).json({ error: 'Something went wrong. Try again.' });
    }
};
