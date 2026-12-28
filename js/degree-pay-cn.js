/* Degree-pay explainer, Part 6: China's MyCOS undergraduate outcomes, class of 2024, as a map like Part 2.
   The source data contain the union of MyCOS 2025 Table 2-8 (outcome rates for the 50 majors with the most
   graduates) and Table 4-7 (the 50 highest-income majors), or 83 majors. The chart
   shows 17 matched majors by default, with an optional rough-estimate view of all 83. Rows:
   [English name, Chinese name, this page's faculty-group colour, outcome implementation rate %, average
   monthly income RMB, flags]. Flags: 'r' = the rate is a field (学科门类) average because the major was not
   in the rate top-50; 'i' = the income is a field average for the same reason; '' = both are the major's own
   published figure. Only 17 majors appear in both top-50 tables. In the 83-major view, the other 66 dots use
   a published broad-field average for their missing measure and are drawn hollow as rough estimates.
   The x-axis is MyCOS's 毕业去向落实率 (outcome implementation rate), which is broader than full-time work: it
   counts employed work, freelance, entrepreneurship, enlistment and postgraduate study. Pay can be shown in
   RMB a month, S$ a month at MAS's 2025 average rate, or S$ a month at Singapore prices (PPP). Uses helpers
   from degree-pay.js. */
