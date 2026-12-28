// Builds js/taiwan-seats-results.js and js/taiwan-seats-geo.js (the Taiwan seats explainer) from the Central Election
// Commission database and data/taiwan-seats/*.json.
// Run: node scripts/build-taiwan-seats.mjs   (Node built-ins only; needs a network connection)
// Nothing here is typed in by hand: every number is the Commission's, except `match`, which is calculated
// (how much of an older legislative seat's electorate lived inside the seat as drawn since 2020).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://db.cec.gov.tw/static/elections/';
const ALL = '00_000_00_000_0000';

const cache = new Map();
function get(path) {
  if (!cache.has(path)) cache.set(path, (async () => {
    for (let i = 0; i < 3; i++) {
      try {
        const r = await fetch(BASE + path);
        if (r.status === 404) return null;
        if (r.ok) return await r.json();
      } catch { /* retry below */ }
      await new Promise(s => setTimeout(s, 600 * (i + 1)));
    }
    throw new Error('Could not read ' + path);
  })());
  return cache.get(path);
}
const rows = d => (d ? Object.values(d).flat() : []);
async function themes(list) {
  const out = [];
  (function walk(o) {
    if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === 'object') { if (o.theme_id) out.push(o); Object.values(o).forEach(walk); }
  })(await get(`list/${list}.json`));
  return out;
}
async function pool(items, fn, n = 6) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

const PARTY = { '中國國民黨': 'KMT', '民主進步黨': 'DPP', '台灣民眾黨': 'TPP', '親民黨': 'PFP', '新黨': 'NP', '台灣團結聯盟': 'TSU',
  '時代力量': 'NPP', '台灣基進': 'TSP', '無黨團結聯盟': 'NPSU', '無黨籍及未經政黨推薦': 'IND', '連署': 'IND', '台聯黨': 'TSU', '無黨籍': 'IND', '無': 'IND', '': 'IND' };
const party = n => PARTY[(n || '').trim()] || 'OTH:' + n;
const norm = s => (s || '').replace(/台/g, '臺').replace(/\s/g, '');
const MERGED = ['臺中市', '臺南市', '高雄市'];
// Region key. Before 25 Dec 2010 the three merged cities were smaller, so they get their own key ("臺中市#").
function region(name, old) {
  const n = norm(name);
  if (n === '臺北縣') return '新北市';
  if (n === '桃園縣') return '桃園市';
  return old && MERGED.includes(n) ? n + '#' : n;
}
// Where a result can be looked up: type/office/category/election id/level, turned into a link by js/taiwan-seats.js
const src = (k, s, l, id, lev) => [k, s, l, id, lev].join('/');
const won = r => r.is_victor && r.is_victor.trim() !== '';

// One contest: [candidate, party, votes, %] for everyone, winner first, plus turnout
function contest(tickets, profile) {
  const c = tickets.filter(r => (r.is_vice || '').trim() !== 'Y')
    .map(r => ({ n: r.cand_name.trim(), p: party(r.party_name), v: r.ticket_num, s: r.ticket_percent, w: won(r) }))
    .sort((a, b) => b.v - a.v);
  return {
    c: c.map(x => [x.n, x.p, x.v, x.s, x.w ? 1 : 0]),
    ...(profile ? { t: profile.vote_to_elect, e: profile.votable_population, val: profile.valid_ticket, inv: profile.invalid_ticket } : {})
  };
}
const slim = (x, n = 3) => ({ ...x, c: x.c.slice(0, n) });
function groupBy(rs, key) { const m = new Map(); for (const r of rs) { const k = key(r); m.has(k) ? m.get(k).push(r) : m.set(k, [r]); } return m; }
async function pair(kind, sub, leg, id, lev, code) {
  const p = `${kind}/${sub}/${leg}/${id}/${lev}/${code}.json`;
  const [t, f] = await Promise.all([get('data/tickets/' + p), get('data/profiles/' + p)]);
  return [rows(t), rows(f)];
}

const out = { built: new Date().toISOString().slice(0, 10), pres: {}, ly: {}, head: {}, council: {}, town: {}, seats: {} };

// ---------- President, by county ----------
for (const t of await themes('ELC_P0')) {
  const y = t.vote_date.slice(0, 4), old = t.vote_date < '2010-12-25';
  const [tk, pf] = await pair('ELC', 'P0', '00', t.theme_id, 'C', ALL);
  const [nt, np] = await pair('ELC', 'P0', '00', t.theme_id, 'N', ALL);
  const areas = {};
  for (const [n, rs] of groupBy(tk, r => r.area_name)) areas[region(n, old)] = slim(contest(rs, pf.find(x => x.area_name === n)));
  out.pres[y] = { date: t.vote_date, src: src('ELC', 'P0', '00', t.theme_id, 'C'), old, nation: contest(nt, np[0]), areas };
}

