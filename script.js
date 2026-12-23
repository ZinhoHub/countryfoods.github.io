const countriesFull = [
    {name: "Afghanistan", code: "AF", continent: "Asia"}, {name: "Albania", code: "AL", continent: "Europe"}, {name: "Algeria", code: "DZ", continent: "Africa"},
    {name: "Andorra", code: "AD", continent: "Europe"}, {name: "Angola", code: "AO", continent: "Africa"}, {name: "Antigua and Barbuda", code: "AG", continent: "Americas"},
    {name: "Argentina", code: "AR", continent: "Americas"}, {name: "Armenia", code: "AM", continent: "Asia"}, {name: "Australia", code: "AU", continent: "Oceania"},
    {name: "Austria", code: "AT", continent: "Europe"}, {name: "Azerbaijan", code: "AZ", continent: "Asia"}, {name: "Bahamas", code: "BS", continent: "Americas"},
    {name: "Bahrain", code: "BH", continent: "Asia"}, {name: "Bangladesh", code: "BD", continent: "Asia"}, {name: "Barbados", code: "BB", continent: "Americas"},
    {name: "Belarus", code: "BY", continent: "Europe"}, {name: "Belgium", code: "BE", continent: "Europe"}, {name: "Belize", code: "BZ", continent: "Americas"},
    {name: "Benin", code: "BJ", continent: "Africa"}, {name: "Bhutan", code: "BT", continent: "Asia"}, {name: "Bolivia", code: "BO", continent: "Americas"},
    {name: "Bosnia and Herzegovina", code: "BA", continent: "Europe"}, {name: "Botswana", code: "BW", continent: "Africa"}, {name: "Brazil", code: "BR", continent: "Americas"},
    {name: "Brunei", code: "BN", continent: "Asia"}, {name: "Bulgaria", code: "BG", continent: "Europe"}, {name: "Burkina Faso", code: "BF", continent: "Africa"},
    {name: "Burundi", code: "BI", continent: "Africa"}, {name: "Cabo Verde", code: "CV", continent: "Africa"}, {name: "Cambodia", code: "KH", continent: "Asia"},
    {name: "Cameroon", code: "CM", continent: "Africa"}, {name: "Canada", code: "CA", continent: "Americas"}, {name: "Central African Republic", code: "CF", continent: "Africa"},
    {name: "Chad", code: "TD", continent: "Africa"}, {name: "Chile", code: "CL", continent: "Americas"}, {name: "China", code: "CN", continent: "Asia"},
    {name: "Colombia", code: "CO", continent: "Americas"}, {name: "Comoros", code: "KM", continent: "Africa"}, {name: "Congo", code: "CG", continent: "Africa"},
    {name: "DR Congo", code: "CD", continent: "Africa"}, {name: "Côte d'Ivoire", code: "CI", continent: "Africa"}, {name: "Costa Rica", code: "CR", continent: "Americas"}, {name: "Croatia", code: "HR", continent: "Europe"},
    {name: "Cuba", code: "CU", continent: "Americas"}, {name: "Cyprus", code: "CY", continent: "Asia"}, {name: "Czechia", code: "CZ", continent: "Europe"},
    {name: "Denmark", code: "DK", continent: "Europe"}, {name: "Djibouti", code: "DJ", continent: "Africa"}, {name: "Dominica", code: "DM", continent: "Americas"},
    {name: "Dominican Republic", code: "DO", continent: "Americas"}, {name: "Ecuador", code: "EC", continent: "Americas"}, {name: "Egypt", code: "EG", continent: "Africa"},
    {name: "El Salvador", code: "SV", continent: "Americas"}, {name: "Equatorial Guinea", code: "GQ", continent: "Africa"}, {name: "Eritrea", code: "ER", continent: "Africa"},
    {name: "Estonia", code: "EE", continent: "Europe"}, {name: "Eswatini", code: "SZ", continent: "Africa"}, {name: "Ethiopia", code: "ET", continent: "Africa"},
    {name: "Fiji", code: "FJ", continent: "Oceania"}, {name: "Finland", code: "FI", continent: "Europe"}, {name: "France", code: "FR", continent: "Europe"},
    {name: "Gabon", code: "GA", continent: "Africa"}, {name: "Gambia", code: "GM", continent: "Africa"}, {name: "Georgia", code: "GE", continent: "Asia"},
    {name: "Germany", code: "DE", continent: "Europe"}, {name: "Ghana", code: "GH", continent: "Africa"}, {name: "Greece", code: "GR", continent: "Europe"},
    {name: "Grenada", code: "GD", continent: "Americas"}, {name: "Guatemala", code: "GT", continent: "Americas"}, {name: "Guinea", code: "GN", continent: "Africa"},
    {name: "Guinea-Bissau", code: "GW", continent: "Africa"}, {name: "Guyana", code: "GY", continent: "Americas"}, {name: "Haiti", code: "HT", continent: "Americas"},
    {name: "Honduras", code: "HN", continent: "Americas"}, {name: "Hungary", code: "HU", continent: "Europe"}, {name: "Iceland", code: "IS", continent: "Europe"},
    {name: "India", code: "IN", continent: "Asia"}, {name: "Indonesia", code: "ID", continent: "Asia"}, {name: "Iran", code: "IR", continent: "Asia"},
    {name: "Iraq", code: "IQ", continent: "Asia"}, {name: "Ireland", code: "IE", continent: "Europe"}, {name: "Israel", code: "IL", continent: "Asia"},
    {name: "Italy", code: "IT", continent: "Europe"}, {name: "Jamaica", code: "JM", continent: "Americas"}, {name: "Japan", code: "JP", continent: "Asia"},
    {name: "Jordan", code: "JO", continent: "Asia"}, {name: "Kazakhstan", code: "KZ", continent: "Asia"}, {name: "Kenya", code: "KE", continent: "Africa"},
    {name: "Kiribati", code: "KI", continent: "Oceania"}, {name: "North Korea", code: "KP", continent: "Asia"}, {name: "South Korea", code: "KR", continent: "Asia"},
    {name: "Kuwait", code: "KW", continent: "Asia"}, {name: "Kyrgyzstan", code: "KG", continent: "Asia"}, {name: "Laos", code: "LA", continent: "Asia"},
    {name: "Latvia", code: "LV", continent: "Europe"}, {name: "Lebanon", code: "LB", continent: "Asia"}, {name: "Lesotho", code: "LS", continent: "Africa"},
    {name: "Liberia", code: "LR", continent: "Africa"}, {name: "Libya", code: "LY", continent: "Africa"}, {name: "Liechtenstein", code: "LI", continent: "Europe"},
    {name: "Lithuania", code: "LT", continent: "Europe"}, {name: "Luxembourg", code: "LU", continent: "Europe"}, {name: "Madagascar", code: "MG", continent: "Africa"},
    {name: "Malawi", code: "MW", continent: "Africa"}, {name: "Malaysia", code: "MY", continent: "Asia"}, {name: "Maldives", code: "MV", continent: "Asia"},
    {name: "Mali", code: "ML", continent: "Africa"}, {name: "Malta", code: "MT", continent: "Europe"}, {name: "Marshall Islands", code: "MH", continent: "Oceania"},
    {name: "Mauritania", code: "MR", continent: "Africa"}, {name: "Mauritius", code: "MU", continent: "Africa"}, {name: "Mexico", code: "MX", continent: "Americas"},
    {name: "Micronesia", code: "FM", continent: "Oceania"}, {name: "Moldova", code: "MD", continent: "Europe"}, {name: "Monaco", code: "MC", continent: "Europe"},
    {name: "Mongolia", code: "MN", continent: "Asia"}, {name: "Montenegro", code: "ME", continent: "Europe"}, {name: "Morocco", code: "MA", continent: "Africa"},
    {name: "Mozambique", code: "MZ", continent: "Africa"}, {name: "Myanmar", code: "MM", continent: "Asia"}, {name: "Namibia", code: "NA", continent: "Africa"},
    {name: "Nauru", code: "NR", continent: "Oceania"}, {name: "Nepal", code: "NP", continent: "Asia"}, {name: "Netherlands", code: "NL", continent: "Europe"},
    {name: "New Zealand", code: "NZ", continent: "Oceania"}, {name: "Nicaragua", code: "NI", continent: "Americas"}, {name: "Niger", code: "NE", continent: "Africa"},
    {name: "Nigeria", code: "NG", continent: "Africa"}, {name: "North Macedonia", code: "MK", continent: "Europe"}, {name: "Norway", code: "NO", continent: "Europe"},
    {name: "Oman", code: "OM", continent: "Asia"}, {name: "Pakistan", code: "PK", continent: "Asia"}, {name: "Palau", code: "PW", continent: "Oceania"},
    {name: "Palestine", code: "PS", continent: "Asia"}, {name: "Panama", code: "PA", continent: "Americas"}, {name: "Papua New Guinea", code: "PG", continent: "Oceania"},
    {name: "Paraguay", code: "PY", continent: "Americas"}, {name: "Peru", code: "PE", continent: "Americas"}, {name: "Philippines", code: "PH", continent: "Asia"},
    {name: "Poland", code: "PL", continent: "Europe"}, {name: "Portugal", code: "PT", continent: "Europe"}, {name: "Qatar", code: "QA", continent: "Asia"},
    {name: "Romania", code: "RO", continent: "Europe"}, {name: "Russia", code: "RU", continent: "Europe"}, {name: "Rwanda", code: "RW", continent: "Africa"},
    {name: "Saint Kitts and Nevis", code: "KN", continent: "Americas"}, {name: "Saint Lucia", code: "LC", continent: "Americas"},
    {name: "Saint Vincent and the Grenadines", code: "VC", continent: "Americas"}, {name: "Samoa", code: "WS", continent: "Oceania"},
    {name: "San Marino", code: "SM", continent: "Europe"}, {name: "Sao Tome and Principe", code: "ST", continent: "Africa"},
    {name: "Saudi Arabia", code: "SA", continent: "Asia"}, {name: "Senegal", code: "SN", continent: "Africa"}, {name: "Serbia", code: "RS", continent: "Europe"},
    {name: "Seychelles", code: "SC", continent: "Africa"}, {name: "Sierra Leone", code: "SL", continent: "Africa"}, {name: "Singapore", code: "SG", continent: "Asia"},
    {name: "Slovakia", code: "SK", continent: "Europe"}, {name: "Slovenia", code: "SI", continent: "Europe"}, {name: "Solomon Islands", code: "SB", continent: "Oceania"},
    {name: "Somalia", code: "SO", continent: "Africa"}, {name: "South Africa", code: "ZA", continent: "Africa"}, {name: "South Sudan", code: "SS", continent: "Africa"},
    {name: "Spain", code: "ES", continent: "Europe"}, {name: "Sri Lanka", code: "LK", continent: "Asia"}, {name: "Sudan", code: "SD", continent: "Africa"},
    {name: "Suriname", code: "SR", continent: "Americas"}, {name: "Sweden", code: "SE", continent: "Europe"}, {name: "Switzerland", code: "CH", continent: "Europe"},
    {name: "Syria", code: "SY", continent: "Asia"}, {name: "Taiwan", code: "TW", continent: "Asia"}, {name: "Tajikistan", code: "TJ", continent: "Asia"},
    {name: "Tanzania", code: "TZ", continent: "Africa"}, {name: "Thailand", code: "TH", continent: "Asia"}, {name: "Timor-Leste", code: "TL", continent: "Asia"},
    {name: "Togo", code: "TG", continent: "Africa"}, {name: "Tonga", code: "TO", continent: "Oceania"}, {name: "Trinidad and Tobago", code: "TT", continent: "Americas"},
    {name: "Tunisia", code: "TN", continent: "Africa"}, {name: "Türkiye", code: "TR", continent: "Asia"}, {name: "Turkmenistan", code: "TM", continent: "Asia"},
    {name: "Tuvalu", code: "TV", continent: "Oceania"}, {name: "Uganda", code: "UG", continent: "Africa"}, {name: "Ukraine", code: "UA", continent: "Europe"},
    {name: "United Arab Emirates", code: "AE", continent: "Asia"}, {name: "United Kingdom", code: "GB", continent: "Europe"},
    {name: "United States", code: "US", continent: "Americas"}, {name: "Uruguay", code: "UY", continent: "Americas"}, {name: "Uzbekistan", code: "UZ", continent: "Asia"},
    {name: "Vanuatu", code: "VU", continent: "Oceania"}, {name: "Vatican City", code: "VA", continent: "Europe"}, {name: "Venezuela", code: "VE", continent: "Americas"},
    {name: "Vietnam", code: "VN", continent: "Asia"}, {name: "Yemen", code: "YE", continent: "Asia"}, {name: "Zambia", code: "ZM", continent: "Africa"},
    {name: "Zimbabwe", code: "ZW", continent: "Africa"}
];

