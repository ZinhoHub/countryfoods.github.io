// Builds data/restaurants.json: London restaurant suggestions for every country,
// which is where everyone starts. Also the backup for people using their location in London.
//
// Rather than one Overpass query per country (slow, and Overpass rate-limits), this pulls
// every named restaurant/café/fast-food place in Greater London in ONE query and matches
// them against each country's cuisine terms locally. Run occasionally and commit the result:
//
//   node scripts/build-snapshot.js
//   node scripts/build-snapshot.js path/to/saved-overpass.json   # reuse a previous download

const fs = require('fs');
const path = require('path');
const { CITY, USER_AGENT, serversFor, normalise, byCountry } = require('../lib/overpass');

const OUT = path.join(__dirname, '..', 'data', 'restaurants.json');
const QUERY = `[out:json][timeout:240][maxsize:536870912];
nwr["amenity"~"^(restaurant|cafe|fast_food)$"]["name"](${CITY.bbox});
out center tags;`;

async function download() {
    let lastError;
    for (const url of serversFor({ lat: 51.5, lon: -0.1 })) {
        process.stdout.write(`fetching from ${url} … `);
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': USER_AGENT },
                body: 'data=' + encodeURIComponent(QUERY),
                signal: AbortSignal.timeout(300000)
            });
            const text = await res.text();
            const data = JSON.parse(text);
            if (!Array.isArray(data.elements)) throw new Error('unexpected response');
            console.log(`${data.elements.length} places`);
            return data.elements;
        } catch (err) {
            console.log(`failed (${err.name === 'TimeoutError' ? 'timed out' : err.message.slice(0, 80)})`);
            lastError = err;
        }
    }
    throw lastError;
}

(async () => {
    const source = process.argv[2];
    const elements = source ? JSON.parse(fs.readFileSync(source, 'utf8')).elements : await download();

    const places = normalise(elements, Infinity);
    const countries = byCountry(places, 8);
    const snapshot = { generatedAt: Date.now(), city: CITY.name, source: 'OpenStreetMap', countries };
    const all = Object.values(countries);
    fs.writeFileSync(OUT, JSON.stringify(snapshot) + '\n');
    console.log(`wrote ${OUT}: ${all.length} countries, ${all.filter(c => c.regional).length} using a regional fallback, ${all.filter(c => !c.results.length && !c.regional).length} with nothing at all`);
})().catch(err => { console.error(err); process.exit(1); });