// ---------- City mayors and county magistrates, grouped into four-year cycles ----------
const CYCLE = d => { const y = +d.slice(0, 4); return y <= 1994 ? '1994' : y <= 1998 ? '1997–98' : y <= 2002 ? '2001–02' : y <= 2006 ? '2005–06' : y <= 2010 ? '2009–10' : String(y); };
for (const sub of ['C2', 'C1']) {
  const ts = (await themes('ELC_' + sub)).sort((a, b) => a.vote_date.localeCompare(b.vote_date)); // re-runs overwrite
  for (const t of ts) {
    const cy = CYCLE(t.vote_date), old = t.vote_date < '2009';
    const [tk, pf] = await pair('ELC', sub, '00', t.theme_id, 'C', ALL);
    const o = (out.head[cy] ||= { old, areas: {} });
    for (const [n, rs] of groupBy(tk, r => r.area_name)) {
      if (!rs.some(won)) continue;
      o.areas[region(n, old)] = { ...slim(contest(rs, pf.find(x => x.area_name === n))), d: t.vote_date, src: src('ELC', sub, '00', t.theme_id, 'C') };
    }
  }
}

// ---------- Councils: seats won, by party ----------
for (const sub of ['T2', 'T1']) for (const t of await themes('ELC_' + sub)) {
  if (t.vote_date < '2009') continue;
  const cy = CYCLE(t.vote_date);
  const o = (out.council[cy] ||= { old: false, src: {}, areas: {} });
  if (t.legislator_type_id === 'T1') o.src[sub] = src('ELC', sub, 'T1', t.theme_id, 'C');
  for (const r of rows(await get(`data/tickets/ELC/${sub}/${t.legislator_type_id}/${t.theme_id}/C/${ALL}.json`))) {
    if (!won(r)) continue;
    const a = (o.areas[region(r.area_name, false)] ||= {}), p = party(r.party_name);
    a[p] = (a[p] || 0) + 1;
  }
}

// ---------- Geometry helpers ----------
const districts = JSON.parse(readFileSync(join(root, 'data/taiwan-seats/districts-10t.json')));
const towns = JSON.parse(readFileSync(join(root, 'data/taiwan-seats/towns-10t.json')));
const CODE = {}; // county name -> county code
for (const g of districts.objects.counties.geometries) CODE[norm(g.properties.COUNTYNAME)] = g.properties.COUNTYCODE;
const parent = { '臺中縣': '臺中市', '臺南縣': '臺南市', '高雄縣': '高雄市', '臺北縣': '新北市', '桃園縣': '桃園市' };
const countyNow = n => parent[norm(n)] || norm(n);
const base = s => { const n = norm(s); return n.length > 2 ? n.slice(0, -1) : n; };

// ---------- Township heads (and the six mountain indigenous districts inside the municipalities) ----------
for (const sub of ['D2', 'D1']) {
  const ts = (await themes('ELC_' + sub)).filter(t => t.vote_date >= '2014');
  for (const t of ts) {
    const y = t.vote_date.slice(0, 4), o = (out.town[y] ||= { date: t.vote_date, src: {}, areas: {} });
    o.src[sub] = src('ELC', sub, '00', t.theme_id, 'D');
    const codes = districts.objects.counties.geometries.map(g => g.properties);
    await pool(codes, async c => {
      const code = c.COUNTYCODE.endsWith('000') && +c.COUNTYCODE >= 60000 ? c.COUNTYCODE.slice(0, 2) + '_000' : c.COUNTYCODE.slice(0, 2) + '_' + c.COUNTYCODE.slice(2);
      const [tk, pf] = await pair('ELC', sub, '00', t.theme_id, 'D', `${code}_00_000_0000`);
      for (const [n, rs] of groupBy(tk, r => r.area_name)) o.areas[norm(c.COUNTYNAME) + norm(n)] = slim(contest(rs, pf.find(x => x.area_name === n)), 2);
    });
  }
}

