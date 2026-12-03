/* George Soros explainer: reveal-on-scroll, progress bar, TOC, copy link, plus the pinned timeline
   (life track + documented money milestones) and the cumulative "method" tracker. Mirrors the
   warren-buffett page's structure, but the money side shows real milestones, not a fabricated
   year-by-year return series (the Quantum Fund never published one). */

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

/* ---------------- The timeline ---------------- */
(function () {
  const track = document.getElementById('gsTrack'), chart = document.getElementById('gsChart');
  if (!track || !chart) return;
  const NARROW = matchMedia('(max-width: 900px)').matches;
  const steps = [...document.querySelectorAll('#gsSteps .step')];
  const BIRTH = 1930.62, LAST = 2026.5;
  const MS = (typeof GS_MILESTONES !== 'undefined') ? GS_MILESTONES : [];

  /* ----- life track ----- */
  const TW = 600, TH = NARROW ? 54 : 46, TL = 10, TR = TW - 10, TY = 20;
  track.setAttribute('viewBox', `0 0 ${TW} ${TH}`);
  const T0 = 1928, T1 = 2028;
  const TX = (t) => TL + (t - T0) / (T1 - T0) * (TR - TL);
  const fs = NARROW ? 1.5 : 1;
  mk('line', { x1: TX(BIRTH), x2: TX(LAST), y1: TY, y2: TY, stroke: '#2e2e34', 'stroke-width': 3, 'stroke-linecap': 'round' }, track);
  const fill = mk('rect', { class: 'fill', x: TX(BIRTH), y: TY - 1.5, height: 3, width: 0, fill: '#2f6a46', rx: 1.5 }, track);
  [1930, 1950, 1970, 1990, 2010].forEach((y) => {
    mk('line', { x1: TX(y), x2: TX(y), y1: TY + 6, y2: TY + 10, stroke: '#4a4a50' }, track);
    say(track, TX(y), TH - 3, String(y), { 'text-anchor': 'middle', 'font-size': 10 * fs, fill: '#8d8a84' });
  });
  const evs = steps.map((st) => mk('circle', { class: 'ev', cx: TX(+st.dataset.t), cy: TY, r: 3 * fs, fill: '#55555c' }, track));

  /* ----- money-milestone chart (stepped, log scale) ----- */
  const W = 600, H = NARROW ? 300 : 400, L = NARROW ? 86 : 64, R = W - 14, TP = 16, B = H - (NARROW ? 34 : 26);
  chart.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const c0 = 1968, c1 = 2027;
  const X = (t) => L + (t - c0) / (c1 - c0) * (R - L);
  const lg = Math.log10, LO = 1, HI = 50000; // $ millions
  const Y = (v) => B - (lg(v) - lg(LO)) / (lg(HI) - lg(LO)) * (B - TP);
  const cs = NARROW ? 16 : 10.5;
  [[1, '$1m'], [10, '$10m'], [100, '$100m'], [1000, '$1bn'], [10000, '$10bn'], [50000, '$50bn']].forEach(([v, lab]) => {
    mk('line', { x1: L, x2: R, y1: Y(v), y2: Y(v), stroke: '#24242a' }, chart);
    say(chart, L - 6, Y(v) + 4, lab, { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
  });
  (NARROW ? [1970, 1990, 2010] : [1970, 1980, 1990, 2000, 2010, 2020]).forEach((y) =>
    say(chart, X(y), H - 6, String(y), { 'text-anchor': 'middle', 'font-size': cs, fill: '#8d8a84' }));

  // a faint stepped line through all milestones, so the reader sees where it goes
  const KCOL = { capital: '#7fb08c', fund: '#5f9e6e', profit: '#e0b65a', giving: '#9a95c9' };
  const stepPath = () => {
    let d = '';
    MS.forEach((m, i) => { const x = X(m.t), y = Y(m.v); d += (i ? `L${x.toFixed(1)} ${(Y(MS[i - 1].v)).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}` : `M${x.toFixed(1)} ${y.toFixed(1)}`); });
    return d;
  };
  mk('path', { d: stepPath(), fill: 'none', stroke: '#5f9e6e', 'stroke-width': 2, opacity: 0.14 }, chart);

  // dots + revealed line clipped to the current event's year
  const defs = mk('defs', {}, chart), clip = mk('clipPath', { id: 'gsClip' }, defs);
  const clipR = mk('rect', { class: 'clipr', x: 0, y: 0, width: 0, height: H }, clip);
  const g = mk('g', { 'clip-path': 'url(#gsClip)' }, chart);
  mk('path', { d: stepPath(), fill: 'none', stroke: '#5f9e6e', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
  const dots = MS.map((m) => mk('circle', { cx: X(m.t), cy: Y(m.v), r: 4, fill: KCOL[m.kind] || '#5f9e6e', stroke: '#0d0d0f', 'stroke-width': 1.5, 'clip-path': 'url(#gsClip)' }, chart));
  const cur = mk('line', { class: 'cur', y1: TP, y2: B, stroke: '#6fae7e', 'stroke-width': 1.3, 'stroke-dasharray': '3 4' }, chart);
  const liveDot = mk('circle', { r: 6.5, fill: '#e0b65a', stroke: '#0d0d0f', 'stroke-width': 2 }, chart);

  const pre = mk('g', {}, chart);
  say(pre, (L + R) / 2, (TP + B) / 2 - 6, 'The money track starts in 1969,', { 'text-anchor': 'middle', 'font-size': NARROW ? 17 : 13.5, 'font-weight': 700, fill: '#8d8a84' });
  say(pre, (L + R) / 2, (TP + B) / 2 + (NARROW ? 17 : 14), 'with his first fund', { 'text-anchor': 'middle', 'font-size': NARROW ? 17 : 13.5, 'font-weight': 700, fill: '#8d8a84' });

  const money = (m) => m >= 1000 ? '$' + (m / 1000).toFixed(m >= 10000 ? 0 : 1) + 'bn' : '$' + m + 'm';
  const KIND = { capital: 'starting capital', fund: 'fund size', profit: 'profit', giving: 'given away' };

  const dateEl = document.getElementById('gsDate'), ageEl = document.getElementById('gsAge'), valsEl = document.getElementById('gsVals');
  // the milestone in force at a given time = the latest one at or before t
  const msAt = (t) => { let m = null; MS.forEach((x) => { if (x.t <= t + 0.001) m = x; }); return m; };

  function setTime(t, label, k) {
    dateEl.textContent = label;
    ageEl.textContent = t < BIRTH + 0.2 ? 'Born' : 'Aged ' + Math.floor(t - BIRTH + 0.01);
    fill.setAttribute('width', Math.max(0, TX(t) - TX(BIRTH)));
    evs.forEach((c, j) => {
      c.setAttribute('r', (j === k ? 7 : 3) * fs);
      c.setAttribute('fill', j === k ? '#6fae7e' : j < k ? '#b9b5ad' : '#55555c');
    });
    const before = t < MS[0].t;
    pre.style.display = before ? '' : 'none';
    [cur, liveDot].forEach((e) => (e.style.display = before ? 'none' : ''));
    clipR.setAttribute('width', before ? 0 : Math.min(W, X(Math.min(t, c1)) + 2));
    if (before) { valsEl.innerHTML = '<span class="vn">Before his first fund</span>'; return; }
    const m = msAt(t);
    const xx = X(Math.min(m.t, c1));
    cur.setAttribute('x1', X(Math.min(t, c1))); cur.setAttribute('x2', X(Math.min(t, c1)));
    liveDot.setAttribute('cx', xx); liveDot.setAttribute('cy', Y(m.v));
    liveDot.setAttribute('fill', KCOL[m.kind] || '#e0b65a');
    valsEl.innerHTML = `<span class="vb">${m.label} <b>${money(m.v)}</b></span><span class="vn">${KIND[m.kind]}</span>`;
  }

  /* ----- cumulative "how he did it" method tracker ----- */
  const METHOD = (typeof GS_METHOD !== 'undefined') ? GS_METHOD : [];
  const lzBox = document.getElementById('gsMethod');
  const stepL = steps.map((st) => [...st.querySelectorAll('.gs-lesson')].flatMap((p) => (p.dataset.l || '').split(' ').filter(Boolean)));
  let lzCount, lzNow, chips = {};
  if (lzBox && METHOD.length) {
    lzCount = document.createElement('span'); lzCount.className = 'lz-count'; lzBox.appendChild(lzCount);
    METHOD.forEach(([id, name]) => { const c = document.createElement('span'); c.className = 'lz'; c.textContent = name; c.title = name; lzBox.appendChild(c); chips[id] = c; });
    lzNow = document.createElement('span'); lzNow.className = 'lz-now'; lzBox.appendChild(lzNow);
  }
  function setMethod(k) {
    if (!lzBox || !METHOD.length) return;
    const seen = new Set(stepL.slice(0, k + 1).flat()), now = new Set(stepL[k]);
    METHOD.forEach(([id]) => { chips[id].classList.toggle('seen', seen.has(id)); chips[id].classList.toggle('now', now.has(id)); });
    lzCount.textContent = `His method · ${seen.size} of ${METHOD.length}`;
    lzNow.textContent = METHOD.filter(([id]) => now.has(id)).map(([, n]) => n).join(' · ');
  }

  let curStep = -1;
  function activate(k) {
    if (k === curStep) return; curStep = k;
    steps.forEach((st, j) => st.classList.toggle('on', j === k));
    const st = steps[k];
    setTime(+st.dataset.t, st.querySelector('.lab').textContent.split(' · ')[0], k);
    setMethod(k);
  }
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) activate(steps.indexOf(e.target)); }),
    { rootMargin: NARROW ? '-60% 0px -32% 0px' : '-45% 0px -50% 0px' });
  steps.forEach((st) => obs.observe(st));
  activate(0);
})();