(function () {
  const svg = document.getElementById('cnSvg'), stage = document.getElementById('cnStage');
  if (!svg || !stage) return;
  const CN = [
    ["Industrial Design", "工业设计", "Arts & Music", 83.8, 6441, "r"],
    ["Product Design", "产品设计", "Arts & Music", 87.2, 5735, "i"],
    ["Broadcast & TV Directing", "广播电视编导", "Arts & Music", 81.3, 5735, "i"],
    ["Digital Media Arts", "数字媒体艺术", "Arts & Music", 87.5, 5735, "i"],
    ["Environmental Design", "环境设计", "Arts & Music", 84.6, 5735, "i"],
    ["Fine Arts", "美术学", "Arts & Music", 79.9, 5735, "i"],
    ["Visual Communication Design", "视觉传达设计", "Arts & Music", 86.3, 5735, "i"],
    ["Musicology", "音乐学", "Arts & Music", 82.9, 5735, "i"],
    ["Finance", "金融学", "Business & Accountancy", 82.7, 6480, ""],
    ["Public Finance", "财政学", "Business & Accountancy", 84.1, 6470, "r"],
    ["Economic Statistics", "经济统计学", "Business & Accountancy", 84.1, 6379, "r"],
    ["International Econ & Trade", "国际经济与贸易", "Business & Accountancy", 86.8, 6280, "i"],
    ["Economics", "经济学", "Business & Accountancy", 84.6, 6280, "i"],
    ["Physical Education", "体育教育", "Education & Sport", 87.9, 5085, "i"],
    ["Early Childhood Education", "学前教育", "Education & Sport", 86.6, 5085, "i"],
    ["Primary Education", "小学教育", "Education & Sport", 88.7, 5085, "i"],
    ["Information Security", "信息安全", "Engineering", 89.6, 7599, "r"],
    ["Microelectronics", "微电子科学与工程", "Engineering", 89.6, 7282, "r"],
    ["Electronic Science & Tech", "电子科学与技术", "Engineering", 89.6, 7215, "r"],
    ["Automation", "自动化", "Engineering", 94.5, 7108, ""],
    ["Software Engineering", "软件工程", "Engineering", 83.3, 7092, ""],
    ["Materials Forming & Control", "材料成型及控制工程", "Engineering", 89.6, 7077, "r"],
    ["Optoelectronic Info Eng.", "光电信息科学与工程", "Engineering", 89.6, 7076, "r"],
    ["Mechanical Design & Automation", "机械设计制造及其自动化", "Engineering", 94.7, 7051, ""],
    ["Data Science", "数据科学与大数据技术", "Engineering", 82.6, 7018, ""],
    ["Mechatronics", "机械电子工程", "Engineering", 95.3, 7018, ""],
    ["Electrical Eng. & Automation", "电气工程及其自动化", "Engineering", 95.7, 6971, ""],
    ["Internet of Things Eng.", "物联网工程", "Engineering", 82.7, 6970, ""],
    ["Measurement & Control", "测控技术与仪器", "Engineering", 89.6, 6936, "r"],
    ["Intelligent Science & Tech", "智能科学与技术", "Engineering", 89.6, 6924, "r"],
    ["Mechanical Engineering", "机械工程", "Engineering", 89.6, 6920, "r"],
    ["Energy & Power Engineering", "能源与动力工程", "Engineering", 89.6, 6879, "r"],
    ["Communication Engineering", "通信工程", "Engineering", 87.9, 6854, ""],
    ["Materials Science & Eng.", "材料科学与工程", "Engineering", 89.6, 6840, "r"],
    ["Electronic Info Eng.", "电子信息工程", "Engineering", 88.9, 6838, ""],
    ["Network Engineering", "网络工程", "Engineering", 82.6, 6820, ""],
    ["Vehicle Engineering", "车辆工程", "Engineering", 93.6, 6800, ""],
    ["Biomedical Engineering", "生物医学工程", "Engineering", 89.6, 6794, "r"],
    ["Computer Science", "计算机科学与技术", "Engineering", 82.0, 6793, ""],
    ["Industrial Engineering", "工业工程", "Engineering", 89.6, 6792, "r"],
    ["New Energy Engineering", "新能源科学与工程", "Engineering", 89.6, 6785, "r"],
    ["Safety Engineering", "安全工程", "Engineering", 89.6, 6742, "r"],
    ["Process Equipment & Control", "过程装备与控制工程", "Engineering", 89.6, 6742, "r"],
    ["Smart Manufacturing Eng.", "智能制造工程", "Engineering", 89.6, 6698, "r"],
    ["Mining Engineering", "采矿工程", "Engineering", 89.6, 6685, "r"],
    ["Transportation", "交通运输", "Engineering", 89.6, 6637, "r"],
    ["Logistics Engineering", "物流工程", "Engineering", 89.6, 6596, "r"],
    ["Artificial Intelligence", "人工智能", "Engineering", 89.6, 6575, "r"],
    ["Civil Engineering", "土木工程", "Engineering", 90.4, 6544, ""],
    ["Surveying & Mapping", "测绘工程", "Engineering", 89.6, 6536, "r"],
    ["Transport Engineering", "交通工程", "Engineering", 89.6, 6534, "r"],
    ["Robotics Engineering", "机器人工程", "Engineering", 89.6, 6523, "r"],
    ["Road, Bridge & River Crossing", "道路桥梁与渡河工程", "Engineering", 89.6, 6503, "r"],
    ["Chemical Engineering", "化学工程与工艺", "Engineering", 91.9, 6463, ""],
    ["Digital Media Technology", "数字媒体技术", "Engineering", 89.6, 6448, "r"],
    ["Water Supply & Drainage Eng.", "给排水科学与工程", "Engineering", 89.6, 6425, "r"],
    ["Polymer Materials & Eng.", "高分子材料与工程", "Engineering", 89.6, 6358, "r"],
    ["Law", "法学", "Law", 74.6, 5610, "i"],
    ["Business English", "商务英语", "Humanities & Social Sciences", 90.4, 5789, "i"],
    ["Journalism", "新闻学", "Humanities & Social Sciences", 86.1, 5789, "i"],
    ["Chinese Literature", "汉语言文学", "Humanities & Social Sciences", 81.4, 5789, "i"],
    ["English", "英语", "Humanities & Social Sciences", 85.5, 5789, "i"],
    ["Clinical Medicine", "临床医学", "Health & Medicine", 85.7, 5493, "i"],
    ["Nursing", "护理学", "Health & Medicine", 89.8, 5493, "i"],
    ["Pharmacy", "药学", "Health & Medicine", 87.6, 5493, "i"],
    ["Info Management & Systems", "信息管理与信息系统", "Business & Accountancy", 83.0, 6735, ""],
    ["Marketing", "市场营销", "Business & Accountancy", 87.8, 6363, ""],
    ["Human Resource Mgmt", "人力资源管理", "Business & Accountancy", 89.4, 6075, "i"],
    ["Accounting", "会计学", "Business & Accountancy", 86.0, 6075, "i"],
    ["Business Administration", "工商管理", "Business & Accountancy", 86.6, 6075, "i"],
    ["Engineering Management", "工程管理", "Business & Accountancy", 90.2, 6075, "i"],
    ["Construction Cost Mgmt", "工程造价", "Business & Accountancy", 89.0, 6075, "i"],
    ["Tourism Management", "旅游管理", "Business & Accountancy", 86.8, 6075, "i"],
    ["Logistics Management", "物流管理", "Business & Accountancy", 92.0, 6075, "i"],
    ["E-commerce", "电子商务", "Business & Accountancy", 88.6, 6075, "i"],
    ["Financial Management", "财务管理", "Business & Accountancy", 84.2, 6075, "i"],
    ["Electronic Info Science", "电子信息科学与技术", "Science", 86.6, 7058, "r"],
    ["Statistics", "统计学", "Science", 86.6, 6602, "r"],
    ["Materials Chemistry", "材料化学", "Science", 86.6, 6546, "r"],
    ["Chemistry", "化学", "Science", 88.6, 6115, "i"],
    ["Applied Chemistry", "应用化学", "Science", 89.9, 6115, "i"],
    ["Mathematics", "数学与应用数学", "Science", 88.3, 6115, "i"],
    ["Biological Sciences", "生物科学", "Science", 87.9, 6115, "i"],
  ];
  const NAT = { rate: 86.7, inc: 6199 }, SG_MID = 4600;
  // S$ per RMB. Exchange rate: MAS 2025 average, about S$0.1877 to the yuan (same source as the A$ rate).
  const FX = 0.1877;
  // Purchasing power parity: World Bank 2024 private-consumption conversion factors, China ~3.99 and
  // Singapore ~1.02 local currency per international dollar, so one yuan spent in China buys about what
  // S$0.256 buys in Singapore. Prices in China are lower, so the yuan is worth more in SG-price terms.
  const PPPX = 1.0238 / 3.99;
  const rows = CN.map(([en, zh, g, rate, inc, fl], i) => ({ i, en, zh, g, rate, inc, er: fl.includes('r'), ei: fl.includes('i') }));
  const S = { unit: 'rmb', labels: false, scope: 'matched', hi: null };
  const tip = document.getElementById('cnTip'), legend = document.getElementById('cnLegend'), readout = document.getElementById('cnRead'), sub = document.getElementById('cnSub');
  const XMIN = 72, XMAX = 100, RMIN = 4900, RMAX = 7800;
  let W = 0, H = 0, M, narrow = false, gAxis, gLines, gDots, gLab, gTop;
  const nodes = [];
  const val = (r) => (S.unit === 'rmb' ? r : r * (S.unit === 'ppp' ? PPPX : FX));
  const money = (r) => (S.unit === 'rmb' ? '\u00a5' + Math.round(r).toLocaleString('en-GB') + ' a month'
    : sgd(val(r)) + (S.unit === 'ppp' ? ' a month, at China prices' : ' a month'));
  const xs = (v) => M.l + (v - XMIN) / (XMAX - XMIN) * (W - M.l - M.r);
  const yv = (v) => M.t + (val(RMAX) - v) / (val(RMAX) - val(RMIN)) * (H - M.t - M.b);
  const ys = (r) => yv(val(r));
  const hiOn = (d) => !S.hi || d.g === S.hi;
  const shownRows = () => S.scope === 'matched' ? rows.filter((d) => !d.er && !d.ei) : rows;

  function draw() {
    W = stage.clientWidth || 680; narrow = W < 560;
    H = narrow ? Math.round(W * 1.2) : Math.round(Math.min(W * 0.66, 560));
    M = narrow ? { l: 44, r: 10, t: 12, b: 34 } : { l: 72, r: 16, t: 14, b: 40 };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.innerHTML = ''; nodes.length = 0;
    gAxis = mk('g', {}, svg); gLines = mk('g', {}, svg); gDots = mk('g', {}, svg); gLab = mk('g', {}, svg);
    const fs = narrow ? 10 : 11;
    const ticks = S.unit === 'rmb' ? [5000, 5500, 6000, 6500, 7000, 7500].map((v) => [v, narrow ? (v / 1000) + 'k' : '\u00a5' + v.toLocaleString('en-GB')])
      : [800, 1000, 1200, 1400, 1600, 1800, 2000].map((v) => [v, narrow ? (v / 1000).toFixed(1) + 'k' : sgd(v)]);
    ticks.filter(([v]) => v >= val(RMIN) && v <= val(RMAX)).forEach(([v, t]) => {
      const y = yv(v);
      mk('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, M.l - 6, y + 3.5, t, { 'text-anchor': 'end', 'font-size': fs, fill: '#8a8578' });
    });
    for (let v = 75; v <= 100; v += 5) {
      const x = xs(v);
      mk('line', { x1: x, x2: x, y1: M.t, y2: H - M.b, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, x, H - M.b + 15, v + '%', { 'text-anchor': 'middle', 'font-size': fs, fill: '#8a8578' });
    }
    say(gAxis, (M.l + W - M.r) / 2, H - 4, 'Outcome implementation rate (work, study, more) \u2192', { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600 });
    if (!narrow) {
      const cy = (M.t + H - M.b) / 2;
      say(gAxis, 12, cy, { rmb: 'Average monthly income, \u00a5 \u2192', sg: 'Monthly income, S$ \u2192', ppp: 'Monthly income at China prices, S$ \u2192' }[S.unit], { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600, transform: `rotate(-90 12 ${cy})` });
    }
    // China's all-undergraduate figures (the national row)
    const x = xs(NAT.rate), y = ys(NAT.inc);
    mk('line', { x1: x, x2: x, y1: M.t, y2: H - M.b, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    mk('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    const halo = { 'font-size': 10.5, 'font-weight': 700, stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke', 'stroke-linejoin': 'round' };
    const notes = [[x + 4, M.t + 12, pct(NAT.rate), '#333'],
      [M.l + 4, y - 5, money(NAT.inc) + (narrow ? ' \u00b7 China' : ' \u00b7 all of China'), '#333']];
    if (S.unit !== 'rmb') {
      const ys0 = yv(SG_MID);
      if (ys0 > M.t && ys0 < H - M.b) {
        mk('line', { x1: M.l, x2: W - M.r, y1: ys0, y2: ys0, stroke: '#b8892b', 'stroke-dasharray': '2 3', 'stroke-width': 1.6 }, gLines);
        const sgUp = ys0 < y;
        if (sgUp) notes[1][1] = y + 13;
        notes.push([M.l + 4, sgUp ? ys0 - 5 : ys0 + 13, sgd(SG_MID) + (narrow ? ' \u00b7 Singapore' : ' \u00b7 Singapore (Part 2)'), '#8a6414']);
      }
    }
    gTop = mk('g', {}, svg);
    svg.appendChild(gLab);
    notes.forEach(([tx, ty, t, c]) => say(gTop, tx, ty, t, Object.assign({ fill: c }, halo)));
    shownRows().forEach((d) => {
      const n = { d, x: xs(d.rate), y: ys(d.inc), r: narrow ? 5 : 6.5 };
      const est = d.er || d.ei;
      const g = mk('g', { class: 'b', tabindex: 0, role: 'button', 'aria-label': `${d.en}: ${pct(d.rate)} outcome rate, ${money(d.inc)}${est ? ', one figure a field estimate' : ''}` }, gDots);
      mk('circle', { cx: n.x, cy: n.y, r: 13, fill: 'transparent' }, g);
      mk('circle', { cx: n.x, cy: n.y, r: n.r, fill: est ? '#fff' : GCOL[d.g], 'fill-opacity': est ? 1 : 0.85, stroke: est ? GCOL[d.g] : '#fff', 'stroke-width': est ? 1.8 : 1, 'stroke-dasharray': est ? '2.5 2' : '0' }, g);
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
    const far = (n) => Math.hypot((n.d.rate - NAT.rate) / 6, (n.d.inc - NAT.inc) / 700);
    [...live].sort((a, b) => far(b) - far(a)).forEach((n) => {
      const probe = say(gLab, 0, 0, n.d.en, { class: 'lbl sm' }), w = probe.getComputedTextLength() + 2;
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
      say(gLab, o.tx, o.ty, n.d.en, { class: 'lbl sm', 'text-anchor': o.anchor });
    });
  }

  function legendDraw() {
    legend.innerHTML = '';
    const shown = shownRows();
    GROUPS.filter(([g]) => shown.some((d) => d.g === g)).forEach(([g, c]) => {
      const b = document.createElement('button'), on = S.hi === g;
      b.type = 'button'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.innerHTML = `<i style="background:${c}"></i>${esc(g)}`;
      b.addEventListener('click', () => { S.hi = on ? null : g; draw(); });
      legend.appendChild(b);
    });
  }

  function readoutDraw() {
    const shown = shownRows(), ds = shown.filter(hiOn), top = [...ds].sort((a, b) => b.inc - a.inc)[0], low = [...ds].sort((a, b) => a.inc - b.inc)[0];
    sub.textContent = S.scope === 'matched'
      ? 'Class of 2024 · 17 majors with both measures published · every dot the same size'
      : 'Class of 2024 · 83 majors across either top-50 table · hollow dots are rough field-based estimates';
    readout.innerHTML = (S.hi ? `<b>${esc(S.hi)}</b>: ${ds.length} of ${shown.length} majors. ` : `<b>${shown.length} majors shown.</b> `) +
      `Highest income: ${esc(top.en.toLowerCase())}, ${money(top.inc)}. Lowest: ${esc(low.en.toLowerCase())}, ${money(low.inc)}.` +
      (S.hi ? '' : S.scope === 'matched'
        ? ` These are the only majors published in both MyCOS top-50 tables; no field averages are used in this view.`
        : ` The ${shown.filter((d) => d.er || d.ei).length} hollow dots use a broad-field average for one missing measure and are rough estimates. Switch to “17 matched” for reported major-level pairs only.`) +
      (S.unit === 'sg' ? ` At S$${FX} to the yuan, China's all-undergraduate median of \u00a56,199 is about <b>${sgd(val(NAT.inc))}</b> a month, against Singapore's S$4,600.` : '') +
      (S.unit === 'ppp' ? ` Adjusted for prices, one yuan spent in China buys about what S$${PPPX.toFixed(3)} buys in Singapore, so the national \u00a56,199 is worth about <b>${sgd(val(NAT.inc))}</b> a month in Singapore terms. This is gross pay; neither figure takes anything off.` : '');
  }

  function showTip(n) {
    const d = n.d;
    tip.innerHTML = `<span class="u">${esc(d.g)}</span><b>${esc(d.en)} <span class="zh">${esc(d.zh)}</span></b><br>` +
      `Outcome rate: <b>${pct(d.rate)}</b>${d.er ? ' <span class="nt">(field average \u2014 not in the rate top-50)</span>' : ''}<br>` +
      `Average income: <b>${money(d.inc)}</b>${d.ei ? ' <span class="nt">(field average \u2014 not in the income top-50)</span>' : ''}` +
      (S.unit === 'rmb' ? ` <span class="nt">(about ${sgd(d.inc * FX)} a month, or ${sgd(d.inc * PPPX)} at China prices)</span>` : '');
    tip.hidden = false;
    const sc = stage.clientWidth / W, tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = n.x * sc + n.r + 10, top = n.y * sc - th / 2;
    if (left + tw > stage.clientWidth) left = n.x * sc - n.r - 10 - tw;
    tip.style.left = Math.max(0, left) + 'px';
    tip.style.top = Math.max(0, Math.min(top, stage.clientHeight - th)) + 'px';
  }

  seg('cnPaySeg', (v) => { S.unit = v; draw(); });
  seg('cnDataSeg', (v) => { S.scope = v; S.hi = null; draw(); });
  seg('cnLabSeg', (v) => { S.labels = v === 'on'; drawLabels(); });
  draw();
  let rw = W;
  new ResizeObserver(() => { if (Math.abs(stage.clientWidth - rw) > 4) { rw = stage.clientWidth; draw(); } }).observe(stage);
})();
