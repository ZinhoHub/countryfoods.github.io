// Builds data/towns.txt, the list behind "type a town": every place of 5,000+ people, biggest first,
// one "name|region|country code|lat|lon" per line,
// plus a second name for some well-known cities. The data is GeoNames (CC BY 4.0), by way of two
// npm packages that the site itself doesn't need:
//
//   npm install --no-save all-the-cities cities.json && node scripts/build-towns.js

const fs = require('fs');
const path = require('path');
const towns = require('all-the-cities');
const regions = Object.fromEntries(require('cities.json/admin1.json').map(r => [r.code, r.name]));

// GeoNames gives one name each, sometimes the English one and sometimes the local one.
const OTHER_NAMES = {
    'DE:Munich': 'München', 'DE:Köln': 'Cologne', 'DE:Nürnberg': 'Nuremberg', 'AT:Vienna': 'Wien', 'IT:Rome': 'Roma', 'IT:Milan': 'Milano',
    'IT:Naples': 'Napoli', 'IT:Turin': 'Torino', 'IT:Florence': 'Firenze', 'IT:Venice': 'Venezia', 'IT:Genoa': 'Genova', 'CZ:Prague': 'Praha',
    'PL:Warsaw': 'Warszawa', 'PT:Lisbon': 'Lisboa', 'ES:Sevilla': 'Seville', 'BE:Brussels': 'Bruxelles', 'BE:Antwerpen': 'Antwerp', 'BE:Gent': 'Ghent',
    'DK:Copenhagen': 'København', 'SE:Göteborg': 'Gothenburg', 'CH:Genève': 'Geneva', 'NL:The Hague': 'Den Haag',
    'GR:Athens': 'Athina', 'RO:Bucharest': 'București', 'RS:Belgrade': 'Beograd', 'RU:Moscow': 'Moskva', 'MX:Mexico City': 'Ciudad de México',
    'UA:Kyiv': 'Kiev', 'IN:Bengaluru': 'Bangalore', 'IN:Mumbai': 'Bombay', 'US:New York City': 'NYC'
};
const clean = s => String(s || '').replace(/[|\n]/g, ' ');
const lines = towns
    .filter(t => t.population >= 5000 && !/^PPL[HQWX]$/.test(t.featureCode))   // no abandoned places or city districts
    .sort((a, b) => b.population - a.population)
    .map(t => [clean(t.name), clean(regions[`${t.country}.${t.adminCode}`]), t.country,
        t.loc.coordinates[1].toFixed(2), t.loc.coordinates[0].toFixed(2), OTHER_NAMES[`${t.country}:${t.name}`]].filter(v => v !== undefined).join('|'));
fs.writeFileSync(path.join(__dirname, '..', 'data', 'towns.txt'), lines.join('\n') + '\n');
console.log(`${lines.length} towns`);