/* ---------------- Card tooltips: hover or focus shows them; a tap toggles; Escape or a tap elsewhere closes ---------------- */
document.querySelectorAll('.gs-tip').forEach((tip) => {
  const btn = tip.querySelector('.gs-tipbtn');
  const set = (on) => { tip.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); };
  btn.addEventListener('click', (e) => { e.stopPropagation(); set(!tip.classList.contains('open')); });
  tip.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.blur(); } });
  document.addEventListener('click', (e) => { if (!tip.contains(e.target)) set(false); });
});

/* ---------------- Reflexivity loop diagram (closing figure) ---------------- */
(function () {
  const s = document.getElementById('reflexSvg'); if (!s) return;
  const W = 680, H = 300;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const NODES = [
    { t: ['What people', 'believe'], x: 150, y: 90 },
    { t: ['They buy or', 'sell on it'], x: 530, y: 90 },
    { t: ['Prices and the', 'economy move'], x: 530, y: 220 },
    { t: ['Which seems', 'to prove them right'], x: 150, y: 220 }
  ];
  const defs = el('defs', {}, s);
  const mkEnd = el('marker', { id: 'rfArrow', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
  el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#5f9e6e' }, mkEnd);
  // arrows between consecutive nodes (clockwise)
  const pairs = [[0, 1], [1, 2], [2, 3], [3, 0]];
  pairs.forEach(([a, b]) => {
    const A = NODES[a], Bn = NODES[b];
    el('line', { x1: A.x + (Bn.x > A.x ? 70 : (Bn.x < A.x ? -70 : 0)), y1: A.y + (Bn.y > A.y ? 28 : (Bn.y < A.y ? -28 : 0)), x2: Bn.x + (A.x > Bn.x ? 70 : (A.x < Bn.x ? -70 : 0)), y2: Bn.y + (A.y > Bn.y ? 28 : (A.y < Bn.y ? -28 : 0)), stroke: '#5f9e6e', 'stroke-width': 2.4, 'marker-end': 'url(#rfArrow)' }, s);
  });
  NODES.forEach((n) => {
    const g = el('g', {}, s);
    el('rect', { x: n.x - 72, y: n.y - 30, width: 144, height: 60, rx: 8, fill: '#0d0d0f', stroke: '#5f9e6e', 'stroke-width': 1.5 }, g);
    n.t.forEach((line, k) => { const t = el('text', { x: n.x, y: n.y - (n.t.length - 1) * 8 + k * 16 + 1, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-size': 12.5, 'font-weight': 600, fill: '#e7e3da' }, g); t.textContent = line; });
  });
  const c = el('text', { x: 340, y: 158, 'text-anchor': 'middle', 'font-family': 'Source Serif 4, serif', 'font-size': 16, 'font-weight': 700, fill: '#5f9e6e' }, s);
  c.textContent = 'Reflexivity';
})();
