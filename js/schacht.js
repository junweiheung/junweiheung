/* Bottleneck: The Dark Wizard (html/explainers/schacht.html)
   Page chrome (reveal, progress, contents, copy link), the pinned timeline graphic, the foreign-currency
   squeeze, the Mefo bill stepper and the toolkit cards. */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------- reveal-on-scroll, progress bar, contents, copy link ---------------- */
  const rio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in-view'); rio.unobserve(e.target);
  }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.rv').forEach((e) => rio.observe(e));

  const prog = $('prog'), tocLinks = [...document.querySelectorAll('#toc a')];
  const secs = tocLinks.map((a) => document.querySelector(a.getAttribute('href')));
  addEventListener('scroll', () => {
    const h = document.documentElement;
    if (prog) prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    let cur = 0; secs.forEach((sec, i) => { if (sec && sec.getBoundingClientRect().top < innerHeight * .35) cur = i; });
    tocLinks.forEach((a, i) => a.classList.toggle('on', i === cur));
  }, { passive: true });
  tocLinks.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); const s = document.querySelector(a.getAttribute('href')); if (s) s.scrollIntoView({ behavior: 'smooth' }); }));
  const cl = $('copyLink');
  if (cl) cl.addEventListener('click', async (e) => { try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; } catch (_) { e.target.textContent = 'Copy from address bar'; } });

  /* ---------------- pinned timeline graphic, 1914–1970 ----------------
     Up to 1927: marks per dollar, log scale (monthly averages, Statistisches Reichsamt).
     From 1928: registered unemployed at month-end and Reichsbank reserves (annual averages),
     from the Statistical Yearbooks. Sources are listed on the page. */
  (function () {
    const track = $('scTrack'), chart = $('scChart'); if (!track || !chart) return;
    const FX = [ // marks per dollar, January 1914 – December 1923
      4.21, 4.20, 4.20, 4.20, 4.20, 4.19, 4.20, 4.19, 4.17, 4.38, 4.61, 4.50,
      4.61, 4.71, 4.82, 4.86, 4.84, 4.88, 4.91, 4.92, 4.85, 4.85, 4.95, 5.16,
      5.35, 5.38, 5.55, 5.45, 5.22, 5.31, 5.49, 5.57, 5.74, 5.70, 5.78, 5.72,
      5.79, 5.87, 5.82, 6.48, 6.55, 7.11, 7.14, 7.14, 7.21, 7.29, 6.64, 5.67,
      5.21, 5.27, 5.21, 5.11, 5.14, 5.36, 5.79, 6.10, 6.59, 6.61, 7.43, 8.28,
      8.20, 9.13, 10.39, 12.61, 12.85, 14.01, 15.08, 18.83, 24.05, 26.83, 38.31, 46.77,
      64.80, 99.11, 83.89, 59.64, 46.48, 39.13, 39.48, 47.74, 57.98, 68.17, 77.24, 73.00,
      64.91, 61.31, 62.45, 63.53, 62.30, 69.36, 76.67, 84.31, 104.91, 150.20, 262.96, 191.93,
      191.81, 207.82, 284.19, 291.00, 290.11, 317.44, 493.22, 1134.56, 1465.87, 3180.96, 7183.10, 7589.27,
      17972, 27918, 21190, 24457, 47670, 109996, 353412, 4620455, 98.86e6, 25.26e9, 2193.6e9, 4200e9];
    const UE = [ // registered unemployed, thousands, end of month, January 1928 – October 1938
      1862, 1786, 1508, 1218, 1085, 1055, 1012, 1017, 1019, 1171, 1576, 2385,
      2850, 3070, 2484, 1712, 1350, 1260, 1251, 1272, 1324, 1557, 2036, 2851,
      3218, 3366, 3041, 2787, 2635, 2641, 2765, 2883, 3004, 3252, 3699, 4384,
      4887, 4972, 4744, 4358, 4053, 3954, 3990, 4215, 4355, 4623, 5060, 5668,
      6042, 6128, 6034, 5739, 5583, 5476, 5392, 5224, 5103, 5109, 5355, 5773,
      6014, 6001, 5599, 5331, 5039, 4857, 4464, 4124, 3849, 3745, 3715, 4059,
      3773, 3373, 2798, 2609, 2529, 2481, 2426, 2398, 2282, 2268, 2353, 2605,
      2974, 2764, 2402, 2233, 2019, 1877, 1754, 1706, 1714, 1829, 1984, 2508,
      2520, 2515, 1937, 1763, 1491, 1315, 1170, 1098, 1035, 1076, 1197, 1479,
      1853, 1611, 1245, 961, 776, 648, 563, 509, 469, 502, 573, 995,
      1052, 946, 508, 423, 338, 292, 218, 179, 156, 164];
    const RES = [2405, 2506, 2806, 1914, 975, 530, 165, 91, 75]; // RM million, annual average, 1928–36
    const FX0 = 1914, B0 = 1928, RES_END = 1936;

    const NS = 'http://www.w3.org/2000/svg';
    const mk = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
    const say = (p, x, y, str, a = {}) => { const t = mk('text', Object.assign({ x, y, 'font-family': 'Inter' }, a), p); t.textContent = str; return t; };
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthOf = (y0, i) => MON[i % 12] + ' ' + (y0 + Math.floor(i / 12));
    const big = (v) => v >= 1e12 ? (v / 1e12).toFixed(1) + ' trillion' : v >= 1e9 ? (v / 1e9).toFixed(1) + ' billion' : v >= 1e6 ? (v / 1e6).toFixed(1) + ' million'
      : v >= 1000 ? Math.round(v).toLocaleString('en-GB') : v >= 100 ? v.toFixed(0) : v.toFixed(v < 10 ? 2 : 1);
    const NARROW = matchMedia('(max-width: 900px)').matches;
    const fs = NARROW ? 1.5 : 1;
    const steps = [...document.querySelectorAll('#scSteps .step')];

    /* ----- era track ----- */
    const ERAS = [
      { a: 1914, z: 1918.86, n: 'Empire', c: '#4a4a50' },
      { a: 1918.86, z: 1933.08, n: 'Weimar', c: '#24406e' },
      { a: 1933.08, z: 1945.35, n: 'Nazi Germany', c: '#6e1c22' },
      { a: 1945.35, z: 1970.42, n: 'After the war', c: '#264438' }
    ];
    const TW = 600, TH = NARROW ? 58 : 50, TL = 10, TR = TW - 10, TY = 24;
    track.setAttribute('viewBox', `0 0 ${TW} ${TH}`);
    const TX = (t) => TL + (t - 1914) / (1970.5 - 1914) * (TR - TL);
    ERAS.forEach((e) => {
      mk('rect', { x: TX(e.a), y: TY - 8, width: TX(e.z) - TX(e.a), height: 16, fill: e.c, opacity: 0.6 }, track);
      say(track, (TX(e.a) + TX(e.z)) / 2, TY - 12, e.n, { 'text-anchor': 'middle', 'font-size': 11.5 * (NARROW ? 1.3 : 1), 'font-weight': 700, fill: '#8d8a84', 'letter-spacing': '.04em' });
    });
    mk('line', { x1: TX(1914), x2: TX(1970.42), y1: TY, y2: TY, stroke: '#2e2e34', 'stroke-width': 3, 'stroke-linecap': 'round' }, track);
    const fill = mk('rect', { class: 'fill', x: TX(1914), y: TY - 1.5, height: 3, width: 0, fill: '#c2412d', rx: 1.5 }, track);
    [1920, 1930, 1940, 1950, 1960, 1970].forEach((y) => {
      mk('line', { x1: TX(y), x2: TX(y), y1: TY + 9, y2: TY + 13, stroke: '#4a4a50' }, track);
      say(track, Math.min(TX(y), TR - 10), TH - 3, String(y), { 'text-anchor': 'middle', 'font-size': 11 * (NARROW ? 1.35 : 1), fill: '#8d8a84' });
    });
    const evs = steps.map((st) => mk('circle', { class: 'ev', cx: TX(+st.dataset.t), cy: TY, r: 2.6 * fs, fill: '#55555c', stroke: '#0d0d0f', 'stroke-width': 0.6 }, track));
    const now = mk('circle', { class: 'now', cy: TY, r: 7 * fs, fill: '#f0b23a', stroke: '#0d0d0f', 'stroke-width': 1 }, track);

    /* ----- the two charts share one SVG; only one group shows at a time ----- */
    const W = 600, H = NARROW ? 380 : 430, L = NARROW ? 74 : 56, Rt = W - 14, T = 26, B = H - (NARROW ? 32 : 24);
    const cs = NARROW ? 16 : 13;
    chart.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const defs = mk('defs', {}, chart);
    const clip = (id) => mk('rect', { class: 'clipr', x: 0, y: 0, width: 0, height: H }, mk('clipPath', { id }, defs));
    const clipA = clip('scClipA'), clipB = clip('scClipB');
    const gA = mk('g', {}, chart), gB = mk('g', {}, chart);
    const path = (pts) => 'M' + pts.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L');

    // A: marks per dollar, 1914–1927, log scale
    const XA = (t) => L + (t - 1914) / 14 * (Rt - L);
    const YA = (v) => B - Math.log10(v) / 13 * (B - T);
    say(gA, L, T - 11, 'Marks per US dollar (each gridline is 1,000 times the last)', { 'font-size': NARROW ? 15 : cs, 'font-weight': 700, fill: '#f0a15a' });
    [[1, '1'], [1e3, '1,000'], [1e6, '1m'], [1e9, '1bn'], [1e12, '1tn']].forEach(([v, l]) => {
      mk('line', { x1: L, x2: Rt, y1: YA(v), y2: YA(v), stroke: '#24242a' }, gA);
      say(gA, L - 6, YA(v) + 4, l, { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
    });
    (NARROW ? [1914, 1918, 1922, 1926] : [1914, 1916, 1918, 1920, 1922, 1924, 1926]).forEach((y) =>
      say(gA, XA(y), H - 6, String(y), { 'text-anchor': y === 1914 ? 'start' : 'middle', 'font-size': cs, fill: '#8d8a84' }));
    const fxD = path(FX.map((v, i) => [XA(FX0 + (i + 0.5) / 12), YA(v)]));
    const newD = `M${XA(1924)} ${YA(4.2)}L${XA(1928)} ${YA(4.2)}`;
    mk('path', { d: fxD, fill: 'none', stroke: '#f0a15a', 'stroke-width': 1.8, opacity: 0.15 }, gA);
    const ga = mk('g', { 'clip-path': 'url(#scClipA)' }, gA);
    mk('path', { d: fxD, fill: 'none', stroke: '#f0a15a', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, ga);
    const fresh0 = mk('g', {}, gA); // the new mark, shown from 1924
    mk('path', { d: newD, fill: 'none', stroke: '#8fd0a8', 'stroke-width': 2.6 }, fresh0);
    say(fresh0, XA(1926), YA(4.2) - 10, 'New mark: 4.20', { 'text-anchor': 'middle', 'font-size': cs, fill: '#8fd0a8' });

    // B: unemployed (top), Reichsbank reserves (bottom), 1928–1938
    const XB = (t) => L + (t - 1928) / 11 * (Rt - L);
    const B1 = NARROW ? 196 : 232, T2 = B1 + (NARROW ? 46 : 40);
    const YU = (v) => B1 - v / 6500 * (B1 - T), YR = (v) => B - v / 3000 * (B - T2);
    say(gB, L, T - 11, 'Registered unemployed', { 'font-size': cs, 'font-weight': 700, fill: '#f0a15a' });
    [0, 2000, 4000, 6000].forEach((v) => {
      mk('line', { x1: L, x2: Rt, y1: YU(v), y2: YU(v), stroke: '#24242a' }, gB);
      say(gB, L - 6, YU(v) + 4, v ? v / 1000 + 'm' : '0', { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
    });
    say(gB, L, T2 - 10, 'Reichsbank gold and foreign currency (RM)', { 'font-size': cs, 'font-weight': 700, fill: '#8fd0a8' });
    [0, 1000, 2000].forEach((v) => {
      mk('line', { x1: L, x2: Rt, y1: YR(v), y2: YR(v), stroke: '#24242a' }, gB);
      say(gB, L - 6, YR(v) + 4, v ? v / 1000 + 'bn' : '0', { 'text-anchor': 'end', 'font-size': cs, fill: '#8d8a84' });
    });
    [1928, 1930, 1932, 1934, 1936, 1938].forEach((y) => say(gB, XB(y + 0.5), H - 6, String(y), { 'text-anchor': 'middle', 'font-size': cs, fill: '#8d8a84' }));
    const ueD = path(UE.map((v, i) => [XB(B0 + (i + 1) / 12), YU(v)]));
    mk('path', { d: ueD, fill: 'none', stroke: '#f0a15a', 'stroke-width': 1.8, opacity: 0.15 }, gB);
    const gb = mk('g', { 'clip-path': 'url(#scClipB)' }, gB);
    mk('path', { d: ueD, fill: 'none', stroke: '#f0a15a', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, gb);
    const bars = RES.map((v, i) => mk('rect', { class: 'bar', x: XB(B0 + i) + 4, y: YR(v), width: XB(1) - XB(0) - 8, height: B - YR(v), fill: '#8fd0a8' }, gB));
    say(gB, Rt, YR(0) - 10, 'none after 1936', { 'text-anchor': 'end', 'font-size': cs * 0.9, fill: '#8d8a84' });

    const cur = mk('line', { class: 'cur', y1: T, y2: B, stroke: '#f0b23a', 'stroke-width': 1.3, 'stroke-dasharray': '3 4' }, chart);
    const dot = mk('circle', { class: 'dot', r: 5, fill: '#f0a15a', stroke: '#0d0d0f', 'stroke-width': 1.5 }, chart);

    const dateEl = $('scDate'), whoEl = $('scWho'), valsEl = $('scVals'), keyEl = $('scKey');
    function setTime(t, k) {
      dateEl.textContent = steps[k].querySelector('.lab').textContent;
      whoEl.textContent = steps[k].dataset.p;
      fill.setAttribute('width', Math.max(0, TX(t) - TX(1914)));
      now.setAttribute('cx', TX(t));
      evs.forEach((c, j) => c.setAttribute('fill', j < k ? '#b9b5ad' : '#55555c'));
      const isA = t < B0, late = t > 1938.9;
      gA.style.display = isA ? '' : 'none'; gB.style.display = isA ? 'none' : '';
      cur.style.display = dot.style.display = late ? 'none' : '';
      const x = isA ? XA(t) : XB(t);
      (isA ? clipA : clipB).setAttribute('width', late ? W : x + 3);
      if (!isA) clipA.setAttribute('width', W); else clipB.setAttribute('width', 0);
      cur.setAttribute('x1', x); cur.setAttribute('x2', x); dot.setAttribute('cx', x);
      if (isA) {
        const i = Math.min(Math.floor((t - FX0) * 12 + 1e-6), FX.length - 1), fresh = t >= 1924;
        const v = fresh ? 4.2 : FX[i];
        fresh0.style.display = fresh ? '' : 'none';
        dot.setAttribute('cy', YA(v)); dot.setAttribute('fill', fresh ? '#8fd0a8' : '#f0a15a');
        valsEl.innerHTML = fresh ? '<span class="vr">New marks per US$ <b>4.20</b> <span class="vn">each worth a trillion old ones</span></span>'
          : `<span class="vu">Marks per US$ <b>${big(v)}</b> <span class="vn">${monthOf(FX0, i)} average</span></span>`;
        keyEl.textContent = 'Monthly average rate in Berlin. The new mark was fixed against gold from 1924.';
        return;
      }
      const i = Math.min(Math.floor((t - B0) * 12 + 1e-6), UE.length - 1), y = Math.min(Math.floor(t), RES_END);
      bars.forEach((b, j) => b.setAttribute('opacity', B0 + j <= Math.floor(t) ? 1 : 0.13));
      dot.setAttribute('cy', YU(UE[i])); dot.setAttribute('fill', '#f0a15a');
      valsEl.innerHTML = late ? '<span class="vn">Chart ends in October 1938, at 164,000 unemployed</span>'
        : `<span class="vu">Unemployed <b>${UE[i] >= 1000 ? (UE[i] / 1000).toFixed(1) + ' million' : UE[i] + ',000'}</b> <span class="vn">${monthOf(B0, i)}</span></span>`
        + `<span class="vr">Reserves <b>RM ${RES[y - B0] >= 1000 ? (RES[y - B0] / 1000).toFixed(1) + 'bn' : RES[y - B0] + 'm'}</b> <span class="vn">${y} average</span></span>`;
      keyEl.textContent = 'Official figures. From 1933 the regime flattered the unemployment count, partly by leaving out people on work schemes.';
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

  /* ---------------- the foreign-currency squeeze ----------------
     1933 baseline per the source video: exports 4.8, imports 4.2, debt service 1.0 (billion RM a year).
     Recovery and rearmament add imports; tools cut outflows or add exports. Round-number assumptions. */
  const bpR = $('bpR'), bpA = $('bpA'), bpTools = $('bpTools'), bpOut = $('bpOut');
  if (bpR && bpOut) {
    const on = { def: false, imp: false, exp: false };
    const draw = () => {
      const r = +bpR.value / 100, a = +bpA.value / 100;
      $('bpRv').textContent = Math.round(r * 100) + '%'; $('bpAv').textContent = Math.round(a * 100) + '%';
      let exp = 4.8 + (on.exp ? 0.5 : 0);
      let imp = 4.2 + r * 1.2 + a * 1.0;
      if (on.imp) imp -= Math.min(1.4, r * 1.2 + 0.4); // licences squeeze civilian imports first
      const debt = on.def ? 0.3 : 1.0;
      const net = exp - imp - debt;
      const max = 7;
      const bar = (v, c) => `<i style="width:${(Math.max(v, 0) / max * 100).toFixed(1)}%;background:${c}"></i>`;
      bpOut.innerHTML = `
        <div class="bp-r"><span class="bp-l">Money in: exports</span><span class="bp-b">${bar(exp, '#2f7a4a')}</span><b>${exp.toFixed(1)}</b></div>
        <div class="bp-r"><span class="bp-l">Money out: imports</span><span class="bp-b">${bar(imp, '#c2412d')}</span><b>${imp.toFixed(1)}</b></div>
        <div class="bp-r"><span class="bp-l">Money out: foreign debt</span><span class="bp-b">${bar(debt, '#a3141f')}</span><b>${debt.toFixed(1)}</b></div>
        <div class="bp-net ${net < -0.05 ? 'dn' : 'up'}"><span>Each year the Reichsbank’s reserves ${net < -0.05 ? 'lose' : 'gain'}</span><b>${net < -0.05 ? '−' : '+'}${Math.abs(net).toFixed(1)} billion RM</b></div>
        <p class="bp-why">${net < -0.05
          ? (r + a > 0 ? 'Recovery and rearmament both pull in imports, so the drain grows. With reserves already scraping the bottom, a drain like this would halt the imports industry needs within months.' : 'This is roughly where Schacht started in 1933: a steady drain, with reserves already low.') + (Object.values(on).some(Boolean) ? ' Switch on more tools to close the gap.' : ' Try the tools.')
          : 'The books balance, but only because the state now decides what may be imported, which debts are paid and which exports are subsidised. The cost has moved into shortages and controls.'}</p>`;
    };
    [bpR, bpA].forEach((x) => x.addEventListener('input', draw));
    bpTools.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      on[b.dataset.t] = !on[b.dataset.t]; b.setAttribute('aria-pressed', String(on[b.dataset.t])); draw();
    });
    draw();
  }

  /* ---------------- Mefo bill stepper ---------------- */
  const mfTabs = $('mfTabs'), mfFlow = $('mfFlow'), mfWhy = $('mfWhy');
  if (mfTabs && mfFlow) {
    const NODES = [['gov', 'Reich government', 'Wants tanks, can’t show the cost'], ['mefo', 'Mefo', 'Shell company, almost no capital'], ['firm', 'Arms maker', 'e.g. Krupp, Rheinmetall'], ['bank', 'Banks and firms', 'Hold the bills for interest'], ['rb', 'Reichsbank', 'Promises to buy any bill']];
    const STEPS = [
      { t: '1. The order', on: ['gov', 'firm'], arrows: [['gov', 'firm', 'orders tanks']], why: 'The armed forces order weapons from industry, as any government would. The difference is in how the bill is settled.' },
      { t: '2. The IOU', on: ['firm', 'mefo'], arrows: [['firm', 'mefo', 'draws a bill'], ['mefo', 'firm', 'accepts it']], why: 'Instead of cash from the budget, the maker is paid with a bill of exchange accepted by Mefo, a company that exists only on paper. Nothing appears in the government’s accounts.' },
      { t: '3. The guarantee', on: ['firm', 'bank', 'rb'], arrows: [['firm', 'bank', 'passes the bill on'], ['rb', 'bank', 'will buy it for cash']], why: 'The maker can pass the bill to its bank or suppliers, or sell it to the Reichsbank, which has promised to take it at any time. That promise is what makes the bill as good as money.' },
      { t: '4. The result', on: ['gov', 'mefo', 'firm', 'bank', 'rb'], arrows: [['gov', 'rb', 'hidden borrowing']], why: 'In effect the government borrowed from the central bank and the banking system without a trace in the budget. Because the bills paid about 4% interest, most stayed in banks’ and firms’ drawers instead of turning into new cash, which helped keep inflation down. About 12 billion Reichsmarks were outstanding by 1938.' }
    ];
    mfTabs.innerHTML = STEPS.map((s, i) => `<button type="button" role="tab" data-i="${i}" aria-pressed="${i === 0}">${s.t}</button>`).join('');
    const show = (i) => {
      const s = STEPS[i];
      mfTabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
      mfFlow.innerHTML = NODES.map(([id, n, d]) => `<div class="mf-n mf-${id}${s.on.includes(id) ? ' on' : ''}"><b>${n}</b><span>${d}</span></div>`).join('') +
        `<ul class="mf-arrows">${s.arrows.map(([f, t, l]) => `<li><b>${NODES.find((n) => n[0] === f)[1]}</b> → <b>${NODES.find((n) => n[0] === t)[1]}</b>: ${esc(l)}</li>`).join('')}</ul>`;
      mfWhy.textContent = s.why;
    };
    mfTabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
    show(0);
  }

  /* ---------------- the toolkit ---------------- */
  const grid = $('tkGrid'), card = $('tkCard');
  if (grid && card) {
    const TOOLS = [
      { n: 'Hidden deficit spending', p: 'Jobs and an army, without a visible budget', did: 'Borrowed through Mefo bills and other credit to fund rearmament off the books.', cost: 'Built up a hidden debt and an economy run for the military; once slack was gone, more spending pushed toward inflation.' },
      { n: 'Wage controls', p: 'Stop full employment raising wages', did: 'Independent trade unions were abolished in 1933 and replaced by the Nazi German Labour Front; state-appointed “trustees of labour” set pay.', cost: 'Workers got jobs but little of the boom: real wages barely rose while hours grew.' },
      { n: 'Price controls', p: 'Stop rising demand raising prices', did: 'Caps on prices were added sector by sector as they spiked, then a general price freeze from late 1936.', cost: 'When prices can’t rise to match demand, goods run short instead: queues, rationing by shopkeepers and poor-quality substitutes.' },
      { n: 'Quotas', p: 'Get scarce materials to the right industries', did: 'Bureaucrats allocated steel, coal and other raw materials, favouring armaments over civilian uses.', cost: 'Civilian industries such as construction were starved; the state, not prices, decided who could produce.' },
      { n: 'Selective debt default', p: 'Stop foreign-currency leaking out to creditors', did: 'From mid-1934 transfers on most foreign debt were suspended, then partly resumed for Britain, the Netherlands and Switzerland in return for trade deals; American creditors lost out.', cost: 'Germany was shut out of foreign credit and faced trade retaliation.' },
      { n: 'Import licences', p: 'Decide which imports get foreign currency', did: 'Under the 1934 “New Plan”, importers needed approval from state boards for foreign currency; trade shifted to barter-like clearing deals, especially with south-eastern Europe.', cost: 'A huge bureaucracy, and consumer imports such as cotton, wool and coffee squeezed in favour of war materials.' },
      { n: 'Export subsidies', p: 'Earn foreign currency without devaluing', did: 'Rather than devalue the Reichsmark after Britain and the US let their currencies fall, the state subsidised exporters, funded partly by a levy on industry.', cost: 'Expensive, and a way of avoiding the adjustment a cheaper currency would have made.' },
      { n: 'Capital controls on emigrants', p: 'Stop people taking wealth abroad', did: 'The Reich Flight Tax and blocked accounts let emigrants leave but not their money, aimed above all at Jewish Germans.', cost: 'Confiscation dressed as currency policy: it stripped emigrants of most of their wealth and left many trapped in a country that would murder them.' }
    ];
    grid.innerHTML = TOOLS.map((t, i) => `<button type="button" class="tk-b" data-i="${i}" aria-pressed="${i === 0}"><span>${i + 1}</span>${t.n}</button>`).join('');
    const show = (i) => {
      const t = TOOLS[i];
      grid.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
      card.innerHTML = `<h4>${i + 1}. ${t.n}</h4><p class="tk-p">${t.p}</p><dl><dt>What it did</dt><dd>${t.did}</dd><dt>Where the cost went</dt><dd class="cost">${t.cost}</dd></dl>`;
    };
    grid.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
    show(0);
  }
})();
