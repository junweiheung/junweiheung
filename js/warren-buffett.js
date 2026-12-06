/* Warren Buffett explainer: reveal-on-scroll, progress bar, TOC, copy link, plus the graphics:
   the pinned timeline (life track + what $1 became in Berkshire vs the S&P 500) and the decade bars. */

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

/* Berkshire's performance table, 1965-2025: annual % change in per-share market value, and in the S&P 500
   with dividends. From Greg Abel's letter to shareholders, 28 February 2026. 1965 and 1966 are years to
   30 September; 1967 is 15 months to 31 December. */
const BRK = [49.5, -3.4, 13.3, 77.8, 19.4, -4.6, 80.5, 8.1, -2.5, -48.7, 2.5, 129.3, 46.8, 14.5, 102.5, 32.8, 31.8, 38.4, 69.0, -2.7,
  93.7, 14.2, 4.6, 59.3, 84.6, -23.1, 35.6, 29.8, 38.9, 25.0, 57.4, 6.2, 34.9, 52.2, -19.9, 26.6, 6.5, -3.8, 15.8, 4.3,
  0.8, 24.1, 28.7, -31.8, 2.7, 21.4, -4.7, 16.8, 32.7, 27.0, -12.5, 23.4, 21.9, 2.8, 11.0, 2.4, 29.6, 4.0, 15.8, 25.5, 10.9];
const SPX = [10.0, -11.7, 30.9, 11.0, -8.4, 3.9, 14.6, 18.9, -14.8, -26.4, 37.2, 23.6, -7.4, 6.4, 18.2, 32.3, -5.0, 21.4, 22.4, 6.1,
  31.6, 18.6, 5.1, 16.6, 31.7, -3.1, 30.5, 7.6, 10.1, 1.3, 37.6, 23.0, 33.4, 28.6, 21.0, -9.1, -11.9, -22.1, 28.7, 10.9,
  4.9, 15.8, 5.5, -37.0, 26.5, 15.1, 2.1, 16.0, 32.4, 13.7, 1.4, 12.0, 21.8, -4.4, 31.5, 18.4, 28.7, -18.1, 26.3, 25.0, 17.9];
const Y0 = 1965;