const byCode = Object.fromEntries(countriesFull.map(c => [c.code, c]));
const byName = Object.fromEntries(countriesFull.map(c => [c.name.toLowerCase(), c]));

// --- STATE ---
// Everyone's own reviews and picks live in this browser's localStorage. Once someone joins
// or starts a group, they see and edit that group's shared list on the server instead (api/reviews.js).
let diary = [];
let cloudConnected = false;  // true = working on the group's list
let groupReachable = true;
let picks = loadLocalPicks();   // the group's, via api/picks.js, once joined
let available = [];          // countries nobody has reviewed and this device hasn't picked yet
let editingId = null;
let picking = false;
let currentPick = null;

const $ = id => document.getElementById(id);

// --- HELPERS ---
const flagUrl = (code, size = 'w80') => `https://flagcdn.com/${size}/${code.toLowerCase()}.png`;

function findCountry(nameOrCode) {
    if (!nameOrCode) return null;
    return byCode[nameOrCode] || byName[String(nameOrCode).trim().toLowerCase()] || null;
}

function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// Dates are stored as YYYY-MM-DD; older entries may still hold a locale string.
function parseDate(value) {
    if (ISO_DATE.test(value || '')) {
        const [y, m, d] = value.split('-').map(Number);
        return new Date(y, m - 1, d);
    }
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed;
}

