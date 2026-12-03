/* Japan's lost decades explainer: reveal-on-scroll, progress bar, TOC, copy link,
   the pinned timeline graphic (era track, Nikkei 225 and yen per dollar, interest rate; data in
   js/japan-bubble-data.js), and the land-and-share feedback loop. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* give each flow/loop child an index so it can cascade in with a stagger */
document.querySelectorAll('.flow, .loop-steps').forEach((chain) => {
  [...chain.children].forEach((child, i) => child.style.setProperty('--i', i));
});

/* reveal on scroll (same pattern as the other explainers) */
const rio = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in-view');
  e.target.querySelectorAll('.ltrack i[data-w]').forEach((b) => { b.style.width = b.dataset.w + '%'; });
  rio.unobserve(e.target);
}), { threshold: 0.15 });
document.querySelectorAll('.rv, #qs').forEach((e) => rio.observe(e));

/* progress bar + active TOC link */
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

/* copy link */
const copyBtn = document.getElementById('copyLink');
if (copyBtn) copyBtn.addEventListener('click', async (e) => {
  try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; }
  catch (_) { e.target.textContent = 'Copy from address bar'; }
});

/* ---------------- pinned timeline graphic, 1945–2026 ---------------- */
(function () {
  const track = document.getElementById('jbTrack'), chart = document.getElementById('jbChart');
  if (!track || !chart || typeof JB_NK === 'undefined') return;
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const say = (p, x, y, str, a = {}) => { const t = mk('text', Object.assign({ x, y, 'font-family': 'Inter' }, a), p); t.textContent = str; return t; };
  const fmt = (v) => Math.round(v).toLocaleString('en-GB');
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const NARROW = matchMedia('(max-width: 900px)').matches;
  const fs = NARROW ? 1.5 : 1;
  const steps = [...document.querySelectorAll('#jbSteps .step')];

  // month index of time t in a monthly series starting at 'YYYY-MM'
  const base = (s) => +s.slice(0, 4) * 12 + (+s.slice(5, 7) - 1);
  const idxOf = (t, s0) => Math.floor(t * 12 + 1e-6) - base(s0);
  const monthName = (s0, i) => { const m = base(s0) + i; return MON[m % 12] + ' ' + Math.floor(m / 12); };
  const NK_START = 1949 + 4.5 / 12; // 16 May 1949
  const PEG_START = 1949 + 3.8 / 12; // 25 April 1949
  const FX_START = 1971; // monthly series starts January 1971

  const ERAS = [
    { a: 1945.6, z: 1952.3, n: 'Occupation', c: '#4a3a2a' },
    { a: 1952.3, z: 1973.8, n: 'Miracle', c: '#264438' },
    { a: 1973.8, z: 1985.72, n: 'Slower growth', c: '#3a3550' },
    { a: 1985.72, z: 1990, n: 'Bubble', c: '#7a2a22' },
    { a: 1990, z: 1999, n: 'Bust', c: '#4a2a2a' },
    { a: 1999, z: 2013, n: 'Zero rates', c: '#2a3a4a' },
    { a: 2013, z: 2024.2, n: 'Reflation', c: '#5a4a1c' },
    { a: 2024.2, z: 2026.95, n: 'Normal', c: '#2f4a3a' }
  ];

  /* ----- era track ----- */
  const TW = 600, TH = NARROW ? 58 : 50, TL = 10, TR = TW - 10, TY = 24;
  track.setAttribute('viewBox', `0 0 ${TW} ${TH}`);
  const TX = (t) => TL + (t - 1944) / (2028 - 1944) * (TR - TL);
  ERAS.forEach((e) => {
    mk('rect', { x: TX(e.a), y: TY - 8, width: TX(e.z) - TX(e.a), height: 16, fill: e.c, opacity: 0.55 }, track);
    if (TX(e.z) - TX(e.a) > 62 * fs) say(track, (TX(e.a) + TX(e.z)) / 2, TY - 12, e.n, { 'text-anchor': 'middle', 'font-size': 9.5 * fs, 'font-weight': 700, fill: '#8d8a84', 'letter-spacing': '.06em' });
  });
  mk('line', { x1: TX(1945.6), x2: TX(2026.95), y1: TY, y2: TY, stroke: '#2e2e34', 'stroke-width': 3, 'stroke-linecap': 'round' }, track);
  const fill = mk('rect', { class: 'fill', x: TX(1945.6), y: TY - 1.5, height: 3, width: 0, fill: '#c2412d', rx: 1.5 }, track);
  [1950, 1970, 1990, 2010].forEach((y) => {
    mk('line', { x1: TX(y), x2: TX(y), y1: TY + 9, y2: TY + 13, stroke: '#4a4a50' }, track);
    say(track, TX(y), TH - 3, String(y), { 'text-anchor': 'middle', 'font-size': 10 * fs, fill: '#8d8a84' });
  });
  const evs = steps.map((st) => mk('circle', { class: 'ev', cx: TX(+st.dataset.t), cy: TY, r: 3 * fs, fill: '#55555c' }, track));

  /* ----- chart: Nikkei 225 (top) and yen per dollar (bottom), both linear ----- */
  const W = 600, H = NARROW ? 380 : 430, L = NARROW ? 66 : 50, R = W - 14;
  const T1 = 24, B1 = NARROW ? 200 : 236, T2 = B1 + (NARROW ? 46 : 40), B2 = H - (NARROW ? 30 : 24);
  chart.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const t0 = 1945, t1 = 2027.2;
  const X = (t) => L + (t - t0) / (t1 - t0) * (R - L);
  const YN = (v) => B1 - v / 75000 * (B1 - T1);
  const YF = (v) => B2 - v / 400 * (B2 - T2);
  const cs = NARROW ? 16 : 11;

  say(chart, L, T1 - 10, 'Nikkei 225', { 'font-size': cs, 'font-weight': 700, fill: '#f0a15a' });
  [0, 20000, 40000, 60000].forEach((v) => {
    mk('line', { x1: L, x2: R, y1: YN(v), y2: YN(v), stroke: '#24242a' }, chart);
    say(chart, L - 6, YN(v) + 4, v ? (v / 1000) + 'k' : '0', { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
  });
  say(chart, L, T2 - 10, 'Yen per US dollar', { 'font-size': cs, 'font-weight': 700, fill: '#e9e6df' });
  [0, 100, 200, 300].forEach((v) => {
    mk('line', { x1: L, x2: R, y1: YF(v), y2: YF(v), stroke: '#24242a' }, chart);
    say(chart, L - 6, YF(v) + 4, String(v), { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
  });
  (NARROW ? [1950, 1970, 1990, 2010] : [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]).forEach((y) =>
    say(chart, X(y), H - 6, String(y), { 'text-anchor': 'middle', 'font-size': cs, fill: '#8d8a84' }));

  const nkT = (i) => NK_START - 4.5 / 12 + (i + 1) / 12; // month-end
  const nkPts = JB_NK.map((v, i) => [Math.min(nkT(i), 2026.92), v]);
  const fxPts = [[PEG_START, 360], [1971 - 0.01, 360]].concat(JB_FX.map((v, i) => [FX_START + (i + 0.5) / 12, v]));
  const path = (pts, Y) => 'M' + pts.map(([t, v]) => X(t).toFixed(1) + ' ' + Y(v).toFixed(1)).join('L');
  const nkD = path(nkPts, YN), fxD = path(fxPts, YF);
  mk('path', { d: nkD, fill: 'none', stroke: '#f0a15a', 'stroke-width': 1.6, opacity: 0.13 }, chart);
  mk('path', { d: fxD, fill: 'none', stroke: '#e9e6df', 'stroke-width': 1.6, opacity: 0.13 }, chart);
  const defs = mk('defs', {}, chart), clip = mk('clipPath', { id: 'jbClip' }, defs);
  const clipR = mk('rect', { class: 'clipr', x: 0, y: 0, width: 0, height: H }, clip);
  const g = mk('g', { 'clip-path': 'url(#jbClip)' }, chart);
  mk('path', { d: nkD, fill: 'none', stroke: '#f0a15a', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: fxD, fill: 'none', stroke: '#e9e6df', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
  say(g, X(1960), YF(360) + cs + 4, '360 fixed', { 'text-anchor': 'middle', 'font-size': cs * 0.9, fill: '#b9b5ad' });

  // labelled markers, each shown once the reader has reached it
  const marks = [
    { t: 1989.99, v: 38916, Y: YN, lab: '38,916 (1989)', anchor: 'end', dx: -8, c: '#f08a7c' },
    { t: 2003.32, v: 7608, Y: YN, lab: '7,608 (2003)', anchor: 'middle', dx: 0, dy: 18, c: '#b9b5ad' },
    { t: 2026.48, v: 72366, Y: YN, lab: '72,366 (2026)', anchor: 'end', dx: -8, c: '#f0b85a' },
    { t: 2011.82, v: 75.7, Y: YF, lab: '75.7 (2011)', anchor: 'middle', dx: 0, dy: 18, c: '#b9b5ad' }
  ].map((m) => {
    const mg = mk('g', {}, chart);
    mk('circle', { cx: X(m.t), cy: m.Y(m.v), r: 3.5, fill: m.c, stroke: '#0d0d0f', 'stroke-width': 1.2 }, mg);
    say(mg, X(m.t) + m.dx, m.Y(m.v) + (m.dy || 4), m.lab, { 'text-anchor': m.anchor, 'font-size': cs * 0.9, fill: m.c });
    return Object.assign(m, { g: mg });
  });

  const cur = mk('line', { class: 'cur', y1: T1, y2: B2, stroke: '#f0b23a', 'stroke-width': 1.3, 'stroke-dasharray': '3 4' }, chart);
  const dotN = mk('circle', { class: 'dot', r: 4.5, fill: '#f0a15a', stroke: '#0d0d0f', 'stroke-width': 1.5 }, chart);
  const dotF = mk('circle', { class: 'dot', r: 4.5, fill: '#e9e6df', stroke: '#0d0d0f', 'stroke-width': 1.5 }, chart);
  const pre = mk('g', {}, chart);
  mk('rect', { x: L, y: T1, width: R - L, height: B2 - T1, fill: '#0d0d0f', opacity: 0.82 }, pre);
  say(pre, (L + R) / 2, (T1 + B2) / 2 - 4, 'The Nikkei 225 starts in May 1949,', { 'text-anchor': 'middle', 'font-size': NARROW ? 18 : 14, 'font-weight': 700, fill: '#b9b5ad' });
  say(pre, (L + R) / 2, (T1 + B2) / 2 + (NARROW ? 20 : 16), 'a month after the yen is fixed at 360 to the dollar', { 'text-anchor': 'middle', 'font-size': NARROW ? 15 : 13, fill: '#8d8a84' });

  // Bank of Japan discount rate in force at time t (1953–1998)
  const discount = (t) => {
    let r = null;
    JB_DR.forEach(([m, v]) => { if (base(m) <= Math.floor(t * 12 + 1e-6)) r = v; });
    return r;
  };

  const dateEl = document.getElementById('jbDate'), whoEl = document.getElementById('jbWho'), valsEl = document.getElementById('jbVals');
  function setTime(t, k) {
    const st = steps[k];
    dateEl.textContent = st.querySelector('.lab').textContent;
    whoEl.textContent = st.dataset.p;
    fill.setAttribute('width', Math.max(0, TX(t) - TX(1945.6)));
    evs.forEach((c, j) => {
      c.setAttribute('r', (j === k ? 7 : 3) * fs);
      c.setAttribute('fill', j === k ? '#f0b23a' : j < k ? '#b9b5ad' : '#55555c');
    });
    const before = t < NK_START;
    pre.style.display = before ? '' : 'none';
    [cur, dotN, dotF].forEach((e) => { e.style.display = before ? 'none' : ''; });
    clipR.setAttribute('width', before ? 0 : Math.min(W, X(t) + 3));
    marks.forEach((m) => { m.g.style.display = t >= m.t - 0.005 ? '' : 'none'; });
    if (before) {
      valsEl.innerHTML = t >= PEG_START ? '<span class="vf">Yen per US$ <b>360</b></span><span class="vn">fixed from April 1949</span>'
        : '<span class="vn">No share index or fixed exchange rate yet</span>';
      return;
    }
    cur.setAttribute('x1', X(t)); cur.setAttribute('x2', X(t));
    const ni = Math.min(Math.max(idxOf(t, JB_NK0), 0), JB_NK.length - 1);
    const nv = JB_NK[ni];
    dotN.setAttribute('cx', X(t)); dotN.setAttribute('cy', YN(nv));
    let fv, fnote;
    if (t < FX_START) { fv = 360; fnote = 'fixed'; }
    else {
      const fi = Math.min(idxOf(t, JB_FX0), JB_FX.length - 1);
      fv = JB_FX[fi]; fnote = monthName(JB_FX0, fi) + ' average';
    }
    dotF.setAttribute('cx', X(t)); dotF.setAttribute('cy', YF(fv));
    const nnote = ni === JB_NK.length - 1 ? 'latest close' : monthName(JB_NK0, ni) + ' close';
    let html = `<span class="vk">Nikkei <b>${fmt(nv)}</b> <span class="vn">${nnote}</span></span>`;
    html += `<span class="vf">Yen per US$ <b>${fv < 200 ? fv.toFixed(1) : fmt(fv)}</b> <span class="vn">${fnote}</span></span>`;
    if (st.dataset.rate) {
      const [lab, val] = st.dataset.rate.split('|');
      html += `<span class="vr">${lab} <b>${val}</b></span>`;
    } else {
      const r = discount(t);
      if (r != null) html += `<span class="vr">Discount rate <b>${r}%</b></span>`;
    }
    valsEl.innerHTML = html;
  }

  let curStep = -1;
  function activate(k) {
    if (k === curStep) return; curStep = k;
    steps.forEach((st, j) => st.classList.toggle('on', j === k));
    setTime(+steps[k].dataset.t, k);
  }
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) activate(steps.indexOf(e.target)); }),
    { rootMargin: NARROW ? '-60% 0px -32% 0px' : '-45% 0px -50% 0px' });
  steps.forEach((st) => obs.observe(st));
  activate(0);
})();

/* ---------------- the land-and-share feedback loop ---------------- */
(function () {
  const s = document.getElementById('loopSvg'); if (!s) return;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const W = 560, H = 560, cx = 280, cy = 280, rad = 185;
  const NODES = [
    { t: ['Land prices', 'rise'], a: -90 },
    { t: ['Companies look', 'cheap vs. their', 'land holdings'], a: -18 },
    { t: ['Share prices', 'rise'], a: 54 },
    { t: ["Banks' cross-held", 'shares gain value;', 'capital swells'], a: 126 },
    { t: ['Banks lend more', 'against land', 'and shares'], a: 198 }
  ];
  const pos = (a, r = rad) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  // curved arrows between consecutive nodes (clockwise)
  for (let i = 0; i < NODES.length; i++) {
    const a0 = NODES[i].a + 20, a1 = NODES[(i + 1) % NODES.length].a - 20;
    const [x0, y0] = pos(a0), [x1, y1] = pos(a1);
    const sweep = 1;
    const p = el('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)} A${rad} ${rad} 0 0 ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}`, fill: 'none', stroke: '#c2412d', 'stroke-width': 2.5, 'marker-end': 'url(#loopArrow)', class: 'loop-arrow', style: `--i:${i}` }, s);
  }
  // arrowhead marker
  const defs = el('defs', {}, s);
  const mk = el('marker', { id: 'loopArrow', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
  el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#c2412d' }, mk);
  // nodes
  NODES.forEach((n, i) => {
    const [x, y] = pos(n.a);
    const g = el('g', { class: 'loop-node', style: `--i:${i}` }, s);
    el('circle', { cx: x, cy: y, r: 62, fill: '#0d0d0f' }, g);
    el('circle', { cx: x, cy: y, r: 62, fill: 'none', stroke: '#c2412d', 'stroke-width': 2 }, g);
    n.t.forEach((line, k) => {
      const t = el('text', { x, y: y - (n.t.length - 1) * 7 + k * 14, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-size': 11.5, 'font-weight': 600, fill: '#fff' }, g);
      t.textContent = line;
    });
  });
  // centre label
  const cg = el('g', {}, s);
  const c1 = el('text', { x: cx, y: cy - 6, 'text-anchor': 'middle', 'font-family': 'Source Serif 4, serif', 'font-size': 18, 'font-weight': 700, fill: '#c2412d' }, cg);
  c1.textContent = 'The bubble';
  const c2 = el('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', 'font-family': 'Source Serif 4, serif', 'font-size': 18, 'font-weight': 700, fill: '#c2412d' }, cg);
  c2.textContent = 'feeds itself';
})();
