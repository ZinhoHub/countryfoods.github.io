// The spin must end on the winner without giving it away on the way there.
const test = require('node:test');
const assert = require('node:assert');

global.window = {};
require('../globe.js');
const { rollStops } = window.Globe;

const pool = Array.from({ length: 36 }, (_, i) => i);
const lonOf = c => c * 10 - 180;

test('a roll ends on the winner and never lights the same country twice running', () => {
    for (let n = 0; n < 300; n++) {
        const stops = rollStops(pool, 7, lonOf);
        assert.equal(stops.length, 3);
        assert.equal(stops.at(-1), 7);
        stops.slice(1).forEach((c, i) => assert.notEqual(c, stops[i]));
    }
});

test('the first stop varies widely for the same winner', () => {
    const firsts = new Set();
    for (let n = 0; n < 3000; n++) firsts.add(rollStops(pool, 7, lonOf)[0]);
    assert.ok(firsts.size >= 15);
});

test('a nearly empty pool still works', () => {
    assert.deepEqual(rollStops([7], 7, lonOf), [7]);
    assert.equal(rollStops([7, 8], 7, lonOf).at(-1), 7);
});
