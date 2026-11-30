/* Degree-pay explainer, Part 4: the same bubble map, year by year (2019-2025), from js/degree-pay-history.js.
   Year slider and play button, pay as reported or in 2025 dollars (SingStat CPI), university filter, and a
   trail through every year for one picked programme. Uses the helpers and ROWS defined in degree-pay.js.
   Bubble size stays at each programme's 2025 estimate: the yearly tables don't give respondent counts. */
(function () {
  const H0 = window.DEGREE_PAY_HIST, svg = document.getElementById('timeSvg'), stage = document.getElementById('timeStage');
  if (!H0 || !svg || !stage) return;
  const YEARS = H0.years, LAST = YEARS.length - 1, CPI = H0.cpi;
  const slider = document.getElementById('timeYear'), playBtn = document.getElementById('timePlay');
  const yearOut = document.getElementById('timeYearOut'), tip = document.getElementById('timeTip');
  const readout = document.getElementById('timeRead'), pickBox = document.getElementById('timePick');
  const find = document.getElementById('timeFind');
  const S = { u: 'all', real: false, yi: LAST, pick: null };
  const rows = ROWS.filter((r) => H0.s[r.key]).map((r) => Object.assign({}, r, { pts: H0.s[r.key] }));
  const XMIN = 30, XMAX = 101, YMIN = 2500, YMAX = 7500;
  let W = 0, H = 0, M, narrow = false, gAxis, gYear, gLines, gTrail, gBub, gLab, stopTween = () => {}, timer = null;
  const nodes = new Map(); // key -> { g, c, x, y, r, o }

  const xs = (v) => M.l + (Math.max(v, XMIN) - XMIN) / (XMAX - XMIN) * (W - M.l - M.r);
  const ys = (v) => M.t + (YMAX - Math.max(YMIN, Math.min(YMAX, v))) / (YMAX - YMIN) * (H - M.t - M.b);
  const rad = (resp) => Math.max(narrow ? 2.5 : 3.5, (narrow ? 15 : 24) * Math.sqrt(resp / MAXRESP));
  const pay = (sal, yi) => (S.real ? sal * CPI[YEARS[LAST]] / CPI[YEARS[yi]] : sal);
  const at = (d, yi) => { const p = d.pts[yi]; return p ? { ft: p[0], sal: pay(p[1], yi), raw: p[1] } : null; };
  const shown = () => (S.u === 'all' ? rows : rows.filter((r) => r.u === S.u));
  const name = (d) => (S.u === 'all' ? d.u + ' ' + shortName(d) : shortName(d));

  function layout() {
    W = stage.clientWidth || 680; narrow = W < 560;
    H = narrow ? Math.round(W * 1.25) : Math.round(Math.min(W * 0.7, 600));
    M = narrow ? { l: 42, r: 10, t: 12, b: 34 } : { l: 70, r: 16, t: 14, b: 40 };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.innerHTML = '';
    nodes.clear();
    gAxis = mk('g', {}, svg); gYear = mk('g', {}, svg); gLines = mk('g', {}, svg);
    gTrail = mk('g', {}, svg); gBub = mk('g', {}, svg); gLab = mk('g', {}, svg);
    const fs = narrow ? 10 : 11;
    for (let v = 3000; v <= 7000; v += 1000) {
      const y = ys(v);
      mk('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, M.l - 6, y + 3.5, narrow ? (v / 1000) + 'k' : sgd(v), { 'text-anchor': 'end', 'font-size': fs, fill: '#8a8578' });
    }
    for (let v = 40; v <= 100; v += 10) {
      const x = xs(v);
      mk('line', { x1: x, x2: x, y1: M.t, y2: H - M.b, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, x, H - M.b + 15, v + '%', { 'text-anchor': 'middle', 'font-size': fs, fill: '#8a8578' });
    }
    say(gAxis, xs(XMIN), H - M.b + 15, '<30', { 'text-anchor': 'middle', 'font-size': fs - 1, fill: '#8a8578' });
    say(gAxis, (M.l + W - M.r) / 2, H - 4, 'Graduates in full-time permanent jobs →', { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600 });
    if (!narrow) {
      const cy = (M.t + H - M.b) / 2;
      say(gAxis, 12, cy, 'Median gross monthly pay →', { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600, transform: `rotate(-90 12 ${cy})` });
    }
    // the year, large and faint behind the bubbles
    say(gYear, W - M.r - 8, H - M.b - 12, '', { class: 'yr', 'text-anchor': 'end', 'font-size': narrow ? 56 : 96 });
    rows.forEach((d) => {
      const g = mk('g', { class: 'b', tabindex: -1, role: 'button' }, gBub);
      const c = mk('circle', { class: 'dot', r: 0, 'fill-opacity': 0.78, stroke: '#fff', 'stroke-width': 1 }, g);
      const n = { g, c, x: xs(75), y: ys(4600), r: rad(d.resp), o: 0, d };
      nodes.set(d.key, n);
      g.addEventListener('mouseenter', () => showTip(n));
      g.addEventListener('mouseleave', () => (tip.hidden = true));
      g.addEventListener('focus', () => showTip(n));
      g.addEventListener('blur', () => (tip.hidden = true));
      g.addEventListener('click', () => setPick(S.pick === d.key ? null : d.key));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPick(S.pick === d.key ? null : d.key); } });
    });
  }

  // Weighted middle graduate for one year, using each programme's 2025 respondent estimate as its weight
  function middle(yi) {
    const ds = shown().map((d) => Object.assign({ resp: d.resp }, at(d, yi))).filter((d) => d.ft != null);
    return ds.length ? [wmedian(ds, 'ft'), wmedian(ds, 'sal'), ds.length] : null;
  }

  function target(d) {
    const p = at(d, S.yi), on = p && (S.u === 'all' || d.u === S.u);
    return { x: p ? xs(p.ft) : null, y: p ? ys(p.sal) : null, o: on ? 1 : 0 };
  }

  function update(animate) {
    stopTween();
    gYear.firstChild.textContent = YEARS[S.yi];
    const from = new Map(), to = new Map();
    nodes.forEach((n, k) => {
      const t = target(n.d);
      from.set(k, { x: n.x, y: n.y, o: n.o });
      // a programme that appears this year grows in place; one that disappears fades where it was
      to.set(k, { x: t.x == null ? n.x : t.x, y: t.y == null ? n.y : t.y, o: t.o });
      n.c.setAttribute('fill', GCOL[n.d.g]);
      n.c.setAttribute('stroke-dasharray', '');
      n.g.setAttribute('tabindex', t.o ? 0 : -1);
      n.g.setAttribute('aria-hidden', t.o ? 'false' : 'true');
      const p = at(n.d, S.yi);
      if (p) n.g.setAttribute('aria-label', `${n.d.u} ${fullName(n.d)}, ${YEARS[S.yi]}: ${pct(p.ft)} in full-time permanent jobs, median ${sgd(p.sal)}`);
    });
    const dim = (n) => (S.pick && S.pick !== n.d.key ? 0.15 : 1);
    stopTween = tween(animate ? 650 : 0, (p) => {
      nodes.forEach((n, k) => {
        const a = from.get(k), b = to.get(k);
        n.x = lerp(a.x, b.x, p); n.y = lerp(a.y, b.y, p); n.o = lerp(a.o, b.o, p);
        n.c.setAttribute('cx', n.x); n.c.setAttribute('cy', n.y);
        n.c.setAttribute('r', n.r * n.o);
        n.g.style.opacity = n.o < 0.02 ? 0 : dim(n);
      });
    }, () => { drawLabels(); });
    drawLines();
    drawTrail();
    drawLabels();
    readoutDraw();
  }

  function drawLines() {
    gLines.innerHTML = '';
    const m = middle(S.yi); if (!m) return;
    const x = xs(m[0]), y = ys(m[1]);
    mk('line', { x1: x, x2: x, y1: M.t, y2: H - M.b, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    mk('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    say(gLines, x + 4, M.t + 12, pct(m[0]), { 'font-size': 10.5, 'font-weight': 700, fill: '#333' });
    say(gLines, M.l + 4, y - 5, sgd(m[1]), { 'font-size': 10.5, 'font-weight': 700, fill: '#333' });
  }

  function drawTrail() {
    gTrail.innerHTML = '';
    const d = S.pick && rows.find((r) => r.key === S.pick);
    if (!d) return;
    const pts = YEARS.map((y, i) => ({ i, p: at(d, i) })).filter((o) => o.p);
    // break the trail where a year is missing, so a gap isn't drawn as a straight change
    let path = '', prev = -2;
    pts.forEach(({ i, p }) => { path += (i === prev + 1 ? 'L' : 'M') + xs(p.ft).toFixed(1) + ',' + ys(p.sal).toFixed(1); prev = i; });
    mk('path', { d: path, fill: 'none', stroke: GCOL[d.g], 'stroke-width': 2, 'stroke-opacity': 0.7 }, gTrail);
    pts.forEach(({ i, p }) => {
      const cx = xs(p.ft), cy = ys(p.sal);
      mk('circle', { cx, cy, r: 3, fill: i === S.yi ? '#111' : '#fff', stroke: GCOL[d.g], 'stroke-width': 1.5 }, gTrail);
      if (i !== S.yi) say(gTrail, cx + 5, cy - 5, "'" + String(YEARS[i]).slice(2), { class: 'tyr' });
    });
  }

  function drawLabels() {
    gLab.innerHTML = '';
    const d = S.pick && rows.find((r) => r.key === S.pick);
    if (!d) return;
    const n = nodes.get(d.key), p = at(d, S.yi);
    if (!p) return;
    const right = n.x < W * 0.7;
    say(gLab, n.x + (right ? n.r + 6 : -n.r - 6), n.y + 4, name(d), { class: 'lbl', 'text-anchor': right ? 'start' : 'end' });
  }

  function showTip(n) {
    const d = n.d, p = at(d, S.yi);
    if (!p) return;
    tip.innerHTML = `<span class="u">${esc(d.u)} · ${YEARS[S.yi]}</span><b>${esc(fullName(d))}</b><br>` +
      `Full-time permanent: <b>${pct(p.ft)}</b><br>Median gross pay: <b>${sgd(p.sal)}</b>` +
      (S.real && Math.round(p.sal) !== p.raw ? ` <span class="nt">(${sgd(p.raw)} as reported)</span>` : '') +
      (H0.notes[d.key] ? `<span class="nt">${esc(H0.notes[d.key])}</span>` : '');
    tip.hidden = false;
    const sc = stage.clientWidth / W, tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = n.x * sc + n.r + 10, top = n.y * sc - th / 2;
    if (left + tw > stage.clientWidth) left = n.x * sc - n.r - 10 - tw;
    tip.style.left = Math.max(0, left) + 'px';
    tip.style.top = Math.max(0, Math.min(top, stage.clientHeight - th)) + 'px';
  }

  function readoutDraw() {
    const m = middle(S.yi), m0 = middle(0);
    if (!m) { readout.textContent = 'No programmes to show.'; return; }
    const unit = S.real ? ' in 2025 dollars' : '';
    let s = `<b>${YEARS[S.yi]}</b>: ${m[2]} programmes shown. The middle graduate (weighted) sat at <b>${pct(m[0])}</b> in full-time permanent jobs and <b>${sgd(m[1])}</b> a month${unit}.`;
    if (S.yi > 0 && m0) {
      const dp = m[1] - m0[1];
      s += ` Since 2019: ${dp >= 0 ? '+' : '−'}${sgd(Math.abs(dp))} in pay, ${m[0] - m0[0] >= 0 ? '+' : '−'}${pct(Math.abs(m[0] - m0[0]))} points in employment.`;
    }
    readout.innerHTML = s;
  }

  function pickDraw() {
    const d = S.pick && rows.find((r) => r.key === S.pick);
    if (!d) { pickBox.innerHTML = ''; return; }
    const cells = YEARS.map((y, i) => {
      const p = at(d, i);
      return `<tr${i === S.yi ? ' class="on"' : ''}><th scope="row">${y}</th><td>${p ? pct(p.ft) : '—'}</td><td>${p ? sgd(p.sal) : '—'}</td></tr>`;
    }).join('');
    pickBox.innerHTML = `<div class="dp-pick-h"><b>${esc(d.u)} ${esc(fullName(d))}</b> <button type="button" class="dp-x" aria-label="Clear the picked programme">Clear</button></div>` +
      (H0.notes[d.key] ? `<p class="nt">${esc(H0.notes[d.key])}</p>` : '') +
      `<table class="dp-ttbl"><thead><tr><th scope="col">Year</th><th scope="col">Full-time permanent</th><th scope="col">Median pay${S.real ? ' (2025 S$)' : ''}</th></tr></thead><tbody>${cells}</tbody></table>`;
    pickBox.querySelector('.dp-x').addEventListener('click', () => setPick(null));
  }

  function setPick(k) {
    S.pick = k;
    if (k) { const d = rows.find((r) => r.key === k); if (S.u !== 'all' && d.u !== S.u) setUni('all'); }
    if (!k && find) find.value = '';
    pickDraw(); update(false);
  }

  function setYear(yi, animate) {
    S.yi = yi; slider.value = YEARS[yi];
    slider.setAttribute('aria-valuetext', String(YEARS[yi]));
    yearOut.textContent = YEARS[yi];
    pickDraw(); update(animate);
  }

  function stop() { if (timer) { clearInterval(timer); timer = null; } playBtn.textContent = '▶ Play'; playBtn.setAttribute('aria-pressed', 'false'); }
  function play() {
    if (timer) { stop(); return; }
    if (S.yi === LAST) setYear(0, false);
    playBtn.textContent = '❚❚ Pause'; playBtn.setAttribute('aria-pressed', 'true');
    timer = setInterval(() => { if (S.yi >= LAST) { stop(); return; } setYear(S.yi + 1, true); }, reduced ? 1400 : 1100);
  }

  function setUni(u) {
    S.u = u;
    document.querySelectorAll('#timeUniSeg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === u ? 'true' : 'false'));
  }

  slider.min = YEARS[0]; slider.max = YEARS[LAST]; slider.step = 1;
  slider.addEventListener('input', () => { stop(); setYear(YEARS.indexOf(+slider.value), true); });
  playBtn.addEventListener('click', play);
  seg('timeUniSeg', (v) => { S.u = v; if (S.pick && v !== 'all' && !S.pick.startsWith(v + '|')) S.pick = null; pickDraw(); update(true); });
  seg('timePaySeg', (v) => { S.real = v === 'real'; pickDraw(); update(true); });

  // Find: every typed word must start a word in the programme's name, faculty or university
  const words = (s) => s.toLowerCase().replace(/[^a-z0-9&]+/g, ' ').trim().split(' ').filter(Boolean);
  const hay = new Map(rows.map((r) => [r.key, words([r.n, fullName(r), r.fam, r.fac, r.g, r.u].join(' '))]));
  if (find) find.addEventListener('input', () => {
    const qs = words(find.value);
    if (!qs.length) { if (S.pick) setPick(null); return; }
    const hits = rows.filter((r) => qs.every((q) => hay.get(r.key).some((w) => w.startsWith(q))));
    if (hits.length === 1 || (hits.length && hits.every((h) => h.fam === hits[0].fam) && S.u !== 'all')) setPick(hits[0].key);
    else if (hits.length >= 1 && hits.length <= 3) setPick(hits.sort((a, b) => b.resp - a.resp)[0].key);
  });

  layout(); setYear(LAST, false);
  let rw = W;
  new ResizeObserver(() => { if (Math.abs(stage.clientWidth - rw) > 4) { rw = stage.clientWidth; layout(); update(false); } }).observe(stage);
})();