/* ---------------- The timeline ---------------- */
(function () {
  const track = document.getElementById('bfTrack'), chart = document.getElementById('bfChart');
  if (!track || !chart) return;
  const NARROW = matchMedia('(max-width: 900px)').matches;
  const steps = [...document.querySelectorAll('#bfSteps .step')];
  const BIRTH = 1930.66, CONTROL = 1965.37;

  // $1 at the end of fiscal 1964, compounded through each period's end
  const pts = [{ t: 1964.75, b: 1, s: 1, d: 'Sept 1964' }];
  let b = 1, s = 1;
  BRK.forEach((r, i) => {
    b *= 1 + r / 100; s *= 1 + SPX[i] / 100;
    const y = Y0 + i;
    pts.push(i < 2 ? { t: y + 0.75, b, s, d: 'Sept ' + y } : { t: y + 1, b, s, d: 'end of ' + y });
  });

  /* ----- life track ----- */
  const TW = 600, TH = NARROW ? 54 : 46, TL = 10, TR = TW - 10, TY = 20;
  track.setAttribute('viewBox', `0 0 ${TW} ${TH}`);
  const TX = (t) => TL + (t - 1928) / (2028 - 1928) * (TR - TL);
  const fs = NARROW ? 1.5 : 1;
  mk('line', { x1: TX(BIRTH), x2: TX(2026.92), y1: TY, y2: TY, stroke: '#2e2e34', 'stroke-width': 3, 'stroke-linecap': 'round' }, track);
  const fill = mk('rect', { class: 'fill', x: TX(BIRTH), y: TY - 1.5, height: 3, width: 0, fill: '#8a6a2c', rx: 1.5 }, track);
  [1930, 1950, 1970, 1990, 2010].forEach((y) => {
    mk('line', { x1: TX(y), x2: TX(y), y1: TY + 6, y2: TY + 10, stroke: '#4a4a50' }, track);
    say(track, TX(y), TH - 3, String(y), { 'text-anchor': 'middle', 'font-size': 10 * fs, fill: '#8d8a84' });
  });
  // Berkshire era shaded faintly
  mk('rect', { x: TX(CONTROL), y: TY - 9, width: TX(2026.92) - TX(CONTROL), height: 18, fill: '#e8a33b', opacity: 0.06 }, track);
  const evs = steps.map((st) => mk('circle', { class: 'ev', cx: TX(+st.dataset.t), cy: TY, r: 3 * fs, fill: '#55555c' }, track));

  /* ----- money chart ----- */
  const W = 600, H = NARROW ? 300 : 400, L = NARROW ? 78 : 52, R = W - 14, T = 14, B = H - (NARROW ? 34 : 26);
  chart.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const t0 = 1964.5, t1 = 2027;
  const X = (t) => L + (t - t0) / (t1 - t0) * (R - L);
  const lg = Math.log10, LO = 0.5, HI = 200000;
  const Y = (v) => B - (lg(v) - lg(LO)) / (lg(HI) - lg(LO)) * (B - T);
  const cs = NARROW ? 17 : 11;
  [[1, '$1'], [10, '$10'], [100, '$100'], [1000, '$1k'], [10000, '$10k'], [100000, '$100k']].forEach(([v, lab]) => {
    mk('line', { x1: L, x2: R, y1: Y(v), y2: Y(v), stroke: '#24242a' }, chart);
    say(chart, L - 6, Y(v) + 4, lab, { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
  });
  (NARROW ? [1965, 1985, 2005, 2025] : [1965, 1975, 1985, 1995, 2005, 2015, 2025]).forEach((y) =>
    say(chart, X(y), H - 6, String(y), { 'text-anchor': 'middle', 'font-size': cs, fill: '#8d8a84' }));
  const path = (key) => 'M' + pts.map((p) => X(p.t).toFixed(1) + ' ' + Y(p[key]).toFixed(1)).join('L');
  // faint full paths, so the reader sees where the story goes
  mk('path', { d: path('b'), fill: 'none', stroke: '#e8a33b', 'stroke-width': 2, opacity: 0.13 }, chart);
  mk('path', { d: path('s'), fill: 'none', stroke: '#8d8a84', 'stroke-width': 2, opacity: 0.13 }, chart);
  const defs = mk('defs', {}, chart), clip = mk('clipPath', { id: 'bfClip' }, defs);
  const clipR = mk('rect', { class: 'clipr', x: 0, y: 0, width: 0, height: H }, clip);
  const g = mk('g', { 'clip-path': 'url(#bfClip)' }, chart);
  mk('path', { d: path('s'), fill: 'none', stroke: '#a9a59d', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: path('b'), fill: 'none', stroke: '#e8a33b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  const cur = mk('line', { y1: T, y2: B, stroke: '#f0b23a', 'stroke-width': 1.3, 'stroke-dasharray': '3 4' }, chart);
  const dotS = mk('circle', { class: 'dot', r: 4.5, fill: '#a9a59d', stroke: '#0d0d0f', 'stroke-width': 2 }, chart);
  const dotB = mk('circle', { class: 'dot', r: 6, fill: '#e8a33b', stroke: '#0d0d0f', 'stroke-width': 2 }, chart);
  const pre = mk('g', {}, chart);
  say(pre, (L + R) / 2, (T + B) / 2 - 6, 'Berkshire’s record starts in 1965,', { 'text-anchor': 'middle', 'font-size': NARROW ? 18 : 14, 'font-weight': 700, fill: '#8d8a84' });
  say(pre, (L + R) / 2, (T + B) / 2 + (NARROW ? 18 : 14), 'when Buffett takes control', { 'text-anchor': 'middle', 'font-size': NARROW ? 18 : 14, 'font-weight': 700, fill: '#8d8a84' });

  const yOn = (t, key) => {
    if (t <= pts[0].t) return Y(1);
    for (let k = 0; k < pts.length - 1; k++) {
      const p = pts[k], q = pts[k + 1];
      if (t >= p.t && t <= q.t) return Y(p[key]) + (Y(q[key]) - Y(p[key])) * (t - p.t) / (q.t - p.t);
    }
    return Y(pts[pts.length - 1][key]);
  };
  const money = (v) => v < 10 ? '$' + v.toFixed(2) : '$' + Math.round(v).toLocaleString('en-GB');

  const dateEl = document.getElementById('bfDate'), ageEl = document.getElementById('bfAge'), valsEl = document.getElementById('bfVals');
  function setTime(t, label, k) {
    dateEl.textContent = label;
    ageEl.textContent = t < BIRTH + 0.2 ? 'Born' : 'Aged ' + Math.floor(t - BIRTH + 0.01);
    fill.setAttribute('width', Math.max(0, TX(t) - TX(BIRTH)));
    evs.forEach((c, j) => {
      c.setAttribute('r', (j === k ? 7 : 3) * fs);
      c.setAttribute('fill', j === k ? '#f0b23a' : j < k ? '#b9b5ad' : '#55555c');
    });
    const before = t < CONTROL;
    pre.style.display = before ? '' : 'none';
    [cur, dotB, dotS].forEach((e) => (e.style.display = before ? 'none' : ''));
    clipR.setAttribute('width', before ? 0 : Math.min(W, X(t) + 2));
    if (before) { valsEl.innerHTML = '<span class="vn">Buffett does not yet run Berkshire</span>'; return; }
    const tx = Math.min(t, pts[pts.length - 1].t);
    cur.setAttribute('x1', X(t)); cur.setAttribute('x2', X(t));
    dotB.setAttribute('cx', X(tx)); dotB.setAttribute('cy', yOn(tx, 'b'));
    dotS.setAttribute('cx', X(tx)); dotS.setAttribute('cy', yOn(tx, 's'));
    let p = pts[0]; pts.forEach((q) => { if (q.t <= t + 0.001) p = q; });
    valsEl.innerHTML = p === pts[0]
      ? '<span class="vb">$1 in Berkshire <b>$1.00</b></span><span class="vn">at the end of fiscal 1964</span>'
      : `<span class="vb">$1 in Berkshire <b>${money(p.b)}</b></span><span class="vs">in the S&amp;P 500 <b>${money(p.s)}</b></span><span class="vn">${p.d}</span>`;
  }

  /* ----- tally of the "why it worked" lessons met so far ----- */
  const LESSONS = [['business', 'A share is a business'], ['circle', 'Circle of competence'], ['moat', 'Durable advantages'],
    ['long', 'The long view'], ['calm', 'Temperament'], ['safety', 'Margin of safety'], ['capital', 'Capital allocation'],
    ['ruin', 'Avoiding ruin'], ['reading', 'Always learning'], ['float', 'Float and permanent capital'], ['trust', 'Reputation']];
  const lzBox = document.getElementById('bfLessons');
  const stepL = steps.map((st) => [...st.querySelectorAll('.bf-lesson')].flatMap((p) => p.dataset.l.split(' ')));
  let lzCount, lzNow, chips = {};
  if (lzBox) {
    lzCount = document.createElement('span'); lzCount.className = 'lz-count'; lzBox.appendChild(lzCount);
    LESSONS.forEach(([id, name]) => {
      const c = document.createElement('span'); c.className = 'lz'; c.textContent = name; c.title = name;
      lzBox.appendChild(c); chips[id] = c;
    });
    lzNow = document.createElement('span'); lzNow.className = 'lz-now'; lzBox.appendChild(lzNow);
  }
  function setLessons(k) {
    if (!lzBox) return;
    const seen = new Set(stepL.slice(0, k + 1).flat()), now = new Set(stepL[k]);
    LESSONS.forEach(([id]) => {
      chips[id].classList.toggle('seen', seen.has(id));
      chips[id].classList.toggle('now', now.has(id));
    });
    lzCount.textContent = `Why it worked · ${seen.size} of ${LESSONS.length}`;
    lzNow.textContent = LESSONS.filter(([id]) => now.has(id)).map(([, n]) => n).join(' · ');
  }

  let curStep = -1;
  function activate(k) {
    if (k === curStep) return; curStep = k;
    steps.forEach((st, j) => st.classList.toggle('on', j === k));
    const st = steps[k];
    setTime(+st.dataset.t, st.querySelector('.lab').textContent.split(' · ')[0], k);
    setLessons(k);
    if (window.bfSetOwn) window.bfSetOwn(k);
  }
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) activate(steps.indexOf(e.target)); }),
    { rootMargin: NARROW ? '-60% 0px -32% 0px' : '-45% 0px -50% 0px' });
  steps.forEach((st) => obs.observe(st));
  activate(0);
})();

