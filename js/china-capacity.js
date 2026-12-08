/* Bottleneck: The Machine That Built Too Much (html/explainers/china-capacity.html)
   Page chrome (reveal, progress, contents, copy link) and the pinned timeline graphic:
   a track of the cards, China's yearly growth, investment and household-spending shares of GDP,
   and the island panel (two progress bars, return on capital, mechanisms met so far).
   Island values come from each card's data-f / data-p / data-e / data-m; a card without one keeps the last. */
(function () {
  const $ = (id) => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- reveal-on-scroll, progress bar, contents, copy link ---------------- */
  const rio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in-view'); rio.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll('.rv').forEach((e) => rio.observe(e));

  const prog = $('prog'), tocLinks = [...document.querySelectorAll('#toc a')];
  const secs = tocLinks.map((a) => document.querySelector(a.getAttribute('href')));
  addEventListener('scroll', () => {
    const h = document.documentElement;
    if (prog) prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
    tocLinks.forEach((a, i) => a.classList.toggle('on', i === cur));
  }, { passive: true });
  tocLinks.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); const s = document.querySelector(a.getAttribute('href'));
    if (s) s.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }));
  const cl = $('copyLink');
  if (cl) cl.addEventListener('click', async (e) => { try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; } catch (_) { e.target.textContent = 'Copy from address bar'; } });

  /* ---------------- data: World Bank WDI, China ----------------
     GROWTH: real GDP growth, % (NY.GDP.MKTP.KD.ZG), 1978–2025.
     INV: gross capital formation, % of GDP (NE.GDI.TOTL.ZS), 1978–2024.
     CONS: household final consumption, % of GDP (NE.CON.PRVT.ZS), 1978–2024. */
  const Y0 = 1978;
  const GROWTH = [11.3, 7.6, 7.8, 5.1, 9.0, 10.8, 15.2, 13.4, 8.9, 11.7, 11.2, 4.2, 3.9, 9.4, 14.3, 13.9, 13.1, 11.0, 10.0, 9.3,
    7.9, 7.7, 8.6, 8.3, 9.2, 10.1, 10.1, 11.5, 12.7, 14.2, 9.7, 9.4, 10.6, 9.5, 7.9, 7.8, 7.5, 7.0, 6.8, 6.9,
    6.8, 6.1, 2.3, 8.6, 3.1, 5.4, 5.0, 5.0];
  const INV = [37.5, 36.2, 34.5, 32.9, 31.9, 31.9, 34.3, 39.0, 37.7, 37.3, 39.0, 37.1, 34.1, 35.5, 39.3, 43.5, 40.3, 39.1, 37.8, 35.7,
    35.0, 34.2, 33.6, 35.5, 36.1, 39.4, 41.6, 40.2, 39.7, 40.2, 42.0, 44.9, 46.1, 46.3, 45.8, 45.9, 45.3, 42.7, 42.1, 42.5,
    43.3, 42.7, 42.6, 42.7, 42.4, 41.1, 40.5];
  const CONS = [47.7, 49.0, 50.8, 53.1, 53.3, 53.4, 50.6, 50.8, 50.9, 49.6, 49.5, 51.0, 49.9, 47.8, 45.2, 44.0, 44.1, 45.8, 46.9, 45.9,
    45.5, 46.2, 46.8, 45.6, 45.0, 42.8, 40.7, 39.8, 38.0, 36.6, 35.5, 35.6, 34.6, 35.2, 35.7, 36.1, 37.0, 38.1, 39.2, 39.0,
    38.9, 39.4, 38.2, 38.4, 37.8, 39.6, 40.0];

  const track = $('cnTrack'), gro = $('cnGrowth'), shr = $('cnShares');
  if (!track || !gro || !shr) return;
  const NARROW = matchMedia('(max-width: 900px)').matches;
  const fs = NARROW ? 1.6 : 1;
  const steps = [...document.querySelectorAll('#cnSteps .step')];
  const SVGNS = 'http://www.w3.org/2000/svg';
  const mk = (t, a, p) => { const e = document.createElementNS(SVGNS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const say = (p, x, y, str, a = {}) => { const t = mk('text', Object.assign({ x, y, 'font-family': 'Inter' }, a), p); t.textContent = str; return t; };

  /* ----- track of the cards ----- */
  const TW = 600, TH = NARROW ? 50 : 40, TL = 10, TR = TW - 10, TY = 16;
  const T0 = 1977, T1 = 2027.5;
  track.setAttribute('viewBox', `0 0 ${TW} ${TH}`);
  const TX = (t) => TL + (t - T0) / (T1 - T0) * (TR - TL);
  mk('line', { x1: TX(1978), x2: TX(2026.95), y1: TY, y2: TY, stroke: '#2e2e34', 'stroke-width': 3, 'stroke-linecap': 'round' }, track);
  // the three acts, shaded faintly
  [[1978, 2008.5, '#e8a33b'], [2008.5, 2020, '#6f9cf0'], [2020, 2026.95, '#d0563c']].forEach(([a, b, c]) =>
    mk('rect', { x: TX(a), y: TY - 8, width: TX(b) - TX(a), height: 16, fill: c, opacity: 0.07 }, track));
  const fill = mk('rect', { class: 'fill', x: TX(1978), y: TY - 1.5, height: 3, width: 0, fill: '#8a6a2c', rx: 1.5 }, track);
  [1980, 1990, 2000, 2010, 2020].forEach((y) => {
    mk('line', { x1: TX(y), x2: TX(y), y1: TY + 6, y2: TY + 9, stroke: '#4a4a50' }, track);
    say(track, TX(y), TH - 3, String(y), { 'text-anchor': 'middle', 'font-size': 10 * fs, fill: '#8d8a84' });
  });
  const evs = steps.map((st) => mk('circle', { class: 'ev', cx: TX(+st.dataset.t), cy: TY, r: 3 * fs, fill: st.classList.contains('isle') ? '#2f5a3e' : '#55555c' }, track));

  /* ----- growth bars ----- */
  const W = 600, GH = NARROW ? 120 : 150, L = NARROW ? 46 : 34, R = W - 8, GT = 8, GB = GH - (NARROW ? 22 : 18);
  gro.setAttribute('viewBox', `0 0 ${W} ${GH}`);
  const X = (t) => L + (t - T0) / (T1 - T0) * (R - L);
  const GY = (v) => GB - v / 16 * (GB - GT);
  const cs = NARROW ? 16 : 10.5;
  [0, 5, 10, 15].forEach((v) => {
    mk('line', { x1: L, x2: R, y1: GY(v), y2: GY(v), stroke: v ? '#24242a' : '#3a3a40' }, gro);
    say(gro, L - 5, GY(v) + 4, v + '%', { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
  });
  say(gro, L + 4, GT + 9, 'Real GDP growth', { 'font-size': cs, fill: '#8d8a84', 'font-weight': 600 });
  const bw = (X(1979) - X(1978)) * 0.72;
  const bars = GROWTH.map((v, i) => mk('rect', { x: X(Y0 + i + 0.5) - bw / 2, y: GY(v), width: bw, height: GB - GY(v), fill: '#3a3a42' }, gro));
  if (NARROW) [1980, 2000, 2020].forEach((y) => say(gro, X(y + 0.5), GH - 4, String(y), { 'text-anchor': 'middle', 'font-size': cs, fill: '#8d8a84' }));

  /* ----- investment and consumption shares ----- */
  const SH = 150, ST = 10, SB = SH - 20;
  shr.setAttribute('viewBox', `0 0 ${W} ${SH}`);
  const SY = (v) => SB - (v - 30) / (55 - 30) * (SB - ST);
  [30, 40, 50].forEach((v) => {
    mk('line', { x1: L, x2: R, y1: SY(v), y2: SY(v), stroke: '#24242a' }, shr);
    say(shr, L - 5, SY(v) + 4, v + '%', { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
  });
  [1980, 1990, 2000, 2010, 2020].forEach((y) => say(shr, X(y + 0.5), SH - 4, String(y), { 'text-anchor': 'middle', 'font-size': cs, fill: '#8d8a84' }));
  const path = (arr) => 'M' + arr.map((v, i) => X(Y0 + i + 0.5).toFixed(1) + ' ' + SY(v).toFixed(1)).join('L');
  mk('path', { d: path(INV), fill: 'none', stroke: '#e8a33b', 'stroke-width': 2, opacity: 0.14 }, shr);
  mk('path', { d: path(CONS), fill: 'none', stroke: '#6f9cf0', 'stroke-width': 2, opacity: 0.14 }, shr);
  const clip = mk('clipPath', { id: 'cnClip' }, mk('defs', {}, shr));
  const clipR = mk('rect', { class: 'clipr', x: 0, y: 0, width: 0, height: SH }, clip);
  const g = mk('g', { 'clip-path': 'url(#cnClip)' }, shr);
  mk('path', { d: path(INV), fill: 'none', stroke: '#e8a33b', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: path(CONS), fill: 'none', stroke: '#6f9cf0', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);

  /* ----- island panel ----- */
  const MECH = [['realloc', 'Workers move to better firms'], ['credit', 'Private firms cannot borrow'], ['race', 'Local governments race'],
    ['surplus', 'Savings flow abroad'], ['stimulus', 'Credit to guaranteed borrowers'], ['build', 'Property buys industry’s output'],
    ['dup', 'Everyone builds the same thing'], ['glut', 'Supply outruns demand'], ['zombie', 'Zombies stay open'], ['export', 'Exports take the surplus']];
  const box = $('ciMech'), chips = {};
  const mzCount = document.createElement('span'); mzCount.className = 'mz-count'; box.appendChild(mzCount);
  MECH.forEach(([id, name]) => { const c = document.createElement('span'); c.className = 'mz'; c.textContent = name; c.title = name; box.appendChild(c); chips[id] = c; });
  const mzNow = document.createElement('span'); mzNow.className = 'mz-now'; box.appendChild(mzNow);
  const stepM = steps.map((st) => (st.dataset.m || '').split(' ').filter(Boolean));
  // carry the island values forward from the last card that set them
  const isle = []; let last = { f: 5, p: 2, e: 70 };
  steps.forEach((st) => {
    last = { f: st.dataset.f ? +st.dataset.f : last.f, p: st.dataset.p ? +st.dataset.p : last.p, e: st.dataset.e ? +st.dataset.e : last.e };
    isle.push(last);
  });
  const barW = (v) => Math.min(v, 130) / 130 * 100; // 100% target sits at 100/130 of the bar
  const effWord = (e) => e >= 80 ? 'High' : e >= 55 ? 'Falling' : e >= 35 ? 'Low' : 'V. low';
  function setIsle(k) {
    const v = isle[k];
    [['ciF', 'ciFv', v.f], ['ciP', 'ciPv', v.p]].forEach(([b, t, x]) => {
      const el = $(b); el.style.width = barW(x) + '%'; el.classList.toggle('over', x > 100); $(t).textContent = x + '%';
    });
    $('ciE').style.width = v.e + '%'; $('ciEv').textContent = effWord(v.e);
    const seen = new Set(stepM.slice(0, k + 1).flat()), now = new Set(stepM[k]);
    MECH.forEach(([id]) => { chips[id].classList.toggle('seen', seen.has(id)); chips[id].classList.toggle('now', now.has(id)); });
    mzCount.textContent = `Mechanisms · ${seen.size} of ${MECH.length}`;
    mzNow.textContent = MECH.filter(([id]) => now.has(id)).map(([, n]) => n).join(' · ');
  }

  /* ----- one card active ----- */
  const ACTS = [[2008.5, 'Act 1 · Take-off'], [2020, 'Act 2 · Stimulus years'], [9999, 'Act 3 · Overcapacity']];
  const dateEl = $('cnDate'), actEl = $('cnAct'), valsEl = $('cnVals');
  function setTime(t, k) {
    const yr = Math.floor(t);
    const lab = steps[k].querySelector('.lab').textContent.split(' · ')[0];
    dateEl.textContent = steps[k].classList.contains('isle') ? 'The island' : lab === 'The research' ? String(yr) : lab;
    actEl.textContent = ACTS.find(([end]) => t < end)[1];
    fill.setAttribute('width', Math.max(0, TX(t) - TX(1978)));
    evs.forEach((c, j) => {
      const isl = steps[j].classList.contains('isle');
      c.setAttribute('r', (j === k ? 7 : 3) * fs);
      c.setAttribute('fill', j === k ? (isl ? '#7fc79a' : '#f0b23a') : j < k ? (isl ? '#4fa06e' : '#b9b5ad') : (isl ? '#2f5a3e' : '#55555c'));
    });
    bars.forEach((b, i) => {
      const y = Y0 + i;
      b.setAttribute('fill', y === yr ? '#f0b23a' : y < yr ? '#8d8a84' : '#2c2c33');
    });
    clipR.setAttribute('width', Math.min(W, X(Math.min(t, 2024.5)) + 2));
    const gi = Math.min(yr, Y0 + GROWTH.length - 1) - Y0, si = Math.min(yr, Y0 + INV.length - 1) - Y0;
    valsEl.innerHTML = `<span>${Y0 + gi} growth <b>${GROWTH[gi].toFixed(1)}%</b></span><span class="vi">investment <b>${INV[si].toFixed(1)}%</b></span><span class="vc">household spending <b>${CONS[si].toFixed(1)}%</b></span>`;
  }
  let curStep = -1;
  function activate(k) {
    if (k === curStep || k < 0) return; curStep = k;
    steps.forEach((st, j) => st.classList.toggle('on', j === k));
    setTime(+steps[k].dataset.t, k); setIsle(k);
  }
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) activate(steps.indexOf(e.target)); }),
    { rootMargin: NARROW ? '-60% 0px -32% 0px' : '-45% 0px -50% 0px' });
  steps.forEach((st) => obs.observe(st));
  activate(0);
})();
