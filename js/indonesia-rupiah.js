/* Indonesia rupiah explainer: reveal-on-scroll, progress bar, TOC, copy link, plus the pinned timeline graphic
   (era track, yearly inflation bars and rupiah per US dollar, both on log scales). */

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const fmt = (v) => Math.round(v).toLocaleString('en-GB');

/* World Bank, World Development Indicators (retrieved December 2026).
   Consumer price inflation, % a year (FP.CPI.TOTL.ZG), 1960-2025. */
const INF0 = 1960;
const INF = [39.6, 13.7, 131.4, 145.9, 109.0, 306.8, 1136.3, 106.0, 128.8, 15.5, 12.4, 4.2, 6.5, 31.0, 40.5, 19.2, 19.8, 11.1, 8.1, 16.2,
  18.0, 12.3, 9.4, 11.8, 10.5, 4.7, 5.8, 9.3, 8.0, 6.4, 7.8, 9.4, 7.5, 9.7, 8.5, 9.4, 8.0, 6.2, 58.5, 20.5,
  3.7, 11.5, 11.9, 6.8, 6.1, 10.5, 13.1, 6.4, 10.2, 4.4, 5.1, 5.4, 4.3, 6.4, 6.4, 6.4, 3.5, 3.8, 3.2, 3.0,
  1.9, 1.6, 4.2, 3.7, 2.2, 1.9];
/* Official exchange rate, rupiah per US$, yearly average (PA.NUS.FCRF), 1967-2025. */
const FX0 = 1967;
const FX = [149.6, 296.3, 326, 362.8, 391.9, 415, 415, 415, 415, 415, 415, 442, 623.1, 627, 631.8, 661.4, 909.3, 1025.9, 1110.6, 1282.6,
  1643.8, 1685.7, 1770.1, 1842.8, 1950.3, 2029.9, 2087.1, 2160.8, 2248.6, 2342.3, 2909.4, 10013.6, 7855.1, 8421.8, 10260.9, 9311.2,
  8577.1, 8938.9, 9704.7, 9159.3, 9141, 9699, 10389.9, 9090.4, 8770.4, 9386.6, 10461.2, 11865.2, 13389.4, 13308.3, 13380.8, 14236.9,
  14147.7, 14582.2, 14308.1, 14849.9, 15236.9, 15855.4, 16477.9];
/* Market rates reported in the press (see the sources): the crisis low and the latest level. */
const LOW98 = { t: 1998.46, v: 16800 }, NOW = { t: 2026.92, v: 18400 };

const ERAS = [
  { a: 1945.63, z: 1949.98, n: 'Revolution', c: '#4a3a2a' },
  { a: 1949.98, z: 1967.2, n: 'Sukarno', c: '#5a2f2a' },
  { a: 1967.2, z: 1998.39, n: 'Suharto', c: '#3a3550' },
  { a: 1998.39, z: 2024.8, n: 'Reformasi', c: '#264438' },
  { a: 2024.8, z: 2026.95, n: 'Prabowo', c: '#5a4a1c' }
];

