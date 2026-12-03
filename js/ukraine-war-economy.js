/* Russia–Ukraine war economy explainer: reveal-on-scroll, progress bar, TOC, copy link, plus the graphics:
   the event-by-event scroll section (pinned front-line map, player picker), the stakeholder world map (ARIA tablist), GDP bars and the
   inflation chart. Data in js/ukraine-war-economy-data.js; maps use the vendored d3, topojson and world-110m. */

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NARROW = matchMedia('(max-width: 560px)').matches;

const rio = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in-view');
  rio.unobserve(e.target);
}), { threshold: 0.15 });
document.querySelectorAll('.rv').forEach((e) => rio.observe(e));

const prog = document.getElementById('prog');
const tocLinks = [...document.querySelectorAll('#toc a')];
const secs = tocLinks.map((a) => document.querySelector(a.getAttribute('href')));
addEventListener('scroll', () => {
  const h = document.documentElement;
  if (prog) prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  let cur = 0;
  secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
  tocLinks.forEach((a, i) => a.classList.toggle('on', i === cur));
}, { passive: true });
tocLinks.forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}));
const copyBtn = document.getElementById('copyLink');
if (copyBtn) copyBtn.addEventListener('click', async (e) => {
  try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; }
  catch (_) { e.target.textContent = 'Copy from address bar'; }
});

