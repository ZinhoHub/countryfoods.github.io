// Shared review storage. Runs as a Vercel serverless function and stores every review
// in its group's Redis hash, so the whole group sees the same list no matter which device they use.

const { randomUUID } = require('crypto');
const { redis, configured, cleanText, readBody } = require('../lib/redis');
const { groupOf, CREATED_REVIEWS_KEY } = require('../lib/group');

// Anyone can create a group and the storage is a small free plan, so created groups have a ceiling
// each and together. The home group has none.
const REVIEWS_PER_GROUP = 500;
const REVIEWS_IN_CREATED_GROUPS = 20000;

function clampScore(value) {
    const n = parseFloat(value);
    if (Number.isNaN(n)) return 5;
    return Math.min(10, Math.max(1, Math.round(n * 2) / 2));
}

// Only keep the fields we know about, with sane limits, so nobody can stuff junk in the shared list.
function sanitize(body) {
    const b = body && typeof body === 'object' ? body : {};
    const country = cleanText(b.country, 80);
    if (!country) throw Object.assign(new Error('Country is required'), { status: 400 });

    const food = clampScore(b.food), service = clampScore(b.service), vibe = clampScore(b.vibe);
    const overall = parseFloat((food * 0.6 + service * 0.3 + vibe * 0.1).toFixed(1));
    const date = /^\d{4}-\d{2}-\d{2}$/.test(b.date || '') ? b.date : new Date().toISOString().slice(0, 10);

    return {
        country,
        restaurant: cleanText(b.restaurant, 120) || 'Unnamed',
        food, service, vibe, overall,
        // Meals imported from history without scores stay out of rankings until someone rates them.
        unrated: Boolean(b.unrated),
        notes: cleanText(b.notes, 1000),
        date
    };
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    if (!configured) {
        return res.status(503).json({ error: 'Shared storage is not configured yet.' });
    }
    const group = groupOf(req);
    if (!group) return res.status(401).json({ error: 'Enter the group code first.' });

    try {
        switch (req.method) {
            case 'GET': {
                const flat = await redis('HGETALL', group.reviews);
                const reviews = [];
                for (let i = 1; i < (flat || []).length; i += 2) reviews.push(JSON.parse(flat[i]));
                return res.status(200).json(reviews);
            }
            case 'POST': {
                const entry = sanitize(await readBody(req));
                entry.id = randomUUID();
                entry.createdAt = new Date().toISOString();
                if (!group.home) {
                    if (await redis('HLEN', group.reviews) >= REVIEWS_PER_GROUP) return res.status(409).json({ error: 'This group is full. Delete a review to add another.' });
                    if (await redis('INCR', CREATED_REVIEWS_KEY) > REVIEWS_IN_CREATED_GROUPS) {
                        await redis('DECR', CREATED_REVIEWS_KEY);
                        return res.status(409).json({ error: 'The site has no room for more group reviews right now.' });
                    }
                }
                await redis('HSET', group.reviews, entry.id, JSON.stringify(entry));
                return res.status(201).json(entry);
            }
            case 'PUT': {
                const body = await readBody(req);
                const id = cleanText(body.id, 64);
                if (!id) return res.status(400).json({ error: 'Review id is required' });
                const existing = await redis('HGET', group.reviews, id);
                if (!existing) return res.status(404).json({ error: 'Review not found' });
                const entry = { ...JSON.parse(existing), ...sanitize(body), id, updatedAt: new Date().toISOString() };
                await redis('HSET', group.reviews, id, JSON.stringify(entry));
                return res.status(200).json(entry);
            }
            case 'DELETE': {
                const id = cleanText(req.query && req.query.id, 64);
                if (!id) return res.status(400).json({ error: 'Review id is required' });
                const removed = await redis('HDEL', group.reviews, id);
                if (removed && !group.home) await redis('DECR', CREATED_REVIEWS_KEY);
                return res.status(removed ? 200 : 404).json({ deleted: Boolean(removed) });
            }
            default:
                res.setHeader('Allow', 'GET, POST, PUT, DELETE');
                return res.status(405).json({ error: 'Method not allowed' });
        }
    } catch (err) {
        return res.status(err.status || 500).json({ error: err.message || 'Something went wrong' });
    }
};