function formatDate(value) {
    const d = parseDate(value);
    if (d.getTime() === 0) return value || '';
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

const grade = score => score >= 8 ? 'good' : score >= 5 ? 'ok' : 'bad';
const plate = e => e.unrated ? '<span class="plate muted">Unrated</span>' : `<span class="plate ${grade(e.overall || 0)}">${(e.overall || 0).toFixed(1)}</span>`;
const byNewest = (a, b) => (parseDate(b.date) - parseDate(a.date)) || (b.createdAt || '').localeCompare(a.createdAt || '');

let toastTimer = null;
function showToast(message, isError = false) {
    const el = $('toast');
    el.textContent = message;
    el.classList.toggle('error', isError);
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function setSyncStatus() {
    const el = $('sync-status');
    if (cloudConnected) {
        el.innerHTML = groupReachable
            ? '<span class="sync-long">Shared with the group</span><span class="sync-short">Shared</span>'
            : "<span class=\"sync-long\">Can't reach the group</span><span class=\"sync-short\">Offline</span>";
        el.className = `sync-status ${groupReachable ? 'online' : 'trouble'}`;
        el.title = 'Reviews and picks are shared with everyone in the group.';
    } else {
        el.innerHTML = '<span class="sync-long">Join or start a group</span><span class="sync-short">Group</span>';
        el.className = 'sync-status';
        el.title = 'Your reviews and picks are saved in this browser only.';
    }
}

// --- DATA LAYER ---
async function api(method, path = '', body) {
    const res = await fetch(`/api/reviews${path}`, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined
    });
    if (!res.ok) {
        let message = `Request failed (${res.status})`;
        try { message = (await res.json()).error || message; } catch (_) { /* ignore */ }
        throw Object.assign(new Error(message), { status: res.status });
    }
    return res.status === 204 ? null : res.json();
}

async function picksApi(method, query = '', body) {
    const res = await fetch(`/api/picks${query}`, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined
    });
    if (!res.ok) throw Object.assign(new Error(`Picks request failed (${res.status})`), { status: res.status });
    return res.json();
}

function savePicks(list) {
    picks = list;
    if (!cloudConnected) localStorage.setItem("spunCountries", JSON.stringify(picks));
}

async function addPick(name) {
    if (picks.includes(name)) return;
    if (cloudConnected) {
        try { return savePicks(await picksApi('POST', '', { country: name })); } catch (_) { /* fall through */ }
    }
    savePicks([...picks, name]);
}

async function removePick(name) {
    if (!picks.includes(name)) return;
    if (cloudConnected) {
        try { return savePicks(await picksApi('DELETE', `?country=${encodeURIComponent(name)}`)); } catch (_) { /* fall through */ }
    }
    savePicks(picks.filter(p => p !== name));
}

async function clearPicks() {
    if (cloudConnected) {
        try { await picksApi('DELETE'); } catch (_) { /* fall through */ }
    }
    savePicks([]);
}

function loadLocalPicks() {
    return JSON.parse(localStorage.getItem("spunCountries") || "[]");
}

function loadLocalDiary() {
    const local = JSON.parse(localStorage.getItem('foodDiary') || "[]");
    local.forEach(e => { if (!e.id) e.id = `local-${Math.random().toString(36).slice(2)}`; });
    return local;
}

function saveLocalDiary() {
    localStorage.setItem('foodDiary', JSON.stringify(diary));
}

async function loadDiary() {
    try {
        [diary, picks] = await Promise.all([api('GET'), picksApi('GET')]);
        cloudConnected = groupReachable = true;
        localStorage.setItem('inGroup', '1');
    } catch (err) {
        // 401 = not in a group, 503 = no shared storage. Anything else is an outage: a group member
        // must not be dropped into their own list, or what they save there never reaches the group.
        cloudConnected = err.status !== 401 && err.status !== 503 && localStorage.getItem('inGroup') === '1';
        groupReachable = false;
        diary = cloudConnected ? [] : loadLocalDiary();
        picks = cloudConnected ? [] : loadLocalPicks();
        if (cloudConnected) showToast("Can't reach the group's list right now", true);
        else localStorage.removeItem('inGroup');
    }
    setSyncStatus();
    refreshDerived();
}

async function refreshFromCloud() {
    if (!cloudConnected) return;
    try {
        [diary, picks] = await Promise.all([api('GET'), picksApi('GET')]);
        groupReachable = true;
        setSyncStatus();
        refreshDerived();
    } catch (_) { /* keep showing what we have */ }
}