/* ---------------- Holdings panel in the pinned graphic: what Berkshire owned at the latest year-end ----------------
   Updates with the active card; cards from 1978 carry data-r, later cards without one keep the last year shown.
   Data in js/warren-buffett-data.js (BF_OWN), taken from each year's letter to shareholders. */
(function () {
  const box = document.getElementById('bfOwn');
  if (!box || typeof BF_OWN === 'undefined') return;
  const steps = [...document.querySelectorAll('#bfSteps .step')];
  const letterUrl = (y) => 'https://www.berkshirehathaway.com/letters/' +
    (y < 1998 ? y + '.html' : y < 2000 ? y + 'htm.html' : y < 2003 ? y + 'pdf.pdf' : y + 'ltr.pdf');
  const fmt = (m) => {
    const a = Math.abs(m), sign = m < 0 ? '−' : '';
    if (a >= 1000) return sign + '$' + (a / 1000).toFixed(a >= 10000 ? 0 : 1) + 'bn';
    return sign + '$' + (a >= 100 ? Math.round(a) : a.toFixed(1).replace(/\.0$/, '')) + 'm';
  };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const col = (title, sub, rows, key) => {
    if (!rows || !rows.length) return '';
    const max = Math.max(...rows.map((r) => Math.abs(r[key])));
    return `<div class="bo-col"><div class="bo-h">${title} <small>${sub}</small></div>` + rows.slice(0, 4).map((r) =>
      `<div class="bo-r${r[key] < 0 ? ' neg' : ''}"><span class="n">${esc(r.name)}</span><span class="b"><i style="width:${Math.max(2, Math.abs(r[key]) / max * 100).toFixed(1)}%"></i></span><span class="v">${fmt(r[key])}</span></div>`).join('') + '</div>';
  };
  // the report year in force at each step: its own data-r, else the last one before it
  let last = 0;
  const yearAt = steps.map((st) => (last = st.dataset.r ? +st.dataset.r : last));
  let shown = -1;
  function render(k) {
    const y = yearAt[k] || 0;
    if (y === shown) return; shown = y;
    const d = BF_OWN[y];
    box.hidden = !d;
    if (!d) { box.innerHTML = ''; return; }
    const lead = d.stocks && d.stocks.length ? d.stocks : d.businesses;
    const short = lead.slice(0, 3).map((r) => `${esc(r.name)} <b>${fmt(r.market != null ? r.market : r.earnings)}</b>`).join(' · ');
    box.innerHTML = `<div class="bo-top"><span class="bo-yr">What Berkshire owned · end of ${y}</span>` +
      `<a class="bo-src" href="${letterUrl(y)}" target="_blank" rel="noopener">${y} letter</a></div>` +
      `<div class="bo-short">End ${y}, ${d.stocks && d.stocks.length ? 'top stocks' : 'top earners'}: ${short}</div>` +
      `<div class="bo-cols">` + col('Biggest stock holdings', 'market value', d.stocks, 'market') +
      col('Biggest earners it owns', esc(d.basis || 'earnings'), d.businesses, 'earnings') + `</div>`;
    box.classList.remove('bo-in'); void box.offsetWidth; box.classList.add('bo-in');
  }
  window.bfSetOwn = render;
  const on = steps.findIndex((st) => st.classList.contains('on'));
  render(on < 0 ? 0 : on);
})();

