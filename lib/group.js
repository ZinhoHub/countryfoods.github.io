// Which group's reviews and picks a visitor may see, worked out from the cookie that
// api/group.js hands out in exchange for a code. There are two kinds of group:
//   - the home group, whose code is the GROUP_CODE env var
//   - groups visitors create themselves, whose codes are generated here

const { createHmac, randomInt, timingSafeEqual } = require('crypto');
const { cleanText } = require('./redis');

const COOKIE = 'group';
const GROUPS_KEY = 'globalEats:groups';               // created groups: id -> { code, createdAt }
const CREATED_REVIEWS_KEY = 'globalEats:groupReviews'; // how many reviews all created groups hold

const HOME = { home: true, reviews: 'globalEats:reviews', picks: 'globalEats:picks' };
const created = id => ({ id, reviews: `globalEats:group:${id}:reviews`, picks: `globalEats:group:${id}:picks` });

const normalise = code => cleanText(code, 64).toLowerCase();
const groupCode = normalise(process.env.GROUP_CODE);
const secret = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
// GROUP_CODE is only set in production, so without it every group stays shut: previews share the live database.
const open = Boolean(groupCode && secret);

// Keyed with the storage token, so a cookie can't be forged or used to work out the code.
const sign = text => createHmac('sha256', secret).update(text).digest('hex');

function same(given, expected) {
    const a = Buffer.from(String(given ?? '')), b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
}

// Changing GROUP_CODE signs the home group out.
const homeToken = code => sign(`group:${normalise(code)}`);
const isHome = token => open && same(token, homeToken(groupCode));

// Ten characters without lookalikes (no i, l, o, 0, 1): about 49 bits, far too many to guess.
const LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789';
function newCode() {
    const s = Array.from({ length: 10 }, () => LETTERS[randomInt(LETTERS.length)]).join('');
    return `${s.slice(0, 5)}-${s.slice(5)}`;
}

// The id for a generated code, or null if the text can't be one. Spaces and dashes don't matter.
function createdId(code) {
    const plain = normalise(code).replace(/[\s-]/g, '');
    return plain.length === 10 && [...plain].every(c => LETTERS.includes(c)) ? sign(`created:${plain}`).slice(0, 32) : null;
}
const createdToken = id => `${id}.${sign(`member:${id}`)}`;

// The visitor's group, or null if they aren't in one.
function groupOf(req) {
    const token = String((req.cookies || {})[COOKIE] ?? '');
    if (!open) return null;
    if (isHome(token)) return HOME;
    const id = token.split('.')[0];
    return /^[0-9a-f]{32}$/.test(id) && same(token, createdToken(id)) ? created(id) : null;
}

module.exports = { COOKIE, GROUPS_KEY, CREATED_REVIEWS_KEY, open, homeToken, isHome, newCode, createdId, createdToken, groupOf };