// ---------- Legislative Yuan districts ----------
const lyThemes = (await themes('ELC_L0')).filter(t => t.legislator_type_id === 'L1' && t.session >= 7).sort((a, b) => b.session - a.session);
async function lyYear(t) {
  const counties = groupBy(rows(await get(`data/tickets/ELC/L0/L1/${t.theme_id}/C/${ALL}.json`)), r => `${r.prv_code}_${r.city_code}|${r.area_name}`);
  const seats = {}, vill = [];
  await pool([...counties.keys()], async k => {
    const [code, name] = k.split('|'), key = `${code}_00_000_0000`;
    const [tk, pf] = await pair('ELC', 'L0', 'L1', t.theme_id, 'A', key);
    for (const [a, rs] of groupBy(tk, r => r.area_code)) seats[norm(name) + '-' + (+a || 1)] = { county: countyNow(name), res: slim(contest(rs, pf.find(x => x.area_code === a))) };
    const dept = {};
    for (const r of rows(await get(`data/profiles/ELC/L0/L1/${t.theme_id}/D/${key}.json`))) dept[r.dept_code] = r.area_name;
    for (const r of rows(await get(`data/profiles/ELC/L0/L1/${t.theme_id}/L/${key}.json`)))
      vill.push({ seat: norm(name) + '-' + (+r.area_code || 1), town: countyNow(name) + base(dept[r.dept_code] || ''), v: norm(r.area_name), e: r.votable_population });
  });
  return { seats, vill };
}
const ly = {};
for (const t of lyThemes) ly[t.vote_date.slice(0, 4)] = { date: t.vote_date, src: src('ELC', 'L0', 'L1', t.theme_id, 'C'), ...(await lyYear(t)) };
const ref = new Map(), refTown = new Map();
for (const x of ly['2020'].vill) {
  ref.set(x.town + x.v, x.seat);
  refTown.has(x.town) ? refTown.get(x.town).add(x.seat) : refTown.set(x.town, new Set([x.seat]));
}
const idNow = s => { const [n, k] = s.split('-'); return `${CODE[n]}-${k}`; };
for (const [y, d] of Object.entries(ly)) {
  const flow = {}, from = {}, to = {}; let lost = 0, all = 0;
  for (const x of d.vill) {
    all += x.e;
    const now = ref.get(x.town + x.v) || (refTown.get(x.town)?.size === 1 ? [...refTown.get(x.town)][0] : null);
    if (!now) { lost += x.e; continue; }
    const f = (flow[x.seat] ||= {}); f[now] = (f[now] || 0) + x.e;
    from[x.seat] = (from[x.seat] || 0) + x.e; to[now] = (to[now] || 0) + x.e;
  }
  const areas = {};
  for (const [s, f] of Object.entries(flow)) {
    const [now, e] = Object.entries(f).sort((a, b) => b[1] - a[1])[0];
    const match = +Math.min(e / from[s], e / to[now]).toFixed(3);
    const id = idNow(now);
    if (!areas[id] || areas[id].match < match) areas[id] = { ...d.seats[s].res, was: s, match };
  }
  const seats = {}; // every seat's winner, counted by today's county: the areas above keep only seats that map onto a current one
  for (const x of Object.values(d.seats)) { const w = (x.res.c.find(c => c[4]) || x.res.c[0])[1], o = (seats[x.county] ||= {}); o[w] = (o[w] || 0) + 1; }
  out.ly[y] = { date: d.date, src: d.src, areas, seats };
  console.log('LY', y, Object.keys(d.seats).length, 'seats;', Object.values(areas).filter(a => a.match > 0.995).length, 'unchanged;',
    Object.values(areas).filter(a => a.match <= 0.995 && a.match >= 0.9).length, 'nearly;', Object.values(areas).filter(a => a.match < 0.9).length, 'redrawn;', 'unplaced electors', (100 * lost / all).toFixed(2) + '%');
}