/* ---------------- Card tooltips: hover or focus shows them; a tap toggles; Escape or a tap elsewhere closes ---------------- */
document.querySelectorAll('.bf-tip').forEach((tip) => {
  const btn = tip.querySelector('.bf-tipbtn');
  const set = (on) => { tip.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); };
  btn.addEventListener('click', (e) => { e.stopPropagation(); set(!tip.classList.contains('open')); });
  tip.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.blur(); } });
  document.addEventListener('click', (e) => { if (!tip.contains(e.target)) set(false); });
});

/* ---------------- Decade bars ---------------- */
(function () {
  const s = document.getElementById('decSvg'); if (!s) return;
  const NARROW = matchMedia('(max-width: 560px)').matches;
  const fs = NARROW ? 1.6 : 1;
  if (NARROW) s.setAttribute('viewBox', '0 0 680 360');
  const DEC = [[1965, 1969, '1965–69'], [1970, 1979, '1970s'], [1980, 1989, '1980s'], [1990, 1999, '1990s'], [2000, 2009, '2000s'], [2010, 2019, '2010s'], [2020, 2025, '2020–25']];
  const cagr = (arr, a, z) => { let p = 1; for (let y = a; y <= z; y++) p *= 1 + arr[y - Y0] / 100; return (Math.pow(p, 1 / (z - a + 1)) - 1) * 100; };
  const rows = DEC.map(([a, z, lab]) => ({ lab, b: cagr(BRK, a, z), s: cagr(SPX, a, z) }));
  const L = NARROW ? 70 : 50, R = 670, T = 30, B = NARROW ? 300 : 254, LO = -5, HI = 45;
  const Y = (v) => T + (HI - v) / (HI - LO) * (B - T);
  [0, 10, 20, 30, 40].forEach((v) => {
    mk('line', { x1: L, x2: R, y1: Y(v), y2: Y(v), stroke: v ? '#e4dfd3' : '#b9b2a3', 'stroke-width': v ? 1 : 1.5 }, s);
    say(s, L - 8, Y(v) + 4, v + '%', { 'text-anchor': 'end', 'font-size': 11 * fs, fill: '#8a8578' });
  });
  const step = (R - L) / rows.length, bw = step * 0.32;
  rows.forEach((r, i) => {
    const x = L + i * step + step * 0.16;
    [['b', '#c9861a'], ['s', '#9a958b']].forEach(([k, col], j) => {
      const v = r[k], y1 = Y(Math.max(v, 0)), y2 = Y(Math.min(v, 0));
      const bx = x + j * bw;
      mk('rect', { class: 'bar', x: bx, y: y1, width: bw - 2, height: Math.max(1, y2 - y1), fill: col }, s);
      if (!NARROW || k === 'b') say(s, bx + (bw - 2) / 2, v >= 0 ? y1 - 5 : y2 + 12 * fs, v.toFixed(1), { 'text-anchor': 'middle', 'font-size': 10.5 * fs, 'font-weight': 700, fill: k === 'b' ? '#8a5a0c' : '#6f6b62' });
    });
    say(s, x + bw, B + 18 * fs, r.lab, { 'text-anchor': 'middle', 'font-size': 11 * fs, fill: '#5d594f', 'font-weight': 600 });
  });
  const lg = mk('g', {}, s);
  [['Berkshire', '#c9861a'], ['S&P 500', '#9a958b']].forEach(([n, c], j) => {
    mk('rect', { x: L + j * 120 * fs, y: 6, width: 12, height: 12, fill: c }, lg);
    say(lg, L + 18 + j * 120 * fs, 16, n, { 'font-size': 12 * fs, fill: '#1f1f22', 'font-weight': 600 });
  });
})();

