/* Degree-pay explainer, Part 5: Australia's 2025 Graduate Outcomes Survey (QILT), domestic undergraduates by
   45 study areas, as a map like Part 2. Rows: [study area, page faculty group, full-time employment % 2025,
   median annual full-time salary A$ 2025, the same two for 2024]. Copied from the GOS 2025 National Report
   Tables (sheets EMP_UG_ALL_2Y_AREA45 and SAL_UG_ALL_2Y_AREA_E315); the group is this page's colour, chosen by hand.
   Pay can be shown in A$ a year, S$ a month at MAS's 2025 average rate, or S$ a month in hand after each
   country's income tax (and Singapore's employee CPF). Uses helpers from degree-pay.js. */
(function () {
  const svg = document.getElementById('auSvg'), stage = document.getElementById('auStage');
  if (!svg || !stage) return;
  const AU = [["Agriculture and forestry","Science",88.0,75200,85.1,72000],["Architecture and urban environments","Design & Built Environment",63.6,70000,57.5,66800],["Building and construction","Design & Built Environment",88.9,83500,84.5,81600],["Environmental studies","Science",73.2,75000,70.0,70000],["Accounting","Business & Accountancy",89.0,71000,86.7,70000],["Banking and finance","Business & Accountancy",79.8,76000,82.0,75000],["Business management","Business & Accountancy",78.3,73400,76.1,72000],["Economics","Humanities & Social Sciences",73.1,78000,78.9,75000],["Sales and marketing","Business & Accountancy",73.0,70000,72.0,68000],["Management and commerce - other","Business & Accountancy",81.1,75000,81.4,73000],["Communication, media and journalism","Humanities & Social Sciences",59.0,65700,58.5,65500],["Computing and information systems","Computing & Data",65.2,80000,67.8,75100],["Art and design","Arts & Music",51.2,62700,47.8,62600],["Music and performing arts","Arts & Music",57.8,65000,50.1,63000],["Dentistry","Health & Medicine",84.6,103100,85.6,103300],["Engineering - aerospace","Engineering",71.8,78300,73.7,76500],["Engineering - civil","Engineering",86.8,81000,89.3,77500],["Engineering - electrical and electronic","Engineering",85.1,83500,86.4,80500],["Engineering - mechanical","Engineering",85.5,83500,84.9,77800],["Engineering - process and resources","Engineering",87.6,90000,91.4,84500],["Engineering - other","Engineering",82.9,83000,85.3,80000],["Health services and support","Health & Medicine",78.7,77000,76.2,73800],["Public health","Health & Medicine",76.3,80000,71.1,77800],["Humanities, history and geography","Humanities & Social Sciences",67.6,75000,65.9,73100],["Language and literature","Humanities & Social Sciences",68.1,80000,63.7,75000],["Political science","Humanities & Social Sciences",69.5,75000,72.0,73000],["Justice studies and policing","Law",76.6,80000,73.5,82500],["Law","Law",83.7,80000,80.5,75300],["Medicine","Health & Medicine",93.6,86100,91.3,87000],["Nursing","Health & Medicine",80.8,75100,85.5,72000],["Pharmacy","Health & Medicine",96.4,62600,91.4,59500],["Psychology","Humanities & Social Sciences",70.0,75500,65.7,75300],["Occupational therapy","Health & Medicine",95.9,76500,95.3,75000],["Physiotherapy","Health & Medicine",91.6,73800,94.3,73400],["Biological sciences","Science",60.9,67800,57.5,65400],["Mathematics","Science",66.4,82000,74.2,77000],["Medical sciences and technology","Science",66.1,70000,63.0,69100],["Natural and physical sciences","Science",66.4,76000,65.5,75000],["Social work","Humanities & Social Sciences",79.6,85300,77.3,82000],["Teacher education - early childhood","Education & Sport",83.3,78300,87.5,77000],["Teacher education - primary and secondary","Education & Sport",87.9,83500,88.3,80000],["Teacher education - other","Education & Sport",86.0,83800,82.9,80000],["Sport and recreation","Education & Sport",72.7,65100,62.9,62600],["Tourism, hospitality and personal services","Business & Accountancy",84.3,72500,78.0,65100],["Veterinary science","Health & Medicine",85.6,75000,85.2,70000]];
  const TOTAL = { ft: 75.4, sal: 77000 }, SG_MID = 4600, FX = 0.8427; // S$ per A$, 2025 average
  // S$ per A$ at purchasing power parity: World Bank 2025 conversion factors for household consumption,
  // Singapore 1.0238 and Australia 1.4646 local currency per international dollar. A$1 spent in Australia
  // buys about what S$0.699 buys in Singapore.
  const PPPX = 1.0238 / 1.4646;
  const SHORT = {
    'Architecture and urban environments': 'Architecture', 'Building and construction': 'Building',
    'Management and commerce - other': 'Commerce (other)', 'Communication, media and journalism': 'Communication',
    'Computing and information systems': 'Computing', 'Music and performing arts': 'Music & performing',
    'Engineering - aerospace': 'Aerospace eng.', 'Engineering - civil': 'Civil eng.', 'Engineering - electrical and electronic': 'Electrical eng.',
    'Engineering - mechanical': 'Mechanical eng.', 'Engineering - process and resources': 'Process & resources eng.', 'Engineering - other': 'Engineering (other)',
    'Health services and support': 'Health services', 'Humanities, history and geography': 'Humanities', 'Language and literature': 'Languages',
    'Justice studies and policing': 'Justice & policing', 'Occupational therapy': 'Occupational therapy', 'Biological sciences': 'Biology',
    'Medical sciences and technology': 'Medical science', 'Natural and physical sciences': 'Physical sciences',
    'Teacher education - early childhood': 'Teaching (early years)', 'Teacher education - primary and secondary': 'Teaching (schools)',
    'Teacher education - other': 'Teaching (other)', 'Tourism, hospitality and personal services': 'Tourism & hospitality',
    'Agriculture and forestry': 'Agriculture', 'Environmental studies': 'Environment', 'Sales and marketing': 'Marketing', 'Banking and finance': 'Banking & finance'
  };
  const rows = AU.map(([n, g, ft, sal, ft0, sal0], i) => ({ i, n, g, ft, sal, ft0, sal0, s: SHORT[n] || n }));
  const S = { unit: 'au', labels: true, hi: null };
  const tip = document.getElementById('auTip'), legend = document.getElementById('auLegend'), readout = document.getElementById('auRead');
  const XMIN = 45, XMAX = 100, AMIN = 55000, AMAX = 107000;
  let W = 0, H = 0, M, narrow = false, gAxis, gLines, gDots, gLab, gTop;
  const nodes = [];
  // Take-home pay, before anything else comes out (student loans, insurance). Australia, 2024-25 resident
  // rates (the survey ran Nov 2024 to May 2025): tax-free to A$18,200, 16% to A$45,000, 30% to A$135,000,
  // 37% to A$190,000, then 45%; less the low income tax offset; plus the 2% Medicare levy. Super is paid by
  // the employer on top of salary, so nothing comes off for it.
  const auNet = (a) => {
    const band = (lo, hi, r) => Math.max(0, Math.min(a, hi) - lo) * r;
    const tax = band(18200, 45000, 0.16) + band(45000, 135000, 0.30) + band(135000, 190000, 0.37) + band(190000, Infinity, 0.45);
    const lito = a <= 37500 ? 700 : a <= 45000 ? 700 - (a - 37500) * 0.05 : a <= 66667 ? 325 - (a - 45000) * 0.015 : 0;
    return a - Math.max(0, tax - lito) - a * 0.02;
  };
  // Singapore, a citizen aged 55 or under: 20% employee CPF (on pay up to the S$7,400 monthly ceiling) goes
  // to the graduate's own CPF account, and is relieved from tax; S$1,000 earned income relief; IRAS rates
  // from YA2024. The survey's gross pay includes the employee's CPF, not the employer's 17%.
  const sgNet = (m) => {
    const cpf = Math.min(m, 7400) * 0.2 * 12, ci = Math.max(0, m * 12 - cpf - 1000);
    const B = [[20000, 0], [30000, 0.02], [40000, 0.035], [80000, 0.07], [120000, 0.115], [160000, 0.15], [200000, 0.18], [Infinity, 0.19]];
    let tax = 0, lo = 0;
    B.forEach(([hi, r]) => { tax += Math.max(0, Math.min(ci, hi) - lo) * r; lo = hi; });
    return (m * 12 - cpf - tax) / 12;
  };
  const inHand = () => S.unit === 'net' || S.unit === 'ppp';
  const val = (a) => (S.unit === 'au' ? a : S.unit === 'sg' ? a * FX / 12 : auNet(a) * (S.unit === 'ppp' ? PPPX : FX) / 12);
  const money = (a) => (S.unit === 'au' ? 'A$' + Math.round(a).toLocaleString('en-GB') + ' a year'
    : sgd(val(a)) + (S.unit === 'net' ? ' a month in hand' : S.unit === 'ppp' ? ' a month in hand, at Singapore prices' : ' a month'));
  const xs = (v) => M.l + (v - XMIN) / (XMAX - XMIN) * (W - M.l - M.r);
  // placed by the value shown, so in the take-home view the spacing follows the tax bands
  const yv = (v) => M.t + (val(AMAX) - v) / (val(AMAX) - val(AMIN)) * (H - M.t - M.b);
  const ys = (a) => yv(val(a));
  const hiOn = (d) => !S.hi || d.g === S.hi;

  function draw() {
    W = stage.clientWidth || 680; narrow = W < 560;
    H = narrow ? Math.round(W * 1.2) : Math.round(Math.min(W * 0.66, 560));
    M = narrow ? { l: 42, r: 10, t: 12, b: 34 } : { l: 70, r: 16, t: 14, b: 40 };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.innerHTML = ''; nodes.length = 0;
    gAxis = mk('g', {}, svg); gLines = mk('g', {}, svg); gDots = mk('g', {}, svg); gLab = mk('g', {}, svg);
    const fs = narrow ? 10 : 11;
    // pay gridlines at round values of whichever unit is shown
    const ticks = S.unit === 'au' ? [60000, 70000, 80000, 90000, 100000].map((v) => [v, narrow ? (v / 1000) + 'k' : 'A$' + (v / 1000) + 'k'])
      : [2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000, 6500, 7000, 7500].map((v) => [v, narrow ? (v / 1000) + 'k' : sgd(v)]);
    ticks.filter(([v]) => v >= val(AMIN) && v <= val(AMAX)).forEach(([v, t]) => {
      const y = yv(v);
      mk('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, M.l - 6, y + 3.5, t, { 'text-anchor': 'end', 'font-size': fs, fill: '#8a8578' });
    });
    for (let v = 50; v <= 100; v += 10) {
      const x = xs(v);
      mk('line', { x1: x, x2: x, y1: M.t, y2: H - M.b, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, x, H - M.b + 15, v + '%', { 'text-anchor': 'middle', 'font-size': fs, fill: '#8a8578' });
    }
    say(gAxis, (M.l + W - M.r) / 2, H - 4, 'Graduates in full-time work (35+ hours a week) →', { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600 });
    if (!narrow) {
      const cy = (M.t + H - M.b) / 2;
      say(gAxis, 12, cy, { au: 'Median annual salary, A$ →', sg: 'Median pay, S$ a month →', net: 'Median take-home pay, S$ a month →', ppp: 'Take-home pay at Singapore prices, S$ →' }[S.unit], { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600, transform: `rotate(-90 12 ${cy})` });
    }
    // Australia's all-fields figures, and in S$ mode Singapore's middle graduate from Part 2 for scale
    const x = xs(TOTAL.ft), y = ys(TOTAL.sal);
    mk('line', { x1: x, x2: x, y1: M.t, y2: H - M.b, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    mk('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    // the lines' values sit above the dots, with a white halo, so a dot never cuts through them
    const halo = { 'font-size': 10.5, 'font-weight': 700, stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', 'stroke-linejoin': 'round' };
    const notes = [[x + 4, M.t + 12, pct(TOTAL.ft), '#333'],
      [M.l + 4, y - 5, (S.unit === 'au' ? 'A$77,000' : sgd(val(TOTAL.sal))) + (narrow ? ' · Australia' : ' · all of Australia'), '#333']];
    if (S.unit !== 'au') {
      // Singapore's middle graduate from Part 2, gross or after CPF and tax, for scale
      const sv = inHand() ? sgNet(SG_MID) : SG_MID, ys0 = yv(sv);
      mk('line', { x1: M.l, x2: W - M.r, y1: ys0, y2: ys0, stroke: '#b8892b', 'stroke-dasharray': '2 3', 'stroke-width': 1.6 }, gLines);
      // the higher line takes the label above it, the lower one the label below, so the labels keep the
      // lines' order (at Singapore prices, Singapore's line sits just above Australia's)
      const sgUp = ys0 < y;
      if (sgUp) notes[1][1] = y + 13;
      notes.push([M.l + 4, sgUp ? ys0 - 5 : ys0 + 13, sgd(sv) + (narrow ? ' · Singapore' : ' · Singapore (Part 2)'), '#8a6414']);
    }
    gTop = mk('g', {}, svg);
    svg.appendChild(gLab);
    notes.forEach(([tx, ty, t, c]) => say(gTop, tx, ty, t, Object.assign({ fill: c }, halo)));
    rows.forEach((d) => {
      const n = { d, x: xs(d.ft), y: ys(d.sal), r: narrow ? 5 : 6.5 };
      const g = mk('g', { class: 'b', tabindex: 0, role: 'button', 'aria-label': `${d.n}: ${pct(d.ft)} in full-time work, median ${money(d.sal)}` }, gDots);
      mk('circle', { cx: n.x, cy: n.y, r: 13, fill: 'transparent' }, g);
      mk('circle', { cx: n.x, cy: n.y, r: n.r, fill: GCOL[d.g], 'fill-opacity': 0.85, stroke: '#fff', 'stroke-width': 1 }, g);
      g.style.opacity = hiOn(d) ? 1 : 0.15;
      n.g = g; nodes.push(n);
      g.addEventListener('mouseenter', () => showTip(n)); g.addEventListener('mouseleave', () => (tip.hidden = true));
      g.addEventListener('focus', () => showTip(n)); g.addEventListener('blur', () => (tip.hidden = true));
      const hl = () => { S.hi = S.hi === d.g ? null : d.g; draw(); };
      g.addEventListener('click', hl);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hl(); } });
    });
    drawLabels(); legendDraw(); readoutDraw();
  }

  // greedy labels, biggest pay gap from the middle first, so the outliers get named before the crowd
  function drawLabels() {
    gLab.innerHTML = '';
    if (!S.labels) return;
    const fs = narrow ? 9.5 : 10.5;
    const bb = (t) => { const b = t.getBBox(); return { x: b.x - 1, y: b.y - 1, w: b.width + 2, h: b.height + 2 }; };
    const placed = [...gTop.querySelectorAll('text')].map(bb);
    const live = nodes.filter((n) => hiOn(n.d));
    const dots = live.map((n) => ({ n, x: n.x - n.r, y: n.y - n.r, w: 2 * n.r, h: 2 * n.r }));
    const over = (b, p) => b.x < p.x + p.w && b.x + b.w > p.x && b.y < p.y + p.h && b.y + b.h > p.y;
    const hit = (b, own) => placed.some((p) => over(b, p)) || dots.some((p) => p.n !== own && over(b, p));
    const inside = (b) => b.x >= M.l && b.x + b.w <= W - M.r + 2 && b.y >= M.t && b.y + b.h <= H - M.b;
    const far = (n) => Math.hypot((n.d.ft - TOTAL.ft) / 10, (n.d.sal - TOTAL.sal) / 8000);
    [...live].sort((a, b) => far(b) - far(a)).forEach((n) => {
      const probe = say(gLab, 0, 0, n.d.s, { class: 'lbl sm' }), w = probe.getComputedTextLength() + 2;
      probe.remove();
      const o = [
        [n.x + n.r + 3, n.y + fs * 0.35, 'start', n.x + n.r + 3],
        [n.x - n.r - 3, n.y + fs * 0.35, 'end', n.x - n.r - 3 - w],
        [n.x, n.y - n.r - 4, 'middle', n.x - w / 2],
        [n.x, n.y + n.r + fs + 1, 'middle', n.x - w / 2]
      ].map(([tx, ty, anchor, bx]) => ({ tx, ty, anchor, box: { x: bx, y: ty - fs + 1, w, h: fs + 2 } }))
        .find((c) => inside(c.box) && !hit(c.box, n));
      if (!o) return;
      placed.push(o.box);
      say(gLab, o.tx, o.ty, n.d.s, { class: 'lbl sm', 'text-anchor': o.anchor });
    });
  }

  function legendDraw() {
    legend.innerHTML = '';
    GROUPS.filter(([g]) => rows.some((d) => d.g === g)).forEach(([g, c]) => {
      const b = document.createElement('button'), on = S.hi === g;
      b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.innerHTML = `<i style="background:${c}"></i>${esc(g)}`;
      b.addEventListener('click', () => { S.hi = on ? null : g; draw(); });
      legend.appendChild(b);
    });
  }

  function readoutDraw() {
    const ds = rows.filter(hiOn), top = [...ds].sort((a, b) => b.sal - a.sal)[0], low = [...ds].sort((a, b) => a.sal - b.sal)[0];
    readout.innerHTML = (S.hi ? `<b>${esc(S.hi)}</b>: ${ds.length} study areas. ` : `<b>45 study areas.</b> `) +
      `Highest median: ${esc(top.n.toLowerCase())}, ${money(top.sal)}. Lowest: ${esc(low.n.toLowerCase())}, ${money(low.sal)}.` +
      (S.unit === 'sg' ? ` At S$${FX} to the Australian dollar, Australia's all-fields median of A$77,000 a year is about <b>${sgd(val(TOTAL.sal))}</b> a month, against Singapore's S$4,600.` : '') +
      (S.unit === 'ppp' ? ` Adjusted for prices, A$1 spent in Australia buys about what S$${PPPX.toFixed(3)} buys in Singapore. On that basis Australia's all-fields median leaves about <b>${sgd(val(TOTAL.sal))}</b> a month after tax, against <b>${sgd(sgNet(SG_MID))}</b> in hand for Singapore's S$4,600, before counting the graduate's S$920 of CPF.` : '') +
      (S.unit === 'net' ? ` After income tax and the Medicare levy, Australia's all-fields median leaves about <b>${sgd(val(TOTAL.sal))}</b> a month. Singapore's S$4,600 leaves about <b>${sgd(sgNet(SG_MID))}</b> after 20% CPF and income tax, but the ${sgd(SG_MID * 0.2)} of CPF is still the graduate's, saved in their CPF account.` : '');
  }

  function showTip(n) {
    const d = n.d, dp = d.sal - d.sal0;
    tip.innerHTML = `<span class="u">${esc(d.g)}</span><b>${esc(d.n)}</b><br>` +
      `Full-time work: <b>${pct(d.ft)}</b><br>Median salary: <b>${money(d.sal)}</b>` +
      (S.unit === 'au' ? ` <span class="nt">(about ${sgd(d.sal * FX / 12)} a month, ${sgd(auNet(d.sal) * FX / 12)} after tax)</span>` : '') +
      (inHand() ? ` <span class="nt">(A$${d.sal.toLocaleString('en-GB')} a year before tax)</span>` : '') +
      // employment isn't compared with 2024: QILT redefined the labour force in 2025, lifting rates 3.5-4.5 points
      `<span class="nt">2024 median: A$${d.sal0.toLocaleString('en-GB')} (${dp >= 0 ? '+' : '−'}A$${Math.abs(dp).toLocaleString('en-GB')})</span>`;
    tip.hidden = false;
    const sc = stage.clientWidth / W, tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = n.x * sc + n.r + 10, top = n.y * sc - th / 2;
    if (left + tw > stage.clientWidth) left = n.x * sc - n.r - 10 - tw;
    tip.style.left = Math.max(0, left) + 'px';
    tip.style.top = Math.max(0, Math.min(top, stage.clientHeight - th)) + 'px';
  }

  seg('auPaySeg', (v) => { S.unit = v; draw(); });
  seg('auLabSeg', (v) => { S.labels = v === 'on'; drawLabels(); });
  draw();
  let rw = W;
  new ResizeObserver(() => { if (Math.abs(stage.clientWidth - rw) > 4) { rw = stage.clientWidth; draw(); } }).observe(stage);
})();