/* ---------------- shared helpers ---------------- */
const SVGNS = 'http://www.w3.org/2000/svg';
const mk = (t, a, p) => { const e = document.createElementNS(SVGNS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
const say = (p, x, y, str, a = {}) => { const t = mk('text', Object.assign({ x, y, 'font-family': 'Inter' }, a), p); t.textContent = str; return t; };
const RED = '#c2412d', BLUE = '#2463d6', INK = '#1f1f22', MUTED = '#8a8578', RULE = '#e4dfd3';
const D = window.UWE_DATA;
const hasMap = !!(window.d3 && window.topojson && window.__WORLD110M);
const FEATS = hasMap ? topojson.feature(window.__WORLD110M, window.__WORLD110M.objects.countries).features : [];
const fs = NARROW ? 1.7 : 1;

// The 110m world outline has a very coarse Ukrainian coast and draws Crimea as a piece of Russia. Fix both, for both maps:
// keep Ukraine's land borders, swap in the coast from D.COAST, and drop Russia's Crimea piece.
if (hasMap && D) {
  const ukr = FEATS.find((f) => f.properties.name === 'Ukraine'), rus = FEATS.find((f) => f.properties.name === 'Russia');
  const ring = ukr.geometry.coordinates[0].slice(0, -1);
  const near = (ll) => d3.minIndex(ring, (p) => d3.geoDistance(p, ll));
  const arc = (a, b) => { const out = []; for (let i = a; ; i = (i + 1) % ring.length) { out.push(ring[i]); if (i === b) return out; } };
  const danube = near([29.6, 45.29]), azov = near([38.22, 47.1]);
  const one = arc(azov, danube), two = arc(danube, azov), lat = (r) => d3.mean(r, (p) => p[1]), lon = (r) => d3.mean(r, (p) => p[0]);
  const full = (lat(one) > lat(two) ? one : two.reverse()).concat(D.COAST); // the northern way round, then the coast back
  full.push(full[0]);
  ukr.geometry = { type: 'Polygon', coordinates: [full] };
  if (d3.geoArea(ukr) > 2 * Math.PI) full.reverse();
  rus.geometry.coordinates = rus.geometry.coordinates.filter(([r]) => !(lon(r) > 32 && lon(r) < 37 && lat(r) > 44 && lat(r) < 46.5));
}

/* ---------------- 1. The war, event by event: pinned front-line map + player picker ---------------- */
(function scrolly() {
  const s = document.getElementById('uwMap'), wrap = document.getElementById('uwScrolly');
  if (!s || !wrap || !D) return;
  const W = 680, H = 470;
  let showFront = () => {}, showMark = () => {}, showInfra = () => {};
  if (!hasMap) say(s, W / 2, H / 2, 'Map data did not load.', { 'text-anchor': 'middle', fill: MUTED, 'font-size': 14 });
  else {
    const proj = d3.geoMercator().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[21.9, 44.3], [40.6, 52.45]] } });
    const gp = d3.geoPath(proj);
    const rp = (ring) => 'M' + ring.map((p) => proj(p).map((n) => n.toFixed(1)).join(',')).join('L') + 'Z';
    mk('rect', { x: 0, y: 0, width: W, height: H, fill: '#e3eaee' }, s);
    const base = mk('g', {}, s);
    const ukrD = gp(FEATS.find((f) => f.properties.name === 'Ukraine')), crimeaD = rp(D.CRIMEA);
    FEATS.forEach((f) => { if (f.properties.name !== 'Ukraine') mk('path', { d: gp(f), fill: '#ebe6da', stroke: '#fff', 'stroke-width': 1 }, base); });
    mk('path', { d: ukrD, fill: '#fbf8f1', stroke: '#9b958a', 'stroke-width': 1.2 }, base);
    const cp = mk('clipPath', { id: 'uaClip' }, mk('defs', {}, s));
    mk('path', { d: ukrD }, cp);
    // One layer per snapshot, cross-faded; Ukrainian-held ground in Russia sits outside the clip
    const layers = D.FRONT.map((snap) => {
      const g = mk('g', { class: 'occ', 'clip-path': 'url(#uaClip)', opacity: 0 }, s);
      snap.rings.forEach((r) => mk('path', { d: rp(r), fill: '#e9a493', stroke: '#c2412d', 'stroke-width': 1, 'stroke-opacity': .6 }, g));
      const u = mk('g', { class: 'occ', opacity: 0 }, s);
      (snap.ua || []).forEach((r) => mk('path', { d: rp(r), fill: '#8fb0ee', stroke: BLUE, 'stroke-width': 1.2 }, u));
      return [g, u];
    });
    // Land held before the 2022 invasion: Crimea (from March 2014), then part of Donbas as well
    const pre = mk('g', { 'clip-path': 'url(#uaClip)' }, s);
    const pres = [crimeaD, rp(D.ORDLO)].map((d) => mk('path', { class: 'occ', d, fill: '#b4503f' }, pre));
    mk('path', { d: ukrD, fill: 'none', stroke: '#6f6a60', 'stroke-width': 1.3 }, s);
    mk('path', { d: 'M' + D.RIVER.map((p) => proj(p).map((n) => n.toFixed(1)).join(',')).join('L'), fill: 'none', stroke: '#5b93b8', 'stroke-width': 2.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s);
    const lab = mk('g', {}, s), labs = lab, mfs = innerWidth <= 900 ? 1.5 : 1;
    [['RUSSIA', [39.3, 51.85]], ['BELARUS', [27.6, 52.15]], ['POLAND', [22.7, 51.0]], ['ROMANIA', [24.6, 45.9]], ['MOLDOVA', [28.6, 47.35]], ['Black Sea', [31.4, 44.75]]].forEach(([n, ll]) => {
      if (mfs > 1 && n === 'MOLDOVA') return;
      const [x, y] = proj(ll);
      say(lab, x, y, n, { 'text-anchor': 'middle', 'font-size': 11 * mfs, 'font-weight': 600, 'letter-spacing': n === n.toUpperCase() ? '.12em' : 0, fill: '#9b958a', 'font-style': n === 'Black Sea' ? 'italic' : 'normal' });
    });
    D.CITIES.forEach((c) => {
      if (mfs > 1 && c.small) return;
      const [x, y] = proj(c.ll), lab = mk('g', c.infra ? { class: 'uw-swap' } : {}, labs);
      mk('circle', { cx: x, cy: y, r: c.cap ? 4 : 2.8, fill: c.cap ? INK : '#fff', stroke: INK, 'stroke-width': 1.2 }, lab);
      const left = ['Lviv', 'Odesa', 'Kherson', 'Zaporizhzhia', 'Sevastopol', 'Bakhmut'].includes(c.n);
      say(lab, x + (left ? -6 : 6), y + 4, c.n, { class: 'lab', 'text-anchor': left ? 'end' : 'start', 'font-size': (c.small ? 10.5 : 12) * mfs, 'font-weight': c.cap ? 800 : 600, fill: INK });
    });
    const [rx, ry] = proj([32.35, 49.0]);
    say(lab, rx, ry, 'Dnipro river', { class: 'lab', 'text-anchor': 'middle', 'font-size': 11 * mfs, 'font-weight': 600, 'font-style': 'italic', fill: '#2f6a91' });
    // Key infrastructure: hidden until the button is pressed; grey = out of use or badly damaged by the date on the card
    const GREY = '#8f8b82', infra = mk('g', { id: 'uwInfra' }, s);
    const icon = (k, x, y, off, p) => {
      const a = { fill: off ? GREY : D.KINDS[k].col, stroke: '#fff', 'stroke-width': 1.3 };
      if (k === 'nuke') mk('circle', Object.assign({ cx: x, cy: y, r: 6 }, a), p);
      if (k === 'port') mk('rect', Object.assign({ x: x - 5, y: y - 5, width: 10, height: 10 }, a), p);
      if (k === 'dam') mk('path', Object.assign({ d: `M${x},${y - 7}L${x + 7},${y}L${x},${y + 7}L${x - 7},${y}Z` }, a), p);
      if (k === 'steel') mk('path', Object.assign({ d: `M${x},${y - 7}L${x + 7},${y + 5}L${x - 7},${y + 5}Z` }, a), p);
      if (k === 'bridge') mk('rect', Object.assign({ x: x - 8, y: y - 3, width: 16, height: 6, rx: 2 }, a), p);
      if (k === 'gas' || k === 'oil') mk('path', { d: `M${x - 8},${y}L${x + 8},${y}`, stroke: a.fill, 'stroke-width': 3.5 }, p);
    };
    showInfra = (now, mark) => {
      infra.replaceChildren();
      D.INFRA.forEach((o) => {
        if ((o.from && now < when(o.from)) || (mark && mark.n === o.n)) return;
        const off = !!o.off && now >= when(o.off);
        if (o.line) {
          const pts = o.line.map(proj), at = proj(o.at);
          mk('path', { d: 'M' + pts.map((q) => q.map((n) => n.toFixed(1)).join(',')).join('L'), fill: 'none', stroke: off ? GREY : D.KINDS[o.k].col, 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'stroke-dasharray': off ? '5 5' : 'none' }, infra);
          say(infra, at[0], at[1], o.n, { class: 'lab', 'text-anchor': 'middle', 'font-size': 10.5 * mfs, 'font-weight': 700, fill: off ? '#6f6b63' : D.KINDS[o.k].col });
          return;
        }
        const [x, y] = proj(o.ll);
        icon(o.k, x, y, off, infra);
        say(infra, x + (o.left ? -10 : 10), y + 4, o.n, { class: 'lab', 'text-anchor': o.left ? 'end' : 'start', 'font-size': 10.5 * mfs, 'font-weight': 700, fill: off ? '#6f6b63' : INK });
      });
    };
    const key = document.getElementById('uwKey');
    Object.entries(D.KINDS).concat([['off', { n: 'Grey: out of use or badly damaged' }]]).forEach(([k, v]) => {
      const sp = document.createElement('span');
      if (k !== 'off') { const g = mk('svg', { width: 18, height: 16, viewBox: '-9 -8 18 16', 'aria-hidden': 'true' }, sp); icon(k, 0, 0, false, g); }
      sp.append(v.n); key.append(sp);
    });
    const mark = mk('g', {}, s);
    showMark = (m) => {
      mark.replaceChildren();
      if (!m) return;
      const [x, y] = proj(m.ll);
      mk('circle', { cx: x, cy: y, r: 6.5, fill: '#f2c94c', stroke: INK, 'stroke-width': 2.5 }, mark);
      say(mark, x + 10, y + 13 * mfs, m.n, { class: 'lab', 'font-size': 12 * mfs, 'font-weight': 800, fill: INK });
    };
    showFront = (i) => {
      layers.forEach(([g, u], j) => { g.setAttribute('opacity', j === i ? 1 : 0); u.setAttribute('opacity', j === i ? 1 : 0); });
      const n = D.FRONT[i].pre ?? 2;
      pres.forEach((p, j) => p.setAttribute('opacity', j < n ? 1 : 0));
    };
  }

  const steps = [...wrap.querySelectorAll('.uw-step')];
  const yrEl = document.getElementById('uwYr'), tEl = document.getElementById('uwTitle'), pctEl = document.getElementById('uwPct');
  // A card's date as a number; a card with only a month or a year counts as the end of it
  function when(str) {
    const m = [...str.matchAll(/(?:(\d{1,2}) )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/g)].pop(), y = +str.match(/\d{4}/)[0];
    return m ? y * 400 + 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m[2]) / 3 * 32 + +(m[1] || 31) : y * 400 + 399;
  }
  const btn = document.getElementById('uwInfraBtn');
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', on);
    document.getElementById('uwKey').hidden = !on;
    btn.closest('.uw-mapbox').classList.toggle('infra', on);
  });
  if (!hasMap) btn.hidden = true;
  let cur = -1;
  function setStep(i) {
    if (i === cur || !D.STEPS[i]) return;
    cur = i;
    steps.forEach((st, j) => st.classList.toggle('on', j === i));
    const f = D.FRONT[D.STEPS[i].f];
    showFront(D.STEPS[i].f);
    showMark(D.STEPS[i].mark);
    showInfra(when(steps[i].querySelector('.uw-yr').textContent), D.STEPS[i].mark);
    yrEl.textContent = steps[i].querySelector('.uw-yr').textContent;
    const title = steps[i].querySelector('h3').textContent;
    tEl.textContent = title;
    pctEl.textContent = f.pct ? `About ${f.pct}% of Ukraine held by Russia` : f.pct === 0 ? 'No land held by Russia' : '';
    s.setAttribute('aria-label', `Map of Ukraine, ${yrEl.textContent}: ${title}. ${pctEl.textContent}`);
  }

  // Player picker: a native select (keyboard accessible) in the desktop bar and in the phone map box
  const short = { ua: 'UA', ru: 'RU', us: 'US', eu: 'EU', cn: 'CN', in: 'IN', kp: 'NK', ir: 'IR', imf: 'IMF' };
  const desc = { ua: 'The invaded country', ru: 'The invader', us: 'Arms supplier, then broker', eu: 'Paymaster and holder of Russia’s reserves', cn: 'Russia’s biggest oil customer', in: 'Russia’s second oil customer', kp: 'Russia’s ally: soldiers and workers', ir: 'Russia’s drone supplier', imf: 'Ukraine’s gatekeeper lender' };
  // Before the invasion the same players had other parts
  const descPre = { ua: 'Independent since 1991', ru: 'Ukraine’s neighbour and gas supplier', us: 'Guarantor of Ukraine’s borders, on paper', eu: 'Buyer of the gas that crosses Ukraine', cn: 'Not yet part of the story', in: 'Not yet part of the story', kp: 'Not yet part of the story', ir: 'Not yet part of the story', imf: 'Ukraine’s lender in a crisis' };
  const warFrom = steps.findIndex((el) => el.id === 'ev-2022');
  const sels = [];
  wrap.querySelectorAll('.uw-pick').forEach((box) => {
    const av = document.createElement('span'); av.className = 'uw-selav'; av.setAttribute('aria-hidden', 'true');
    const sel = document.createElement('select'); sel.className = 'uw-sel'; sel.setAttribute('aria-label', 'Choose a player to follow');
    D.STAKE.forEach((st) => { const o = document.createElement('option'); o.value = st.id; o.textContent = st.name; sel.append(o); });
    sel.addEventListener('change', () => pick(sel.value));
    box.append(av, sel); sels.push([sel, av]);
  });
  function pick(k) {
    const st = D.STAKE.find((x) => x.id === k); if (!st) return;
    sels.forEach(([sel, av]) => { sel.value = k; av.textContent = short[k]; av.style.setProperty('--pc', st.col); });
    steps.forEach((el, i) => {
      const box = el.querySelector('.uw-person'); if (!box) return;
      const note = (D.STEPS[i] && D.STEPS[i].p[k]) || '';
      box.style.setProperty('--pc', st.col);
      box.innerHTML = '';
      const who = document.createElement('div'); who.className = 'uw-who';
      const av = document.createElement('span'); av.className = 'uw-av'; av.textContent = short[k]; av.setAttribute('aria-hidden', 'true');
      const nm = document.createElement('div');
      const wn = document.createElement('div'); wn.className = 'uw-wn'; wn.textContent = st.name;
      const wm = document.createElement('div'); wm.className = 'uw-wm'; wm.textContent = (i < warFrom ? descPre : desc)[k];
      nm.append(wn, wm); who.append(av, nm);
      const p = document.createElement('p'); p.className = 'uw-wt' + (note ? '' : ' quiet');
      p.textContent = note || 'Not directly involved at this point.';
      box.append(who, p);
    });
  }
  pick('ua');

  const NARROWMAP = matchMedia('(max-width: 900px)').matches;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStep(+e.target.dataset.i); }),
    { rootMargin: NARROWMAP ? '-70% 0px -25% 0px' : '-48% 0px -48% 0px' });
  steps.forEach((st) => io.observe(st));
  setStep(0);
  // Hide the table of contents while the wide scroll section is on screen
  const wideObs = new IntersectionObserver((es) => es.forEach((e) => document.body.classList.toggle('uw-wide', e.isIntersecting)), { rootMargin: '-60px 0px -60px 0px' });
  wideObs.observe(wrap);
})();