// --- GROUP ---
async function groupApi(method, body) {
    const res = await fetch('/api/group', {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
}

// Copies this browser's own reviews and picks to the group. Whatever fails to upload stays here.
async function shareLocal(reviews, localPicks) {
    const left = [];
    for (const entry of reviews) {
        const { id, ...rest } = entry;
        try { await api('POST', '', rest); } catch (_) { left.push(entry); }
    }
    const leftPicks = [];
    for (const country of localPicks) {
        try { await picksApi('POST', '', { country }); } catch (_) { leftPicks.push(country); }
    }
    localStorage.setItem('foodDiary', JSON.stringify(left));
    localStorage.setItem('spunCountries', JSON.stringify(leftPicks));
    return left.length + leftPicks.length;
}

function showGroupDialog(code, title = "You're in a group") {
    $('group-out').classList.toggle('hidden', cloudConnected);
    $('group-in').classList.toggle('hidden', !cloudConnected);
    $('group-in-title').textContent = title;
    $('group-invite').classList.toggle('hidden', !code);
    $('group-invite-code').textContent = code || '';
    $('group-error').textContent = '';
    $('group-code').value = '';
    if (!$('group-dialog').open) $('group-dialog').showModal();
}

$('sync-status').onclick = async () => {
    showGroupDialog();
    if (!cloudConnected) return;
    // Only groups started on the site have a code to show; the server decides.
    try {
        const { code } = await groupApi('GET');
        if (code && $('group-dialog').open) showGroupDialog(code);
    } catch (err) {
        $('group-error').textContent = err.message;
    }
};
$('btn-group-close').onclick = () => $('group-dialog').close();

$('btn-group-share').onclick = async () => {
    const code = $('group-invite-code').textContent;
    try {
        await navigator.clipboard.writeText(code);
        $('btn-group-share').textContent = 'Copied';
        setTimeout(() => { $('btn-group-share').textContent = 'Copy code'; }, 2000);
    } catch (_) {
        getSelection().selectAllChildren($('group-invite-code'));   // clipboard blocked: leave it selected to copy by hand
    }
};

// Joins or starts a group, then offers to bring along what this browser already holds.
async function enterGroup(request) {
    const buttons = [$('btn-group-join'), $('btn-group-create')];
    buttons.forEach(b => { b.disabled = true; });
    $('group-error').textContent = '';
    try {
        const { code } = await groupApi('POST', request);
        const reviews = loadLocalDiary(), localPicks = loadLocalPicks();
        const count = reviews.length + localPicks.length;
        let failed = 0;
        if (count && confirm(`Add your own ${reviews.length} review(s) and ${localPicks.length} pick(s) to the group's list? If not, they stay in this browser.`)) {
            failed = await shareLocal(reviews, localPicks);
        }
        await loadDiary();
        renderActiveTab();
        if (code) showGroupDialog(code, 'Your group is ready');
        else $('group-dialog').close();
        if (failed) showToast(`${failed} item(s) couldn't be shared and are still in this browser`, true);
        else if (!code && cloudConnected && groupReachable) showToast("You're in the group");
    } catch (err) {
        $('group-error').textContent = err.message;
    } finally {
        buttons.forEach(b => { b.disabled = false; });
    }
}

$('btn-group-create').onclick = () => enterGroup({ create: true });
$('group-join').onsubmit = event => {
    event.preventDefault();
    enterGroup({ code: $('group-code').value });
};

$('btn-group-leave').onclick = async () => {
    try {
        await groupApi('DELETE');
        localStorage.removeItem('inGroup');
        location.reload();
    } catch (err) {
        $('group-error').textContent = err.message;
    }
};

async function saveEntry(entry) {
    if (cloudConnected) {
        if (entry.id) {
            const updated = await api('PUT', '', entry);
            diary = diary.map(e => e.id === updated.id ? updated : e);
        } else {
            diary.unshift(await api('POST', '', entry));
        }
    } else {
        if (entry.id) {
            diary = diary.map(e => e.id === entry.id ? { ...e, ...entry } : e);
        } else {
            diary.unshift({ ...entry, id: `local-${Date.now()}`, createdAt: new Date().toISOString() });
        }
        saveLocalDiary();
    }
    refreshDerived();
}

async function deleteEntry(id) {
    if (cloudConnected) await api('DELETE', `?id=${encodeURIComponent(id)}`);
    diary = diary.filter(e => e.id !== id);
    if (!cloudConnected) saveLocalDiary();
    refreshDerived();
}

function exploredCodes() {
    const set = new Set();
    diary.forEach(e => { const c = findCountry(e.country); if (c) set.add(c.code); });
    return set;
}

// Recompute everything that depends on the diary: available pool, progress bar and map colours.
function refreshDerived() {
    const explored = exploredCodes();
    available = countriesFull.filter(c => !explored.has(c.code) && !picks.includes(c.name));
    updateProgressBar(explored.size);
    paintMaps(explored);
    renderUpNext(explored);
    renderLatest();
}

function renderLatest() {
    const latest = [...diary].sort(byNewest).slice(0, 3);
    $('latest').classList.toggle('hidden', latest.length === 0);
    $('latest-list').innerHTML = latest.map(e => `
        <article class="latest-meal">
            ${plate(e)}
            <div><h3>${escapeHtml(e.country)}</h3><p>${escapeHtml(e.restaurant)}${e.notes ? `. ${escapeHtml(e.notes)}` : ''}</p></div>
        </article>`).join('');
}

// --- UP NEXT (picked, not yet reviewed) ---
function renderUpNext(explored = exploredCodes()) {
    const wrap = $('up-next');
    const list = $('up-next-list');
    const queue = picks.map(findCountry).filter(c => c && !explored.has(c.code));
    if (queue.length === 0) { wrap.classList.add('hidden'); list.innerHTML = ''; return; }
    wrap.classList.remove('hidden');
    list.innerHTML = queue.map(c => `
        <div class="up-next-card" data-code="${c.code}">
            <button class="up-next-main" type="button" onclick="focusPick('${c.code}')" aria-label="Show ${escapeHtml(c.name)} on the map">
                <img class="flag" src="${flagUrl(c.code)}" alt="" loading="lazy">
                <span class="up-next-name">${escapeHtml(c.name)}</span>
            </button>
            <div class="up-next-actions">
                <button class="chip-btn" type="button" onclick="reviewPick('${c.code}')">Review</button>
                <button class="chip-btn danger" type="button" onclick="unpick('${c.code}')">Unpick</button>
            </div>
        </div>`).join('');
}

window.focusPick = async function (code) {
    const country = byCode[code];
    if (!country || picking) return;
    currentPick = country;
    refreshDerived();
    await exploreMap.zoomTo(code, 1000);
    if (picking || currentPick !== country) return;   // something else took over during the zoom
    showResult(country);
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.reviewPick = function (code) {
    const country = byCode[code];
    if (!country) return;
    resetForm();
    $('log-country').value = country.name;
    switchTab('review');
};

window.unpick = async function (code) {
    const country = byCode[code];
    if (!country) return;
    await removePick(country.name);
    if (currentPick && currentPick.code === code) {
        currentPick = null;
        $('result-card').classList.add('hidden');
        $('explore-actions').classList.remove('hidden');
    $('btn-pick-mobile').classList.remove('hidden');
            exploreMap.resetZoom(700);
    }
    refreshDerived();
    showToast(`${country.name} is back in the pool`);
};

// --- MAPS ---
const tooltip = $('map-tooltip');

function positionTooltip(event) {
    const x = Math.min(Math.max(event.clientX, 130), window.innerWidth - 130);
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${event.clientY}px`;
}

function hideTooltip() { tooltip.classList.add('hidden'); }

function exploreTooltip(code, event) {
    const country = code && byCode[code];
    if (!country || picking) return hideTooltip();
    const explored = exploredCodes();
    const state = explored.has(code) ? 'Eaten' : picks.includes(country.name) ? 'Picked, waiting for a review' : 'Up for grabs';
    tooltip.innerHTML = `<div class="map-tooltip-name">${escapeHtml(country.name)}</div><div class="map-tooltip-sub">${state}</div>`;
    tooltip.classList.remove('hidden');
    positionTooltip(event);
}

function statsTooltip(code, event) {
    const country = code && byCode[code];
    if (!country) return hideTooltip();
    const entries = diary.filter(e => findCountry(e.country)?.code === code);
    let html = `<div class="map-tooltip-name">${escapeHtml(country.name)}</div>`;
    if (entries.length === 0) {
        html += `<div class="map-tooltip-sub">Not visited yet</div>`;
    } else {
        html += entries.map(e => `
            <div class="map-tooltip-entry">
                <span><b>${escapeHtml(e.restaurant)}</b><br><span class="map-tooltip-sub">${formatDate(e.date)}</span></span>
                ${plate(e)}
            </div>`).join('');
    }
    tooltip.innerHTML = html;
    tooltip.classList.remove('hidden');
    positionTooltip(event);
}

const exploreMap = new Globe($('explore-map'), {
    onHover: exploreTooltip,
    onReset: () => { if (currentPick && !picking) clearPick(); },
    onSelect: code => {
        // Tapping a country picks it directly, as long as it's still in the pool.
        if (picking || !byCode[code]) return;
        if (!available.some(c => c.code === code)) {
            const country = byCode[code];
            showToast(exploredCodes().has(code) ? `${country.name} is already eaten` : `${country.name} is already picked`);
            return;
        }
        choose(code, { animate: false });
    }
});

const statsMap = new WorldMap($('stats-map'), {
    onHover: statsTooltip,
    onSelect: code => { if (byCode[code]) statsMap.zoomTo(code, 900); }
});

function paintMaps(explored = exploredCodes()) {
    const states = {};
    countriesFull.forEach(c => {
        if (explored.has(c.code)) states[c.code] = 'explored';
        else if (picks.includes(c.name)) states[c.code] = 'spun';
    });
    if (currentPick && !picking) states[currentPick.code] = 'selected';
    exploreMap.setBaseStates(states);

    const statStates = {};
    explored.forEach(code => statStates[code] = 'explored');
    statsMap.setBaseStates(statStates);
}

// --- EXPLORE FLOW ---
function updateProgressBar(completed) {
    const total = countriesFull.length;
    $('progress-percent').textContent = `${completed} of ${total}`;
    $('progress-fill').style.width = `${(completed / total) * 100}%`;
}

async function pickRandom() {
    if (picking) return;
    if (available.length === 0) return showToast('Every country has been picked or eaten!');
    const winner = available[Math.floor(Math.random() * available.length)];
    await choose(winner.code, { animate: true });
}

async function choose(code, { animate }) {
    const country = byCode[code];
    picking = true;
    hideTooltip();
    $('btn-pick').disabled = true;
    $('btn-pick-mobile').classList.add('hidden');
    $('result-card').classList.add('hidden');

    if (exploreMap.isZoomed()) await exploreMap.resetZoom(500);

    if (animate) {
        // The roll: the globe spins, countries lighting up as they pass, slowing onto the winner.
        const pool = available.map(c => c.code);
        await exploreMap.roll(pool, code, { duration: 3600 });
        await new Promise(r => setTimeout(r, 250));
    } else {
        exploreMap.setState(code, 'selected');
    }

    // Record the pick so the country leaves the pool until it's reviewed.
    await addPick(country.name);
    currentPick = country;

    await exploreMap.zoomTo(code, 1300);
    picking = false;
    refreshDerived();
    showResult(country);
}

// --- WHERE THE VISITOR IS ---
// Kept in this browser only. Restaurant lookups send it rounded to about a kilometre.
const readStored = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; } };
const writeStored = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* full or blocked: it just won't be remembered */ } };

let here = readStored('place');      // { name, lat, lon }, with no name when it came from the device
let hereChecked = false;
const near = () => here.name ? `near ${here.name}` : 'near you';

function kmBetween(a, b) {
    const rad = Math.PI / 180;
    const h = Math.sin((b.lat - a.lat) * rad / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lon - a.lon) * rad / 2) ** 2;
    return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}

function showPlace() {
    if (!here) return;
    $('hero-place-name').textContent = `Eating ${near()}.`;
    $('btn-hero-place').textContent = 'Change place';
}
showPlace();

function setPlace(place) {
    here = place;
    hereChecked = true;
    writeStored('place', place);
    showPlace();
}

const devicePosition = () => new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('unsupported'));
    navigator.geolocation.getCurrentPosition(
        ({ coords }) => resolve({ name: null, lat: Number(coords.latitude.toFixed(3)), lon: Number(coords.longitude.toFixed(3)) }),
        reject, { maximumAge: 600000, timeout: 15000 });
});

// "Near you" goes stale when someone travels. Checked once per visit, and only if it won't prompt again.
async function recheckPlace() {
    if (hereChecked || !here || here.name) return;
    hereChecked = true;
    try {
        if ((await navigator.permissions.query({ name: 'geolocation' })).state !== 'granted') return;
        const now = await devicePosition();
        if (kmBetween(here, now) > 1) setPlace(now);
    } catch (_) { /* keep the last known place */ }
}

let towns = null;
const fold = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[-'’.]/g, ' ').trim();
async function loadTowns() {
    if (towns) return;
    const res = await fetch('data/towns.txt');
    if (!res.ok) throw new Error('No town list');
    const countryName = new Intl.DisplayNames(['en'], { type: 'region' });
    towns = (await res.text()).trim().split('\n').map(line => {
        const [name, region, code, lat, lon, other] = line.split('|');
        const country = countryName.of(code);
        const detail = [region !== name && region, country].filter(Boolean).join(', ');
        return { name, detail, key: fold(name), other: other && fold(other), rest: fold(`${detail} ${code}`), lat: Number(lat), lon: Number(lon) };
    });
}

// "bath", "bath, maine" and "royal leamington" all work. The list is biggest first, so London, UK leads.
function findTowns(text) {
    const [name, ...rest] = text.split(',').map(fold);
    if (name.length < 2) return [];
    const inArea = t => rest.every(r => ` ${t.rest}`.includes(` ${r}`));
    const starts = [], inside = [];
    for (const t of towns) {
        if (t.key.startsWith(name) || t.other?.startsWith(name)) { if (inArea(t)) starts.push(t); }
        else if (t.key.includes(` ${name}`) && inArea(t)) inside.push(t);
    }
    const exact = t => t.key === name || t.other === name;
    // An exact name beats a bigger town that merely starts the same way.
    return [...starts.filter(exact), ...starts.filter(t => !exact(t)), ...inside].slice(0, 6);
}

function usePlace(place) {
    setPlace(place);
    $('place-dialog').close();
    if (currentPick) loadRestaurants(currentPick);
}

async function useDevice(btn, onError) {
    btn.disabled = true;
    try { usePlace(await devicePosition()); }
    catch (err) {
        onError(err.code === 1 ? "Your browser didn't share your location. Choose a town or city instead." : "Couldn't find where you are. Choose a town or city instead.");
    } finally { btn.disabled = false; }
}

window.openPlaceDialog = function (message = '') {
    $('place-error').textContent = message;
    $('place-town').value = '';
    $('place-options').innerHTML = '';
    if (!$('place-dialog').open) $('place-dialog').showModal();
    loadTowns().then(showTowns, () => { $('place-error').textContent = "Couldn't load the list of towns. Check your connection and try again."; });
};
window.locateFromCard = btn => useDevice(btn, openPlaceDialog);

function showTowns() {
    const text = $('place-town').value;
    const found = towns ? findTowns(text) : [];
    $('place-options').innerHTML = found.map((t, i) =>
        `<button class="place-option" type="submit" value="${i}"><b>${escapeHtml(t.name)}</b> ${escapeHtml(t.detail)}</button>`).join('')
        || (towns && fold(text).length > 2 ? '<p class="card-sub">No town by that name. Try the nearest bigger one.</p>' : '');
}
$('place-town').oninput = showTowns;
$('place-form').onsubmit = event => {
    event.preventDefault();
    const town = towns && findTowns($('place-town').value)[Number(event.submitter?.value) || 0];
    if (town) usePlace({ name: town.name, lat: town.lat, lon: town.lon });
};
$('btn-place-device').onclick = event => useDevice(event.currentTarget, text => { $('place-error').textContent = text; });
$('btn-place-close').onclick = () => $('place-dialog').close();

// --- RESTAURANT SUGGESTIONS ---
// One lookup returns every country near a spot, so it's kept for a week and reused for each pick.
const NEARBY_FRESH_MS = 7 * 24 * 60 * 60 * 1000;
let placesRequest = 0;
let nearbyKept = null;   // the same as the stored copy, for browsers that can't store it
let lookup = null;      // { spot, promise } while one is running

async function nearbyPlaces() {
    const spot = `${here.lat.toFixed(2)},${here.lon.toFixed(2)}`;
    const stored = nearbyKept || (nearbyKept = readStored('nearbyPlaces'));
    const kept = stored && stored.spot === spot ? stored.data : null;
    if (kept && !kept.saved && Date.now() - kept.fetchedAt < NEARBY_FRESH_MS) return kept;
    if (!lookup || lookup.spot !== spot) {
        const [lat, lon] = spot.split(',').map(Number);
        const promise = fetch('/api/restaurants', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lat, lon }) })
            .then(async res => {
                if (!res.ok) throw new Error('Lookup failed');
                const data = await res.json();
                if (!data.saved) writeStored('nearbyPlaces', nearbyKept = { spot, data });
                return data;
            });
        const mine = lookup = { spot, promise };
        promise.catch(() => {}).then(() => { if (lookup === mine) lookup = null; });
    }
    try { return await lookup.promise; }
    catch (err) { if (kept) return kept; throw err; }
}

const mapsSearch = term => `https://www.google.com/maps/search/${encodeURIComponent(`${term} restaurant`)}/@${here.lat},${here.lon},12z`;

async function loadRestaurants(country) {
    const box = $('result-places');
    const requestId = ++placesRequest;
    const current = () => requestId === placesRequest;

    if (!here) {
        box.innerHTML = `
            <h3 class="places-title">Where to eat it</h3>
            <p class="places-empty">Share your location or choose a city, and we'll find food from ${escapeHtml(country.name)} nearby.</p>
            <div class="place-choices">
                <button class="btn btn-secondary" type="button" onclick="locateFromCard(this)">Use my location</button>
                <button class="btn btn-secondary" type="button" onclick="openPlaceDialog()">Choose a city</button>
            </div>`;
        return;
    }
    const heading = () => `<h3 class="places-title">Where to eat it ${escapeHtml(near())}</h3>`;
    box.innerHTML = `<div class="places-head">${heading()}</div>
        <div class="places-loading"><span class="spinner"></span> Looking for ${escapeHtml(country.name)} spots. A new area can take up to a minute.</div>`;
    await recheckPlace();
    if (!current()) return;
    try {
        const entry = (await nearbyPlaces()).countries[country.name];
        if (current()) box.innerHTML = renderPlaces(country, entry || { results: [] });
    } catch (err) {
        if (current()) box.innerHTML = renderPlaces(country, { error: true });
    }
}

const label = t => t.replace(/(?<!\p{L})\p{L}/gu, ch => ch.toUpperCase());

function renderPlaces(country, data) {
    const withKm = list => list.map(p => ({ ...p, km: kmBetween(here, p) }));
    const results = withKm(data.results || []).sort((a, b) => a.km - b.km).slice(0, 8);
    const head = `<div class="places-head">
        <h3 class="places-title">Where to eat it ${escapeHtml(near())}</h3>
        <button class="chip-btn accent" type="button" onclick="openPlaceDialog()">Change place</button>
    </div>`;
    const searchMaps = `<a class="places-more" href="${mapsSearch(data.terms?.[0] || country.name)}" target="_blank" rel="noopener">Search Google Maps</a>`;

    if (data.error) {
        return head + `<p class="places-empty">The free map service we use is busy right now.</p>
            <div class="place-choices">
                <button class="btn btn-secondary" type="button" onclick="retryPlaces()">Try again</button>
                <a class="btn btn-secondary" href="${mapsSearch(country.name)}" target="_blank" rel="noopener">Search Google Maps</a>
            </div>`;
    }

    const regional = data.regional && data.regional.results && data.regional.results.length ? { ...data.regional, results: withKm(data.regional.results) } : null;
    let html = head;

    if (results.length === 0) {
        html += `<p class="places-empty">No ${escapeHtml(label(data.terms?.[0] || country.name))} places listed ${escapeHtml(near())}.</p>`;
    } else {
        html += placesList(country, results);
    }
    if (regional) {
        html += `<div class="places-regional">
            <h3 class="places-title">Closest thing: ${escapeHtml(regional.terms.map(label).join(', '))}</h3>
            ${placesList(country, regional.results)}
        </div>`;
    }
    const shown = results.length + (regional ? regional.results.length : 0);
    return html + `<p class="places-source">${searchMaps}</p>
        <p class="places-source">${shown ? `${shown} listings` : 'Listings'} from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></p>`;
}

function placesList(country, results) {
    return `<div class="places-list">${results.map(p => `
        <div class="place">
            <div class="place-main">
                <div class="place-name">${escapeHtml(p.name)} <span class="place-km">${p.km < 0.1 ? 'under 0.1' : p.km < 10 ? p.km.toFixed(1) : Math.round(p.km)} km</span></div>
                <div class="place-meta">${[p.type, ...p.cuisine.slice(0, 3).map(label)].filter(Boolean).map(escapeHtml).join(', ')}</div>
                ${p.address ? `<div class="place-address">${escapeHtml(p.address)}</div>` : ''}
            </div>
            <div class="place-actions">
                <a class="chip-btn" href="${p.mapsUrl}" target="_blank" rel="noopener">Maps</a>
                ${p.website ? `<a class="chip-btn" href="${escapeHtml(p.website)}" target="_blank" rel="noopener">Site</a>` : ''}
                <button class="chip-btn accent" type="button" onclick="reviewAt('${country.code}', ${JSON.stringify(p.name).replace(/"/g, '&quot;')})">Review here</button>
            </div>
        </div>`).join('')}</div>`;
}

window.retryPlaces = () => { if (currentPick) loadRestaurants(currentPick); };

window.reviewAt = function (code, restaurant) {
    const country = byCode[code];
    if (!country) return;
    resetForm();
    $('log-country').value = country.name;
    $('log-restaurant').value = restaurant;
    switchTab('review');
};

function showResult(country) {
    $('result-flag').src = flagUrl(country.code, 'w160');
    $('result-flag').alt = `Flag of ${country.name}`;
    $('result-name').textContent = country.name;
    $('result-meta').textContent = country.continent;
    $('result-card').classList.remove('hidden');
    $('explore-actions').classList.add('hidden');
    $('btn-pick').disabled = false;
    $('log-country').value = country.name;
    loadRestaurants(country);
    // On phones, line the globe up at the top so the country and its card are visible together.
    if (window.matchMedia('(max-width: 899px)').matches) {
        const top = document.querySelector('.globe-card').getBoundingClientRect().top + window.scrollY - 8;
        window.scrollTo({ top, behavior: 'smooth' });
    }
}

async function clearPick() {
    currentPick = null;
    $('result-card').classList.add('hidden');
    $('explore-actions').classList.remove('hidden');
    $('btn-pick-mobile').classList.remove('hidden');
    refreshDerived();
    if (exploreMap.isZoomed()) await exploreMap.resetZoom(900);
}

$('btn-pick').onclick = pickRandom;
$('btn-pick-mobile').onclick = pickRandom;
$('btn-again').onclick = async () => {
    currentPick = null;
    $('result-card').classList.add('hidden');
    refreshDerived();
    pickRandom();
};
$('btn-review-now').onclick = () => switchTab('review');

// Clears the picked-but-unreviewed list — reviews are never touched here.
$('btn-reset').onclick = async () => {
    if (picks.length === 0) return showToast('No picked countries to return');
    const scope = cloudConnected ? ' for everyone' : '';
    if (confirm(`Return all ${picks.length} picked countr${picks.length === 1 ? 'y' : 'ies'} to the pool${scope}?`)) {
        await clearPicks();
        currentPick = null;
        $('result-card').classList.add('hidden');
        $('explore-actions').classList.remove('hidden');
    $('btn-pick-mobile').classList.remove('hidden');
            refreshDerived();
        exploreMap.resetZoom(700);
        showToast('Pool reset');
    }
};

// --- TABS ---
const tabs = {
    explore: { btn: $('tab-explore'), sec: $('explore-section') },
    review: { btn: $('tab-review'), sec: $('review-section') },
    logs: { btn: $('tab-logs'), sec: $('logs-section') },
    rankings: { btn: $('tab-rankings'), sec: $('rankings-section') },
    stats: { btn: $('tab-stats'), sec: $('stats-section') }
};

let activeTab = 'explore';
let currentDiarySort = 'recent';
let currentRankCategory = 'overall';

function showSection(k) {
    activeTab = k;
    Object.keys(tabs).forEach(x => {
        tabs[x].btn.classList.toggle('active', x === k);
        tabs[x].btn.setAttribute('aria-selected', String(x === k));
        tabs[x].sec.classList.toggle('hidden', x !== k);
    });
    hideTooltip();
}

function renderActiveTab() {
    if (activeTab === 'logs') renderDiary(currentDiarySort);
    if (activeTab === 'rankings') updateRank(currentRankCategory);
    if (activeTab === 'stats') updateStats();
}

async function switchTab(k) {
    showSection(k);
    if (k !== 'review' && editingId) resetForm();
    renderActiveTab();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Pick up reviews friends added since the page loaded.
    if (k === 'logs' || k === 'rankings' || k === 'stats') {
        await refreshFromCloud();
        renderActiveTab();
    }
}
Object.keys(tabs).forEach(k => tabs[k].btn.onclick = () => switchTab(k));

// --- REVIEW FORM ---
function paintSlider(input) {
    const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
    input.style.setProperty('--fill', `${pct}%`);
}

function updateAvg() {
    const f = parseFloat($('rate-food').value);
    const s = parseFloat($('rate-service').value);
    const v = parseFloat($('rate-vibe').value);

    $('val-food').textContent = f.toFixed(1);
    $('val-service').textContent = s.toFixed(1);
    $('val-vibe').textContent = v.toFixed(1);
    document.querySelectorAll('input[type="range"]').forEach(paintSlider);

    // Weighted score: food matters most.
    const avg = parseFloat((f * 0.6 + s * 0.3 + v * 0.1).toFixed(1));
    $('overall-score').textContent = avg.toFixed(1);
    $('overall-box').className = `overall ${grade(avg)}`;
}
document.querySelectorAll('input[type="range"]').forEach(i => i.oninput = updateAvg);

function setupDatalist() {
    const dl = $('country-options');
    countriesFull.forEach(c => { const o = document.createElement('option'); o.value = c.name; dl.appendChild(o); });
}

function resetForm() {
    editingId = null;
    $('log-country').value = '';
    $('log-date').value = todayISO();
    $('log-restaurant').value = '';
    $('log-notes').value = '';
    ['rate-food', 'rate-service', 'rate-vibe'].forEach(id => $(id).value = 5);
    updateAvg();
    $('form-title').textContent = 'Add a review';
    $('btn-save-log').textContent = 'Save review';
    $('btn-cancel-edit').classList.add('hidden');
}

window.startEdit = function (id) {
    const entry = diary.find(e => e.id === id);
    if (!entry) return;
    editingId = id;
    $('log-country').value = entry.country;
    $('log-date').value = ISO_DATE.test(entry.date || '') ? entry.date : todayISO();
    $('log-restaurant').value = entry.restaurant === 'Unnamed' ? '' : entry.restaurant;
    $('log-notes').value = entry.notes || '';
    $('rate-food').value = entry.food;
    $('rate-service').value = entry.service;
    $('rate-vibe').value = entry.vibe;
    updateAvg();
    $('form-title').textContent = `Editing ${entry.country}`;
    $('btn-save-log').textContent = 'Update review';
    $('btn-cancel-edit').classList.remove('hidden');
    showSection('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.confirmDelete = async function (id) {
    const entry = diary.find(e => e.id === id);
    if (!entry) return;
    if (!confirm(`Delete the review for ${entry.country} (${entry.restaurant})?`)) return;
    try {
        await deleteEntry(id);
        showToast('Review deleted');
        renderActiveTab();
    } catch (err) {
        showToast(`Could not delete: ${err.message}`, true);
    }
};

$('btn-cancel-edit').onclick = resetForm;

$('review-form').onsubmit = async event => {
    event.preventDefault();
    const known = findCountry($('log-country').value);
    if (!known) { $('log-country').focus(); return showToast('Pick a country from the list', true); }

    const btn = $('btn-save-log');
    const wasEditing = Boolean(editingId);
    btn.disabled = true;
    try {
        await saveEntry({
            id: editingId || undefined,
            country: known.name,
            restaurant: $('log-restaurant').value.trim() || "Unnamed",
            food: parseFloat($('rate-food').value),
            service: parseFloat($('rate-service').value),
            vibe: parseFloat($('rate-vibe').value),
            overall: parseFloat($('overall-score').textContent),
            notes: $('log-notes').value.trim(),
            date: $('log-date').value || todayISO()
        });
        await removePick(known.name);
        showToast(wasEditing ? 'Review updated' : `${known.name} eaten!`);
        resetForm();
        // The picked country is now explored, so the Explore tab goes back to the world view.
        if (currentPick && currentPick.code === known.code) clearPick();
        switchTab('logs');
    } catch (err) {
        showToast(`Could not save: ${err.message}`, true);
    } finally {
        btn.disabled = false;
    }
};

// --- LOGS ---
function buildEntry(item) {
    const country = findCountry(item.country);
    const score = (name, value) => `<span>${name} <b>${(value ?? 0).toFixed(1)}</b></span>`;
    return `
        <article class="entry">
            ${plate(item)}
            <div>
                <div class="entry-head">
                    <h3 class="entry-name">${escapeHtml(item.country)}</h3>
                    ${country ? `<img class="flag" src="${flagUrl(country.code)}" alt="" loading="lazy">` : ''}
                </div>
                <p class="entry-where"><b>${escapeHtml(item.restaurant)}</b>, <span class="entry-date">${escapeHtml(formatDate(item.date))}</span></p>
                ${item.notes ? `<p class="entry-notes">${escapeHtml(item.notes)}</p>` : ''}
                <div class="entry-scores">${item.unrated
                    ? '<span>No scores yet. Press Edit to rate this meal.</span>'
                    : score('Food', item.food) + score('Service', item.service) + score('Vibe', item.vibe)}</div>
            </div>
            <div class="entry-actions">
                <button class="chip-btn" type="button" onclick="startEdit('${item.id}')">Edit</button>
                <button class="chip-btn danger" type="button" onclick="confirmDelete('${item.id}')">Delete</button>
            </div>
        </article>`;
}

window.renderDiary = function (sortBy = 'recent') {
    currentDiarySort = sortBy;
    const container = $('diary-display');
    const data = [...diary];

    document.querySelectorAll('#logs-section .seg').forEach(btn => btn.classList.toggle('active', btn.id === `sort-${sortBy}`));

    if (data.length === 0) {
        container.innerHTML = '<div class="empty">No reviews yet. Pick a country and go eat!</div>';
        return;
    }

    const continentOf = item => findCountry(item.country)?.continent || 'Other';
    if (sortBy === 'alpha') {
        data.sort((a, b) => a.country.localeCompare(b.country));
    } else if (sortBy === 'continent') {
        data.sort((a, b) => continentOf(a).localeCompare(continentOf(b)) || a.country.localeCompare(b.country));
    } else {
        data.sort(byNewest);
    }

    let group = null;
    container.innerHTML = data.map(item => {
        const continent = continentOf(item);
        const heading = sortBy === 'continent' && continent !== group ? `<h2 class="diary-group">${continent}</h2>` : '';
        group = continent;
        return heading + buildEntry(item);
    }).join('');
};

// --- RANKINGS ---
window.updateRank = function (category) {
    currentRankCategory = category;
    const div = $('rankings-list');
    document.querySelectorAll('#rankings-section .seg').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('onclick').includes(`'${category}'`));
    });

    const rated = diary.filter(e => !e.unrated);
    if (rated.length === 0) {
        div.innerHTML = `<div class="empty">${diary.length ? 'No rated meals yet. Add scores from the Logs tab.' : 'Nothing to rank yet.'}</div>`;
        return;
    }

    const sorted = rated.sort((a, b) => (b[category] ?? 0) - (a[category] ?? 0));
    div.innerHTML = `
        <div class="menu-sheet">
            <h2 class="menu-title">${{ overall: 'Best meals so far', food: 'Best food', service: 'Best service', vibe: 'Best vibe' }[category]}</h2>
            ${sorted.map((item, i) => {
                const country = findCountry(item.country);
                return `
                <div class="dish">
                    <span class="dish-pos">${i + 1}</span>
                    ${country ? `<img class="flag" src="${flagUrl(country.code)}" alt="" loading="lazy">` : '<span></span>'}
                    <div>
                        <div class="dish-line"><span class="dish-name">${escapeHtml(item.country)}</span><span class="dish-dots"></span></div>
                        <div class="dish-where">${escapeHtml(item.restaurant)}</div>
                    </div>
                    <span class="dish-score">${(item[category] ?? 0).toFixed(1)}</span>
                </div>`;
            }).join('')}
        </div>`;
};