// ---------- The two sample seats, with results by township ----------
async function seatVote(kind, sub, leg, id, code, pick, date) {
  const [at, ap] = await pair(kind, sub, leg, id, sub === 'L0' ? 'A' : 'C', sub === 'L0' ? `${code}_00_000_0000` : ALL);
  const [dt, dp] = await pair(kind, sub, leg, id, 'D', `${code}_00_000_0000`);
  const inSeat = r => !pick || r.area_code === pick;
  const a = at.filter(r => (sub === 'L0' ? inSeat(r) : r.prv_code === code.slice(0, 2) && r.city_code === code.slice(3)));
  const pr = ap.find(r => (sub === 'L0' ? inSeat(r) : r.prv_code === code.slice(0, 2) && r.city_code === code.slice(3)));
  const tw = {};
  for (const [n, rs] of groupBy(dt.filter(inSeat), r => r.area_name)) tw[norm(n)] = kind === 'RCL'
    ? { agree: rs[0].agree_ticket, against: rs[0].disagree_ticket, e: rs[0].votable_population }
    : slim(contest(rs, dp.find(x => x.area_name === n)), 3);
  if (kind === 'RCL') return { date, src: src(kind, sub, leg, id, 'C'), agree: a[0].agree_ticket, against: a[0].disagree_ticket, e: pr.votable_population, t: pr.vote_to_votable, towns: tw };
  return { date, src: src(kind, sub, leg, id, kind === 'BEL' && sub === 'L0' ? 'N' : 'C'), ...contest(a, pr), towns: tw };
}
const t2 = (out.seats['taichung-2'] = {});
for (const t of lyThemes) {
  const y = t.vote_date.slice(0, 4), code = y === '2008' ? '10_006' : y === '2012' ? '03_000' : '66_000';
  t2[y] = await seatVote('ELC', 'L0', 'L1', t.theme_id, code, '02', t.vote_date);
}
t2['2013'] = await seatVote('BEL', 'L0', 'L1', '3e6717538cbdc339051862a62fc2ff79', '05_000', '02', '2013-01-26');
// Each head seat told in full, by the names its area went by: a county that became a city keeps its story
const HEADS = { 'kaohsiung-mayor': ['高雄市'], 'taipei-mayor': ['臺北市'], 'newtaipei-mayor': ['臺北縣', '新北市'],
  'taoyuan-mayor': ['桃園縣', '桃園市'], 'taichung-mayor': ['臺中市'], 'tainan-mayor': ['臺南市'],
  'keelung-mayor': ['基隆市'], 'hsinchucity-mayor': ['新竹市'], 'hsinchucounty-mayor': ['新竹縣'], 'miaoli-mayor': ['苗栗縣'],
  'changhua-mayor': ['彰化縣'], 'nantou-mayor': ['南投縣'], 'yunlin-mayor': ['雲林縣'], 'chiayicity-mayor': ['嘉義市'],
  'chiayicounty-mayor': ['嘉義縣'], 'pingtung-mayor': ['屏東縣'], 'yilan-mayor': ['宜蘭縣'], 'hualien-mayor': ['花蓮縣'],
  'taitung-mayor': ['臺東縣'], 'penghu-mayor': ['澎湖縣'], 'kinmen-mayor': ['金門縣'], 'lienchiang-mayor': ['連江縣'] };
for (const k of Object.keys(HEADS)) out.seats[k] = {};
for (const sub of ['C2', 'C1']) for (const t of await themes('ELC_' + sub)) {
  const all = rows(await get(`data/tickets/ELC/${sub}/00/${t.theme_id}/C/${ALL}.json`));
  for (const [k, names] of Object.entries(HEADS)) {
    const r = all.find(x => names.includes(norm(x.area_name)));
    if (r) out.seats[k][t.vote_date.slice(0, 4)] = await seatVote('ELC', sub, '00', t.theme_id, `${r.prv_code}_${r.city_code}`, null, t.vote_date);
  }
}
const kh = out.seats['kaohsiung-mayor'];
kh['2020b'] = await seatVote('BEL', 'C1', '00', '4f9c64c708b10bbee8ff568fcc3529b8', '64_000', null, '2020-08-15');
kh['2020r'] = await seatVote('RCL', 'C1', '00', '4352353c46fd35c96f5a332e231e67d4', '64_000', null, '2020-06-06');

const head = '// Generated by scripts/build-taiwan-seats.mjs. Do not edit by hand.\n';
writeFileSync(join(root, 'js/taiwan-seats-results.js'), head + 'window.TS_RESULTS=' + JSON.stringify(out) + ';\n');
writeFileSync(join(root, 'js/taiwan-seats-geo.js'), head + '// Boundaries: taiwan-atlas 2021.9.20 (MIT), from Ministry of the Interior shapefiles.\nwindow.TS_GEO=' + JSON.stringify({ districts, towns }) + ';\n');

// ---------- Checks ----------
console.log('pres', Object.entries(out.pres).map(([y, d]) => y + ':' + Object.keys(d.areas).length).join(' '));
console.log('head', Object.entries(out.head).map(([y, d]) => y + ':' + Object.keys(d.areas).length).join(' '));
console.log('council', Object.entries(out.council).map(([y, d]) => y + ':' + Object.keys(d.areas).length + '/' + Object.values(d.areas).flatMap(Object.values).reduce((a, b) => a + b, 0)).join(' '));
console.log('town', Object.entries(out.town).map(([y, d]) => y + ':' + Object.keys(d.areas).length).join(' '));
for (const [s, o] of Object.entries(out.seats)) for (const [y, d] of Object.entries(o)) {
  const sum = d.c ? Object.values(d.towns).reduce((a, t) => a + (t.c.find(c => c[0] === d.c[0][0])?.[2] || 0), 0) : Object.values(d.towns).reduce((a, t) => a + t.agree, 0);
  console.log(s, y, Object.keys(d.towns).length, 'towns', sum === (d.c ? d.c[0][2] : d.agree) ? 'sum OK' : `SUM MISMATCH ${sum}`);
}
