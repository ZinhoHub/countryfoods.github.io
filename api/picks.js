// Countries a group has picked but not reviewed yet, shared by everyone in it.
// Stored as a Redis set of country names.

const { redis, configured, cleanText, readBody } = require('../lib/redis');
const { groupOf } = require('../lib/group');
const { CUISINES } = require('../lib/cuisines');

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');

    if (!configured) {
        return res.status(503).json({ error: 'Shared storage is not configured yet.' });
    }
    const group = groupOf(req);
    if (!group) return res.status(401).json({ error: 'Enter the group code first.' });

    try {
        switch (req.method) {
            case 'GET':
                return res.status(200).json(await redis('SMEMBERS', group.picks));
            case 'POST': {
                const country = cleanText((await readBody(req)).country, 80);
                if (!Object.hasOwn(CUISINES, country)) return res.status(400).json({ error: 'Unknown country' });
                await redis('SADD', group.picks, country);
                return res.status(201).json(await redis('SMEMBERS', group.picks));
            }
            case 'DELETE': {
                // ?country=X removes one pick; no query clears them all.
                const country = cleanText(req.query && req.query.country, 80);
                if (country) await redis('SREM', group.picks, country);
                else await redis('DEL', group.picks);
                return res.status(200).json(await redis('SMEMBERS', group.picks));
            }
            default:
                res.setHeader('Allow', 'GET, POST, DELETE');
                return res.status(405).json({ error: 'Method not allowed' });
        }
    } catch (err) {
        return res.status(500).json({ error: err.message || 'Something went wrong' });
    }
};