// --- STATS ---
function updateStats() {
    const container = $('continent-averages');
    $('stat-meals').textContent = diary.length;

    // Averages only make sense over meals that have actually been scored.
    const rated = diary.filter(e => !e.unrated);
    if (rated.length === 0) {
        container.innerHTML = `<div class="empty">${diary.length ? 'Rate your meals from the Logs tab to unlock stats.' : 'Start logging to see continent stats.'}</div>`;
        $('stat-avg-rating').textContent = '–';
        $('stat-best-continent').textContent = '–';
        $('stat-most-visited').textContent = '–';
        return;
    }

    $('stat-avg-rating').textContent = (rated.reduce((s, e) => s + (e.overall || 0), 0) / rated.length).toFixed(1);

    const stats = {};
    rated.forEach(e => {
        const cont = findCountry(e.country)?.continent || 'Other';
        stats[cont] ||= { total: 0, count: 0 };
        stats[cont].total += e.overall || 0;
        stats[cont].count++;
    });
    const rows = Object.keys(stats).map(name => ({ name, avg: stats[name].total / stats[name].count, count: stats[name].count }))
        .sort((a, b) => b.avg - a.avg);

    $('stat-best-continent').textContent = rows[0].name;
    $('stat-most-visited').textContent = [...rows].sort((a, b) => b.count - a.count)[0].name;

    container.innerHTML = `
        <h2>Average score by continent</h2>
        ${rows.map(r => `
            <div class="continent-row">
                <span class="cont-name">${r.name}</span>
                <div class="cont-bar"><div class="cont-bar-fill" style="width:${r.avg * 10}%"></div></div>
                <span class="cont-avg">${r.avg.toFixed(1)}</span>
                <span class="cont-count">${r.count} meal${r.count === 1 ? '' : 's'}</span>
            </div>`).join('')}`;
}

// --- THEME ---
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#1a3024' : '#dfe8d6');
}
applyTheme(localStorage.getItem('theme') || 'dark');
$('theme-toggle').onclick = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
};

// --- INIT ---
setupDatalist();
resetForm();
refreshDerived();
loadDiary();
