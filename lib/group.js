// Who may see the group's shared reviews and picks: anyone holding the cookie that
// api/group.js hands out in exchange for the invitation code (the GROUP_CODE env var).

const { createHmac, timingSafeEqual } = require('crypto');
const { cleanText } = require('./redis');

const COOKIE = 'group';
const normalise = code => cleanText(code, 64).toLowerCase();

const groupCode = normalise(process.env.GROUP_CODE);
const secret = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';

// Keyed with the storage token, so a cookie can't be forged or used to work out the code.
// Changing GROUP_CODE signs everybody out.
const tokenFor = code => createHmac('sha256', secret).update(`group:${normalise(code)}`).digest('hex');

function matches(token) {
    if (!groupCode || !secret) return false;   // no code set: nobody gets in
    const given = Buffer.from(String(token ?? '')), expected = Buffer.from(tokenFor(groupCode));
    return given.length === expected.length && timingSafeEqual(given, expected);
}

const inGroup = req => matches((req.cookies || {})[COOKIE]);

module.exports = { COOKIE, tokenFor, matches, inGroup };