/* ---------------- Holding period vs what each $1 became: bubble chart ----------------
   Laid out like the degree-pay map: drawn at the stage's real pixel width (text stays full size on
   phones), dotted grid, dashed dividing lines with value labels, axis titles, faint corner captions,
   labels beside bubbles with collision checks, a pill legend that highlights a sector, and a tooltip
   beside the bubble (hover, focus or tap).
   x = years held (log, 0.2..70), y = what each $1 became (log, 0.2..500), area = original cost.
   Data in js/warren-buffett-bubbles.js (BF_BUBBLES). */
(function () {
  const svg = document.getElementById('holdSvg'); if (!svg || typeof BF_BUBBLES === 'undefined') return;
  const stage = document.getElementById('holdStage'), tip = document.getElementById('holdTip'), legend = document.getElementById('holdLegend');
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SECTOR = {
    consumer:   { c: '#c9861a', label: 'Consumer brands' },
    finance:    { c: '#3f7d8c', label: 'Finance & insurance' },
    tech:       { c: '#6a5aa8', label: 'Technology' },
    industrial: { c: '#7a8b3d', label: 'Energy & industry' },
    media:      { c: '#b5642e', label: 'Media' },
    index:      { c: '#9a958b', label: 'Benchmark' }
  };
  const col = (d) => (SECTOR[d.sector] || SECTOR.index).c;
  const fmtMult = (m) => m >= 1000 ? Math.round(m / 1000) + ',000×' : m >= 10 ? Math.round(m) + '×' : m >= 1 ? m.toFixed(1).replace(/\.0$/, '') + '×' : m <= 0.01 ? '→ $0' : '$' + m.toFixed(2);
  const fmtCost = (c) => c >= 1000 ? '$' + (c / 1000).toFixed(c >= 10000 ? 0 : 1) + 'bn' : '$' + c + 'm';
  const heldLab = (h) => h < 1 ? Math.round(h * 12) + ' months' : '~' + h + ' yrs';
  // the deals the text and caption talk about are labelled first; the rest by size while room lasts
  const KEY_ORDER = ['Berkshire itself', 'S&P 500, same 60 yrs', "See's Candies", 'Coca-Cola', 'Apple', 'Dexter Shoe', 'Precision Castparts', 'Kraft Heinz'];
  const LABEL_SHORT = { 'S&P 500, same 60 yrs': 'S&P 500', 'Berkshire itself': 'Berkshire itself ↑' };
  let hi = null, W, H, M, narrow, nodes = [];

  function showTip(n) {
    const d = n.d;
    tip.innerHTML = `<span class="u">${SECTOR[d.sector].label}</span><b>${esc(d.name)}</b><br>` +
      `Bought ${d.buy}, held ${heldLab(d.held)}<br>Cost ${fmtCost(d.cost)} · each $1 became <b>${fmtMult(d.mult)}</b>` +
      `<span class="nt">${esc(d.note)}</span>`;
    tip.hidden = false;
    const sc = stage.clientWidth / W, tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = n.x * sc + n.r * sc + 10, top = n.y * sc - th / 2;
    if (left + tw > stage.clientWidth) left = n.x * sc - n.r * sc - 10 - tw;
    if (left < 0) left = Math.max(0, n.x * sc - tw / 2), top = n.y * sc + n.r * sc + 8;
    tip.style.left = left + 'px'; tip.style.top = Math.max(0, Math.min(top, H * sc - th)) + 'px';
  }
  const hideTip = () => { tip.hidden = true; };

  function legendDraw() {
    legend.innerHTML = '';
    Object.entries(SECTOR).forEach(([k, s]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-pressed', hi === k ? 'true' : 'false');
      b.innerHTML = `<i style="background:${s.c}"></i>${esc(s.label)}`;
      b.addEventListener('click', () => { hi = hi === k ? null : k; draw(); });
      legend.appendChild(b);
    });
    const s = document.createElement('span');
    s.innerHTML = '<button type="button" class="fb" tabindex="-1" aria-hidden="true"><i></i>Off the chart</button>';
    legend.appendChild(s.firstChild);
  }

  function draw() {
    hideTip();
    W = stage.clientWidth || 680; narrow = W < 560;
    H = narrow ? Math.round(W * 1.3) : Math.round(Math.min(W * 0.78, 660));
    M = narrow ? { l: 46, r: 10, t: 12, b: 34 } : { l: 74, r: 16, t: 14, b: 40 };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.innerHTML = '';
    const fs = narrow ? 10 : 11, L = M.l, R = W - M.r, T = M.t, B = H - M.b;
    const lg = Math.log10, xLO = 0.2, xHI = 70, yLO = 0.2, yHI = 500;
    const X = (v) => L + (lg(Math.max(v, xLO)) - lg(xLO)) / (lg(xHI) - lg(xLO)) * (R - L);
    const Y = (v) => B - (lg(Math.max(v, yLO)) - lg(yLO)) / (lg(yHI) - lg(yLO)) * (B - T);
    const gAxis = mk('g', {}, svg), gLines = mk('g', {}, svg), gBub = mk('g', {}, svg), gLab = mk('g', {}, svg);

    // dotted grid and tick labels
    [[0.25, '$0.25'], [0.5, '$0.50'], [2, '$2'], [10, '$10'], [100, '$100']].forEach(([v, lab]) => {
      mk('line', { x1: L, x2: R, y1: Y(v), y2: Y(v), stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, L - 6, Y(v) + 3.5, lab, { 'text-anchor': 'end', 'font-size': fs, fill: '#8a8578' });
    });
    (narrow ? [[1, '1yr'], [2, '2yrs'], [20, '20yrs'], [60, '60yrs']] : [[0.5, '6 mths'], [1, '1yr'], [2, '2yrs'], [5, '5yrs'], [20, '20yrs'], [40, '40yrs'], [60, '60yrs']]).forEach(([v, lab]) => {
      mk('line', { x1: X(v), x2: X(v), y1: T, y2: B, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, X(v), B + 15, lab, { 'text-anchor': 'middle', 'font-size': fs, fill: '#8a8578' });
    });
    say(gAxis, (L + R) / 2, H - 4, 'Years held (log scale) →', { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600 });
    if (!narrow) {
      const yl = say(gAxis, 12, (T + B) / 2, 'What each $1 became (log scale) →', { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600 });
      yl.setAttribute('transform', `rotate(-90 12 ${(T + B) / 2})`);
    }
    const q = narrow
      ? [['Quick wins', L + 6, T + 12, 'start'], ['Quick mistakes', L + 6, B - 6, 'start']]
      : [['Forever winners', X(8) + 8, T + 14, 'start'], ['Quick wins', L + 8, T + 14, 'start'], ['Held and regretted', R - 6, B - 8, 'end'], ['Quick mistakes', L + 8, B - 8, 'start']];
    const qds = q.map(([t, x, y, a]) => say(gAxis, x, y, t, { class: 'qd', 'text-anchor': a, 'font-size': narrow ? 9 : 11 }));

    // dividing lines: break-even ($1) and eight years, dashed with bold value labels
    const y1 = Y(1), x8 = X(8);
    mk('line', { x1: x8, x2: x8, y1: T, y2: B, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    mk('line', { x1: L, x2: R, y1: y1, y2: y1, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    say(gLines, L - 6, y1 + 3.5, '$1', { 'text-anchor': 'end', 'font-size': fs, 'font-weight': 700, fill: '#333' });
    say(gLines, x8, B + 15, '8 yrs', { 'text-anchor': 'middle', 'font-size': fs, 'font-weight': 700, fill: '#333' });

    // positions from the data; off-chart bubbles pinned to an edge; light de-overlap that keeps y honest
    const rmax = Math.sqrt(Math.max(...BF_BUBBLES.map((d) => d.cost)));
    const rad = (c) => (narrow ? 3.5 : 5) + Math.sqrt(c) / rmax * (narrow ? 22 : Math.min(34, W / 30));
    const P = BF_BUBBLES.map((d) => {
      const r = rad(d.cost), x = X(d.held);
      const y = d.off ? (d.mult > 1 ? T + r + 2 : B - r - 2) : Y(d.mult);
      return { d, x0: x, y0: y, x, y, r };
    });
    for (let it = 0; it < 200; it++) {
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy) || 0.01, min = a.r + b.r + 2;
        if (dist < min) { const p = (min - dist) / 2, ux = dx / dist, uy = dy / dist; a.x -= ux * p; a.y -= uy * p; b.x += ux * p; b.y += uy * p; }
      }
      for (const p of P) {
        p.x += (p.x0 - p.x) * 0.04; p.y += (p.y0 - p.y) * 0.11;
        p.x = Math.max(L + p.r, Math.min(R - p.r, p.x)); p.y = Math.max(T + p.r, Math.min(B - p.r, p.y));
      }
    }

    // bubbles, biggest behind; each is a focusable button with a larger invisible hit area
    nodes = [...P].sort((a, b) => b.r - a.r);
    nodes.forEach((n) => {
      const d = n.d, on = !hi || d.sector === hi;
      const g = mk('g', { class: 'b' + (on ? '' : ' dim'), tabindex: 0, role: 'button',
        'aria-label': `${d.name}: bought ${d.buy}, held ${heldLab(d.held)}, cost ${fmtCost(d.cost)}, each $1 became ${fmtMult(d.mult)}` }, gBub);
      mk('circle', { cx: n.x, cy: n.y, r: Math.max(n.r, 9), fill: 'transparent' }, g);
      const c = mk('circle', { class: 'dot', cx: n.x, cy: n.y, r: n.r, fill: col(d), 'fill-opacity': d.kind === 'loss' ? 0.4 : 0.8 }, g);
      if (d.off) { c.setAttribute('stroke', '#333'); c.setAttribute('stroke-dasharray', '3 2'); c.setAttribute('stroke-width', 1.4); }
      else { c.setAttribute('stroke', d.kind === 'loss' ? col(d) : '#fff'); c.setAttribute('stroke-width', d.kind === 'loss' ? 1.4 : 1); }
      g.addEventListener('mouseenter', () => showTip(n)); g.addEventListener('mouseleave', hideTip);
      g.addEventListener('focus', () => showTip(n)); g.addEventListener('blur', hideTip);
      g.addEventListener('click', () => showTip(n));
    });

    // labels: biggest first, beside the bubble (right, left, above, below), skipping any that would collide
    qds.forEach((t) => gLab.appendChild(t));
    const placed = qds.map((t) => { const b = t.getBBox(); return { x: b.x - 2, y: b.y - 2, w: b.width + 4, h: b.height + 4 }; });
    const dots = nodes.map((n) => ({ n, x: n.x - n.r - 1, y: n.y - n.r - 1, w: 2 * n.r + 2, h: 2 * n.r + 2 }));
    const over = (b, p) => b.x < p.x + p.w && b.x + b.w > p.x && b.y < p.y + p.h && b.y + b.h > p.y;
    const inside = (b) => !(b.x < L || b.x + b.w > R + 2 || b.y < 0 || b.y + b.h > B);
    const lfs = narrow ? 10 : 11, limit = narrow ? 8 : 18;
    let count = 0;
    const rank = (n) => { const i = KEY_ORDER.indexOf(n.d.name); return i < 0 ? 99 : i; };
    const order = [...nodes].sort((a, b) => (rank(a) - rank(b)) || (b.r - a.r));
    for (const n of order) {
      if (count >= limit) break;
      if (hi && n.d.sector !== hi) continue;
      const txt = LABEL_SHORT[n.d.name] || n.d.name;
      const probe = say(gLab, 0, 0, txt, { class: 'lbl', 'font-size': lfs }), w = probe.getComputedTextLength() + 2; probe.remove();
      const opts = [
        [n.x + n.r + 3, n.y + lfs * 0.35, 'start', n.x + n.r + 3], [n.x - n.r - 3, n.y + lfs * 0.35, 'end', n.x - n.r - 3 - w],
        [n.x, n.y - n.r - 4, 'middle', n.x - w / 2], [n.x, n.y + n.r + lfs + 1, 'middle', n.x - w / 2],
        // right-aligned above or below: for bubbles pinned in a corner (Berkshire, off the top)
        [n.x + n.r, n.y - n.r - 4, 'end', n.x + n.r - w], [n.x + n.r, n.y + n.r + lfs + 1, 'end', n.x + n.r - w]
      ].map(([tx, ty, anchor, bx]) => ({ tx, ty, anchor, box: { x: bx, y: ty - lfs + 1, w, h: lfs + 2 } })).filter((o) => inside(o.box));
      const pick = opts.find((o) => !placed.some((p) => over(o.box, p)) && !dots.some((p) => p.n !== n && over(o.box, p)));
      if (!pick) continue;
      placed.push(pick.box); count++;
      say(gLab, pick.tx, pick.ty, txt, { class: 'lbl', 'text-anchor': pick.anchor, 'font-size': lfs });
    }
    legendDraw();
  }
  draw();
  let lw = stage.clientWidth;
  addEventListener('resize', () => { if (Math.abs(stage.clientWidth - lw) > 4) { lw = stage.clientWidth; draw(); } });
})();