(function () {
  const track = document.getElementById('irTrack'), chart = document.getElementById('irChart');
  if (!track || !chart) return;
  const NARROW = matchMedia('(max-width: 900px)').matches;
  const steps = [...document.querySelectorAll('#irSteps .step')];
  const fs = NARROW ? 1.5 : 1;

  /* ----- era track ----- */
  const TW = 600, TH = NARROW ? 58 : 50, TL = 10, TR = TW - 10, TY = 24;
  track.setAttribute('viewBox', `0 0 ${TW} ${TH}`);
  const TX = (t) => TL + (t - 1944) / (2028 - 1944) * (TR - TL);
  ERAS.forEach((e) => {
    mk('rect', { x: TX(e.a), y: TY - 8, width: TX(e.z) - TX(e.a), height: 16, fill: e.c, opacity: 0.55 }, track);
    if (TX(e.z) - TX(e.a) > 60 * fs) say(track, (TX(e.a) + TX(e.z)) / 2, TY - 12, e.n, { 'text-anchor': 'middle', 'font-size': 9.5 * fs, 'font-weight': 700, fill: '#8d8a84', 'letter-spacing': '.06em' });
  });
  mk('line', { x1: TX(1945.63), x2: TX(2026.95), y1: TY, y2: TY, stroke: '#2e2e34', 'stroke-width': 3, 'stroke-linecap': 'round' }, track);
  const fill = mk('rect', { class: 'fill', x: TX(1945.63), y: TY - 1.5, height: 3, width: 0, fill: '#c2412d', rx: 1.5 }, track);
  [1950, 1970, 1990, 2010].forEach((y) => {
    mk('line', { x1: TX(y), x2: TX(y), y1: TY + 9, y2: TY + 13, stroke: '#4a4a50' }, track);
    say(track, TX(y), TH - 3, String(y), { 'text-anchor': 'middle', 'font-size': 10 * fs, fill: '#8d8a84' });
  });
  const evs = steps.map((st) => mk('circle', { class: 'ev', cx: TX(+st.dataset.t), cy: TY, r: 3 * fs, fill: '#55555c' }, track));

  /* ----- chart: inflation bars (top) and rupiah per dollar (bottom) ----- */
  const W = 600, H = NARROW ? 380 : 430, L = NARROW ? 74 : 54, R = W - 12;
  const T1 = 22, B1 = NARROW ? 158 : 172, T2 = B1 + (NARROW ? 40 : 36), B2 = H - (NARROW ? 30 : 24);
  chart.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const t0 = 1959.5, t1 = 2027.5;
  const X = (t) => L + (t - t0) / (t1 - t0) * (R - L);
  const lg = Math.log10;
  const YI = (v) => B1 - (lg(v) - lg(1)) / (lg(2000) - lg(1)) * (B1 - T1);
  const YF = (v) => B2 - (lg(v) - lg(100)) / (lg(30000) - lg(100)) * (B2 - T2);
  const cs = NARROW ? 16 : 11;

  say(chart, L, T1 - 8, 'Inflation, % a year', { 'font-size': cs, 'font-weight': 700, fill: '#e07b39' });
  [[1, '1%'], [10, '10%'], [100, '100%'], [1000, '1,000%']].forEach(([v, lab]) => {
    mk('line', { x1: L, x2: R, y1: YI(v), y2: YI(v), stroke: '#24242a' }, chart);
    say(chart, L - 6, YI(v) + 4, lab, { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
  });
  say(chart, L, T2 - 8, 'Rupiah per US dollar', { 'font-size': cs, 'font-weight': 700, fill: '#e9e6df' });
  [[100, '100'], [1000, '1,000'], [10000, '10,000']].forEach(([v, lab]) => {
    mk('line', { x1: L, x2: R, y1: YF(v), y2: YF(v), stroke: '#24242a' }, chart);
    say(chart, L - 6, YF(v) + 4, lab, { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
  });
  (NARROW ? [1960, 1980, 2000, 2020] : [1960, 1970, 1980, 1990, 2000, 2010, 2020]).forEach((y) =>
    say(chart, X(y + 0.5), H - 6, String(y), { 'text-anchor': 'middle', 'font-size': cs, fill: '#8d8a84' }));
  // before 1967 there is no single exchange rate to draw
  say(chart, (X(1960) + X(1967)) / 2, (T2 + B2) / 2, NARROW ? 'No single' : 'No single rate:', { 'text-anchor': 'middle', 'font-size': cs * 0.95, fill: '#5c5a56' });
  say(chart, (X(1960) + X(1967)) / 2, (T2 + B2) / 2 + cs + 2, NARROW ? 'rate' : 'official rates', { 'text-anchor': 'middle', 'font-size': cs * 0.95, fill: '#5c5a56' });
  if (!NARROW) say(chart, (X(1960) + X(1967)) / 2, (T2 + B2) / 2 + 2 * (cs + 2), 'and black market', { 'text-anchor': 'middle', 'font-size': cs * 0.95, fill: '#5c5a56' });

  const bw = (X(1) - X(0)) * 0.72;
  const bars = INF.map((v, i) => {
    const x = X(INF0 + i + 0.5) - bw / 2;
    return mk('rect', { class: 'bar', x, y: YI(Math.max(v, 1)), width: bw, height: B1 - YI(Math.max(v, 1)), fill: '#2a2a30' }, chart);
  });
  // labels for the two peaks
  say(chart, X(1966.5) + 6, YI(1136.3) + 4, '1,136% (1966)', { 'font-size': cs * 0.9, fill: '#b9b5ad' });
  say(chart, X(1998.5) + 6, YI(58.5) + 4, '58.5% (1998)', { 'font-size': cs * 0.9, fill: '#b9b5ad' });

  const fxPts = FX.map((v, i) => [FX0 + i + 0.5, v]);
  const fxPath = 'M' + fxPts.map(([t, v]) => X(t).toFixed(1) + ' ' + YF(v).toFixed(1)).join('L');
  mk('path', { d: fxPath, fill: 'none', stroke: '#e9e6df', 'stroke-width': 2, opacity: 0.12 }, chart);
  const defs = mk('defs', {}, chart), clip = mk('clipPath', { id: 'irClip' }, defs);
  const clipR = mk('rect', { class: 'clipr', x: 0, y: 0, width: 0, height: H }, clip);
  const g = mk('g', { 'clip-path': 'url(#irClip)' }, chart);
  mk('path', { d: fxPath, fill: 'none', stroke: '#e9e6df', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
  const last = fxPts[fxPts.length - 1];
  mk('line', { x1: X(last[0]), y1: YF(last[1]), x2: X(NOW.t), y2: YF(NOW.v), stroke: '#e9e6df', 'stroke-width': 2, 'stroke-dasharray': '3 3' }, g);
  const lowG = mk('g', {}, g);
  mk('circle', { cx: X(LOW98.t), cy: YF(LOW98.v), r: 4.5, fill: '#c2412d', stroke: '#0d0d0f', 'stroke-width': 1.5 }, lowG);
  say(lowG, X(LOW98.t) - 8, YF(LOW98.v) - 8, 'June 1998 low ≈16,800', { 'text-anchor': 'end', 'font-size': cs * 0.9, fill: '#f08a7c' });
  const nowG = mk('g', {}, g);
  mk('circle', { cx: X(NOW.t), cy: YF(NOW.v), r: 4.5, fill: '#f0b23a', stroke: '#0d0d0f', 'stroke-width': 1.5 }, nowG);
  say(nowG, X(NOW.t) - 8, YF(NOW.v) - 9, '≈18,400', { 'text-anchor': 'end', 'font-size': cs * 0.9, fill: '#f0b85a' });

  const cur = mk('line', { class: 'cur', y1: T1, y2: B2, stroke: '#f0b23a', 'stroke-width': 1.3, 'stroke-dasharray': '3 4' }, chart);
  const pre = mk('g', {}, chart);
  mk('rect', { x: L, y: T1, width: R - L, height: B2 - T1, fill: '#0d0d0f', opacity: 0.82 }, pre);
  say(pre, (L + R) / 2, (T1 + B2) / 2 - 4, 'The chart starts in 1960,', { 'text-anchor': 'middle', 'font-size': NARROW ? 18 : 14, 'font-weight': 700, fill: '#b9b5ad' });
  say(pre, (L + R) / 2, (T1 + B2) / 2 + (NARROW ? 20 : 16), 'the first year with a consistent price series', { 'text-anchor': 'middle', 'font-size': NARROW ? 16 : 13, fill: '#8d8a84' });

  const dateEl = document.getElementById('irDate'), whoEl = document.getElementById('irWho'), valsEl = document.getElementById('irVals');
  function setTime(t, k) {
    const st = steps[k];
    dateEl.textContent = st.querySelector('.lab').textContent;
    whoEl.textContent = st.dataset.p;
    fill.setAttribute('width', Math.max(0, TX(t) - TX(1945.63)));
    evs.forEach((c, j) => {
      c.setAttribute('r', (j === k ? 7 : 3) * fs);
      c.setAttribute('fill', j === k ? '#f0b23a' : j < k ? '#b9b5ad' : '#55555c');
    });
    const before = t < 1960;
    pre.style.display = before ? '' : 'none';
    cur.style.display = before ? 'none' : '';
    const yr = Math.floor(t);
    bars.forEach((b, i) => {
      const y = INF0 + i;
      b.setAttribute('fill', before || y > yr ? '#2a2a30' : y === yr ? '#f0a15a' : '#b0592a');
    });
    clipR.setAttribute('width', before ? 0 : Math.min(W, X(t) + 3));
    lowG.style.display = t >= LOW98.t ? '' : 'none';
    nowG.style.display = t >= NOW.t ? '' : 'none';
    if (before) { valsEl.innerHTML = '<span class="vn">No consistent inflation or exchange-rate series yet</span>'; return; }
    cur.setAttribute('x1', X(t)); cur.setAttribute('x2', X(t));
    const iy = Math.min(yr, INF0 + INF.length - 1);
    let html = `<span class="vi">Inflation ${iy} <b>${INF[iy - INF0].toLocaleString('en-GB')}%</b></span>`;
    if (st.dataset.fx) html += `<span class="vf">Rupiah per US$ <b>${st.dataset.fx.split(' · ')[0]}</b></span><span class="vn">${st.dataset.fx.split(' · ')[1] || ''}</span>`;
    else if (yr >= FX0) {
      const fy = Math.min(yr, FX0 + FX.length - 1);
      html += `<span class="vf">Rupiah per US$ <b>${fmt(FX[fy - FX0])}</b></span><span class="vn">${fy} average</span>`;
    } else html += '<span class="vn">No single exchange rate before 1967</span>';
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