/* ---------------- 2. Growth: Russia vs Ukraine, 2022–2025 ---------------- */
(function gdpChart() {
  const s = document.getElementById('gdpSvg'); if (!s || !D) return;
  const W = 680, H = NARROW ? 380 : 300;
  s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const L = NARROW ? 70 : 46, R = W - 10, T = 20, B = H - (NARROW ? 46 : 34);
  const lo = -35, hi = 8, y = (v) => T + (hi - v) / (hi - lo) * (B - T);
  [-30, -20, -10, 0].concat([5]).forEach((v) => {
    mk('line', { x1: L, x2: R, y1: y(v), y2: y(v), stroke: v === 0 ? INK : RULE, 'stroke-width': v === 0 ? 1.2 : 1 }, s);
    say(s, L - 8, y(v) + 4, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%', { 'text-anchor': 'end', 'font-size': 11 * fs, fill: MUTED });
  });
  const n = D.GDP.years.length, gw = (R - L) / n, bw = Math.min(56, gw * 0.3);
  D.GDP.years.forEach((yr, i) => {
    const cx = L + gw * (i + 0.5);
    [['ru', RED, -1], ['ua', BLUE, 1]].forEach(([k, col, side]) => {
      const v = D.GDP[k][i], x = cx + (side < 0 ? -bw - 3 : 3);
      mk('rect', { x, y: Math.min(y(v), y(0)), width: bw, height: Math.max(1, Math.abs(y(v) - y(0))), fill: col }, s);
      const ty = v >= 0 ? y(v) - 6 : y(v) + 15 * fs;
      say(s, x + bw / 2, ty, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + '%', { 'text-anchor': 'middle', 'font-size': 11.5 * fs, 'font-weight': 700, fill: INK });
    });
    say(s, cx, H - 10, String(yr), { 'text-anchor': 'middle', 'font-size': 12 * fs, 'font-weight': 700, fill: INK });
  });
})();

/* ---------------- 3. Inflation: two peaks, opposite causes ---------------- */
(function cpiChart() {
  const s = document.getElementById('cpiSvg'); if (!s || !D) return;
  const W = 680, H = NARROW ? 420 : 300;
  s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const L = NARROW ? 64 : 42, R = W - 16, T = 24, B = H - (NARROW ? 44 : 32);
  const m0 = 2022 * 12, m1 = 2026 * 12;
  const mo = (str) => { const [a, b] = str.split('-').map(Number); return a * 12 + b - 1; };
  const x = (m) => L + (m - m0) / (m1 - m0) * (R - L), y = (v) => T + (30 - v) / 30 * (B - T);
  [0, 10, 20, 30].forEach((v) => {
    mk('line', { x1: L, x2: R, y1: y(v), y2: y(v), stroke: v === 0 ? INK : RULE }, s);
    say(s, L - 8, y(v) + 4, v + '%', { 'text-anchor': 'end', 'font-size': 11 * fs, fill: MUTED });
  });
  [2022, 2023, 2024, 2025, 2026].forEach((yr) => {
    const xx = x(yr * 12);
    mk('line', { x1: xx, x2: xx, y1: B, y2: B + 5, stroke: INK }, s);
    if (yr < 2026) say(s, x(yr * 12 + 6), H - 10, String(yr), { 'text-anchor': 'middle', 'font-size': 12 * fs, 'font-weight': 700, fill: INK });
  });
  [['ru', RED, -1], ['ua', BLUE, 1]].forEach(([k, col, side]) => {
    const ms = D.CPI[k].map(([m]) => mo(m));
    const pts = D.CPI[k].map(([m, v]) => [x(mo(m)), y(v), v]);
    // Points more than a year apart are joined with a faint dashed line: the path between them is unknown here
    pts.slice(1).forEach((p, i) => {
      const far = ms[i + 1] - ms[i] > 12;
      mk('line', { x1: pts[i][0], y1: pts[i][1], x2: p[0], y2: p[1], stroke: col, 'stroke-width': far ? 1.5 : 2.2, 'stroke-dasharray': far ? '4 5' : 'none', opacity: far ? .6 : 1 }, s);
    });
    pts.forEach(([px, py, v]) => {
      mk('circle', { cx: px, cy: py, r: 4.5, fill: '#fff', stroke: col, 'stroke-width': 2.2 }, s);
      say(s, px, side < 0 ? py + 13 + 8 * fs : py - 9, v.toFixed(1) + '%', { 'text-anchor': 'middle', 'font-size': 11 * fs, 'font-weight': 700, fill: col });
    });
  });
})();

/* ---------------- 4. Who's in it: the stakeholder map ---------------- */
(function stakeMap() {
  const s = document.getElementById('smSvg'); if (!s || !D) return;
  const box = document.getElementById('smTabs'), panel = document.getElementById('smPanel');
  const W = 680, H = 330;
  if (!hasMap) { say(s, W / 2, H / 2, 'Map data did not load.', { 'text-anchor': 'middle', fill: MUTED, 'font-size': 14 }); }
  const proj = hasMap && d3.geoNaturalEarth1().rotate([-25, 0]).fitExtent([[0, 0], [W, H]], { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[-84, 24], [132, 24], [-84, 60], [132, 60], [25, 68]] } });
  const gp = hasMap && d3.geoPath(proj);
  const byName = new Map();
  if (hasMap) {
    mk('rect', { x: 0, y: 0, width: W, height: H, fill: '#eef2f4' }, s);
    const g = mk('g', {}, s);
    FEATS.forEach((f) => {
      const p = mk('path', { d: gp(f), fill: '#e6e1d5', stroke: '#fff', 'stroke-width': .6 }, g);
      byName.set(f.properties.name, p);
    });
  }
  const defs = mk('defs', {}, s), fl = mk('g', {}, s);
  D.STAKE.forEach((st) => {
    const m = mk('marker', { id: 'ah-' + st.id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    mk('path', { d: 'M0,0L10,5L0,10Z', fill: st.col }, m);
  });
  const tabs = [...box.querySelectorAll('[role=tab]')], ind = box.querySelector('.gr-ind');

  function draw(st) {
    byName.forEach((p, n) => {
      const on = st.c.includes(n);
      const tint = n === 'Ukraine' ? '#cfdcf5' : n === 'Russia' ? '#f1d3cb' : '#e6e1d5';
      p.setAttribute('fill', on ? st.col : tint);
    });
    fl.textContent = '';
    if (!hasMap) return;
    const seen = {};
    st.flows.forEach(([a, b, label]) => {
      const key = a.join() + b.join(); seen[key] = (seen[key] || 0) + 1;
      const k = seen[key] === 1 ? 1 : -1;
      const [x1, y1] = proj(a), [x2, y2] = proj(b);
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
      const cx = (x1 + x2) / 2 - dy / len * len * 0.22 * k, cy = (y1 + y2) / 2 + dx / len * len * 0.22 * k;
      mk('path', { class: 'flow', d: `M${x1},${y1}Q${cx},${cy} ${x2},${y2}`, stroke: st.col, 'marker-end': `url(#ah-${st.id})` }, fl);
      mk('circle', { cx: x1, cy: y1, r: 3.5, fill: st.col, stroke: '#fff', 'stroke-width': 1 }, fl);
      const t = st.flows.length > 1 ? 0.72 : 0.5, q = (u, c, v) => (1 - t) * (1 - t) * u + 2 * t * (1 - t) * c + t * t * v;
      const lx = q(x1, cx, x2), ly = q(y1, cy, y2);
      say(fl, lx, ly + 4, label, { class: 'flowl', 'text-anchor': 'middle', fill: st.col, 'font-size': 11 * (NARROW ? 1.5 : 1) });
    });
    if (st.id === 'imf') {
      const [x, y] = proj([-77, 38.9]);
      say(fl, x, y + 20 * (NARROW ? 1.4 : 1), 'IMF, Washington', { class: 'flowl', 'text-anchor': 'middle', fill: st.col, 'font-size': 11 * (NARROW ? 1.5 : 1) });
    }
  }
  function fillPanel(st) {
    panel.style.setProperty('--c', st.col);
    panel.innerHTML = '';
    const h = document.createElement('h4'); h.textContent = st.name; panel.append(h);
    const p = document.createElement('p'); p.textContent = st.role; panel.append(p);
    const dl = document.createElement('dl');
    st.money.forEach(([big, txt]) => {
      const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = big; dd.textContent = txt; d.append(dt, dd); dl.append(d);
    });
    panel.append(dl);
  }
  function select(n, focus) {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === n); t.tabIndex = j === n ? 0 : -1; });
    const t = tabs[n], st = D.STAKE.find((x) => x.id === t.dataset.k);
    ind.style.transform = `translateX(${t.offsetLeft}px)`; ind.style.width = t.offsetWidth + 'px'; ind.style.background = st.col;
    if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: t.offsetLeft - 24, behavior: reduced ? 'auto' : 'smooth' });
    if (focus) t.focus();
    draw(st); fillPanel(st);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); select((n + tabs.length) % tabs.length, true);
    });
  });
  const cur = () => Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
  addEventListener('resize', () => select(cur()));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => select(cur()));
  select(0);
})();
