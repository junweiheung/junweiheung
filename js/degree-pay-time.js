/* Degree-pay explainer, Part 4: the same bubble map, year by year (2019-2025), from js/degree-pay-history.js.
   Year slider and play button, pay as reported or in 2025 dollars (SingStat CPI), university filter, and a
   trail through every year for one picked programme, a faculty legend that highlights, a "By major, merged"
   view (programmes averaged across universities) and an optional label on every bubble. Uses the helpers and ROWS defined in degree-pay.js.
   Bubble size stays at each programme's 2025 estimate: the yearly tables don't give respondent counts. */
(function () {
  const H0 = window.DEGREE_PAY_HIST, svg = document.getElementById('timeSvg'), stage = document.getElementById('timeStage');
  if (!H0 || !svg || !stage) return;
  const YEARS = H0.years, LAST = YEARS.length - 1, CPI = H0.cpi;
  const slider = document.getElementById('timeYear'), playBtn = document.getElementById('timePlay');
  const yearOut = document.getElementById('timeYearOut'), tip = document.getElementById('timeTip');
  const readout = document.getElementById('timeRead'), pickBox = document.getElementById('timePick');
  const find = document.getElementById('timeFind'), legend = document.getElementById('timeLegend');
  const S = { u: 'all', fac: '', real: false, yi: LAST, pick: null, labels: false, hi: null };
  const rows = ROWS.filter((r) => H0.s[r.key]).map((r) => Object.assign({}, r, { pts: H0.s[r.key] }));
  // "By major, merged": each major's programmes across the three universities, averaged year by year and
  // weighted by each programme's 2025 respondent estimate. A year averages only the programmes published that
  // year, so pts[i][2] keeps the count and the tip and table can say "2 of 3".
  const famRows = (() => {
    const by = {};
    rows.forEach((r) => (by[r.fam] = by[r.fam] || []).push(r));
    return Object.entries(by).map(([fam, rs]) => {
      const top = rs.reduce((a, b) => (b.resp > a.resp ? b : a));
      const pts = YEARS.map((y, i) => {
        const have = rs.filter((r) => r.pts[i]), w = have.reduce((t, r) => t + r.resp, 0);
        return have.length ? [have.reduce((t, r) => t + r.pts[i][0] * r.resp, 0) / w, Math.round(have.reduce((t, r) => t + r.pts[i][1] * r.resp, 0) / w), have.length] : null;
      });
      return {
        key: 'F|' + fam, fam, n: fam, fac: top.fac, g: top.g, u: [...new Set(rs.map((r) => r.u))].join(', '),
        resp: rs.reduce((t, r) => t + r.resp, 0), pts, parts: rs, merged: true
      };
    });
  })();
  const all = rows.concat(famRows), byKey = new Map(all.map((d) => [d.key, d]));
  const XMIN = 30, XMAX = 101, YMIN = 2500, YMAX = 7500;
  let W = 0, H = 0, M, narrow = false, gAxis, gYear, gLines, gTrail, gBub, gLab, stopTween = () => {}, timer = null;
  const nodes = new Map(); // key -> { g, c, x, y, r, o }

  const xs = (v) => M.l + (Math.max(v, XMIN) - XMIN) / (XMAX - XMIN) * (W - M.l - M.r);
  const ys = (v) => M.t + (YMAX - Math.max(YMIN, Math.min(YMAX, v))) / (YMAX - YMIN) * (H - M.t - M.b);
  const rad = (resp) => Math.max(narrow ? 2.5 : 3.5, (narrow ? 15 : 24) * Math.sqrt(resp / MAXRESP));
  const pay = (sal, yi) => (S.real ? sal * CPI[YEARS[LAST]] / CPI[YEARS[yi]] : sal);
  const at = (d, yi) => { const p = d.pts[yi]; return p ? { ft: p[0], sal: pay(p[1], yi), raw: p[1] } : null; };
  const fam = () => S.u === 'fam';
  const hiOn = (d) => !S.hi || d.g === S.hi;
  const inView = (d) => (fam() ? !!d.merged : !d.merged && (S.u === 'all' || d.u === S.u)) && (!S.fac || d.g === S.fac);
  const shown = () => all.filter(inView);
  const name = (d) => (S.u === 'all' ? d.u + ' ' + shortName(d) : shortName(d));
  const title = (d) => (d.merged ? fullName(d) : d.u + ' ' + fullName(d));
  const what = (k) => (fam() ? (k === 1 ? 'major' : 'majors') : (k === 1 ? 'programme' : 'programmes'));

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
    all.forEach((d) => {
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
    const p = at(d, S.yi), on = p && inView(d);
    return { x: p ? xs(p.ft) : null, y: p ? ys(p.sal) : null, o: on ? 1 : 0 };
  }

  function update(animate) {
    stopTween();
    if (S.hi && !shown().some((d) => d.g === S.hi)) S.hi = null;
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
      if (p) n.g.setAttribute('aria-label', `${n.d.merged ? 'Merged major: ' : ''}${title(n.d)}, ${YEARS[S.yi]}: ${pct(p.ft)} in full-time permanent jobs, median ${sgd(p.sal)}`);
    });
    // a pick dims everything else; failing that, a legend chip dims the other faculties
    const dim = (n) => (S.pick ? (S.pick !== n.d.key ? 0.15 : 1) : !hiOn(n.d) ? 0.15 : 1);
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
    legendDraw();
    if (!animate || reduced) drawLabels(); else gLab.innerHTML = '';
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
    const d = S.pick && byKey.get(S.pick);
    if (!d) return;
    const pts = YEARS.map((y, i) => ({ i, p: at(d, i) })).filter((o) => o.p);
    // break the trail where a year is missing, so a gap isn't drawn as a straight change
    let path = '', prev = -2;
    pts.forEach(({ i, p }) => { path += (i === prev + 1 ? 'L' : 'M') + xs(p.ft).toFixed(1) + ',' + ys(p.sal).toFixed(1); prev = i; });
    mk('path', { d: path, fill: 'none', stroke: GCOL[d.g], 'stroke-width': 2, 'stroke-opacity': 0.7 }, gTrail);
    // year tags: flip to the left near the right edge, and merge tags whose points (nearly) coincide
    const tags = [];
    pts.forEach(({ i, p }) => {
      const cx = xs(p.ft), cy = ys(p.sal);
      mk('circle', { cx, cy, r: 3, fill: i === S.yi ? '#111' : '#fff', stroke: GCOL[d.g], 'stroke-width': 1.5 }, gTrail);
      const t = tags.find((o) => Math.hypot(o.x - cx, o.y - cy) < 12);
      if (t) t.yrs.push(YEARS[i]); else tags.push({ x: cx, y: cy, yrs: [YEARS[i]] });
    });
    // the current year's point is the bubble itself, so it gets no tag of its own; but if another year shares
    // its spot, name both, or a lone "'20" beside the 2019 bubble reads as a wrong label
    tags.filter((t) => !(t.yrs.length === 1 && t.yrs[0] === YEARS[S.yi])).forEach((t) => {
      const yy = (y) => "'" + String(y).slice(2), txt = t.yrs.map(yy).join(' ');
      const left = t.x > W - M.r - 40;
      say(gTrail, t.x + (left ? -5 : 5), t.y - 5, txt, { class: 'tyr', 'text-anchor': left ? 'end' : 'start' });
    });
  }

  // Labels: the picked bubble always; with Labels on, every other shown bubble that has a clear spot,
  // biggest first. Bubbles, the median values and the trail's year tags all count as obstacles.
  function drawLabels() {
    gLab.innerHTML = '';
    const pick = S.pick && byKey.get(S.pick);
    const vis = [...nodes.values()].filter((n) => n.o > 0.5 && inView(n.d) && at(n.d, S.yi));
    const list = (S.labels ? vis.filter((n) => pick || hiOn(n.d)) : vis.filter((n) => pick && n.d === pick))
      .sort((a, b) => ((b.d === pick) - (a.d === pick)) || (b.d.resp - a.d.resp));
    if (!list.length) return;
    const bb = (t) => { const b = t.getBBox(); return { x: b.x - 1, y: b.y - 1, w: b.width + 2, h: b.height + 2 }; };
    const placed = [...gLines.querySelectorAll('text'), ...gTrail.querySelectorAll('text')].map(bb);
    // faded bubbles (another faculty highlighted) don't block a label, as on the main map
    const dots = vis.filter((n) => pick || hiOn(n.d)).map((n) => ({ n, x: n.x - n.r, y: n.y - n.r, w: 2 * n.r, h: 2 * n.r }));
    const over = (b, p) => b.x < p.x + p.w && b.x + b.w > p.x && b.y < p.y + p.h && b.y + b.h > p.y;
    const hit = (b, own) => placed.some((p) => over(b, p)) || dots.some((p) => p.n !== own && over(b, p));
    const inside = (b) => b.x >= M.l && b.x + b.w <= W - M.r + 2 && b.y >= M.t && b.y + b.h <= H - M.b;
    list.forEach((n) => {
      const forced = n.d === pick, cls = forced ? 'lbl' : 'lbl sm' + (pick ? ' dim' : '');
      const fs = forced ? 11.5 : (narrow ? 9.5 : 10.5), txt = name(n.d);
      const probe = say(gLab, 0, 0, txt, { class: cls }), w = probe.getComputedTextLength() + 2;
      probe.remove();
      const g = forced ? 6 : 3, opts = [
        [n.x + n.r + g, n.y + fs * 0.35, 'start', n.x + n.r + g],
        [n.x - n.r - g, n.y + fs * 0.35, 'end', n.x - n.r - g - w],
        [n.x, n.y - n.r - 4, 'middle', n.x - w / 2],
        [n.x, n.y + n.r + fs + 1, 'middle', n.x - w / 2]
      ].map(([tx, ty, anchor, bx]) => ({ tx, ty, anchor, box: { x: bx, y: ty - fs + 1, w, h: fs + 2 } })).filter((o) => inside(o.box));
      const o = opts.find((c) => !hit(c.box, n)) || (forced ? opts[0] : null);
      if (!o) return;
      placed.push(o.box);
      say(gLab, o.tx, o.ty, txt, { class: cls, 'text-anchor': o.anchor });
    });
  }

  // Legend: one chip per faculty shown; a chip highlights that faculty (as on the main map), again to clear
  function legendDraw() {
    if (!legend) return;
    legend.innerHTML = '';
    const ds = shown();
    GROUPS.filter(([g]) => ds.some((d) => d.g === g)).forEach(([g, c]) => {
      const b = document.createElement('button'), on = S.hi === g;
      b.type = 'button';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.innerHTML = `<i style="background:${c}"></i>${esc(g)}`;
      b.addEventListener('click', () => { S.hi = on ? null : g; S.pick = null; if (find) find.value = ''; pickDraw(); update(false); });
      legend.appendChild(b);
    });
  }

  const count = (d, i) => (d.merged && d.pts[i] ? `${d.pts[i][2]} of ${d.parts.length}` : '');
  function showTip(n) {
    const d = n.d, p = at(d, S.yi);
    if (!p) return;
    const head = d.merged ? `Merged major · ${YEARS[S.yi]}` : `${d.u} · ${YEARS[S.yi]}`;
    tip.innerHTML = `<span class="u">${esc(head)}</span><b>${esc(fullName(d))}</b><br>` +
      `Full-time permanent: <b>${pct(p.ft)}</b><br>Median gross pay: <b>${sgd(p.sal)}</b>` +
      (S.real && Math.round(p.sal) !== p.raw ? ` <span class="nt">(${sgd(p.raw)} as reported)</span>` : '') +
      (d.merged ? `<span class="nt">${count(d, S.yi)} programmes this year (${esc(d.parts.filter((r) => r.pts[S.yi]).map((r) => r.u).join(', '))}), weighted by estimated respondents.</span>` : '') +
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
    if (!m) { readout.textContent = S.fac ? `No ${S.fac} ${what(2)} ${S.u === 'all' || fam() ? '' : 'at ' + S.u + ' '}in ${YEARS[S.yi]}. Pick another ${all.some(inView) ? 'year, ' : ''}view or faculty.` : `No ${what(2)} to show.`; return; }
    const unit = S.real ? ' in 2025 dollars' : '';
    let s = `<b>${YEARS[S.yi]}</b>: ${m[2]} ${what(m[2])} shown${fam() ? ' (each the weighted average of its programmes)' : ''}${S.fac ? ' in ' + esc(S.fac) : ''}. The middle graduate (weighted) sat at <b>${pct(m[0])}</b> in full-time permanent jobs and <b>${sgd(m[1])}</b> a month${unit}.`;
    if (S.yi > 0 && m0) {
      const dp = m[1] - m0[1];
      s += ` Since 2019: ${dp >= 0 ? '+' : '−'}${sgd(Math.abs(dp))} in pay, ${m[0] - m0[0] >= 0 ? '+' : '−'}${pct(Math.abs(m[0] - m0[0]))} points in employment.`;
    }
    readout.innerHTML = s;
  }

  function pickDraw() {
    const d = S.pick && byKey.get(S.pick);
    if (!d) { pickBox.innerHTML = ''; return; }
    const cells = YEARS.map((y, i) => {
      const p = at(d, i);
      return `<tr${i === S.yi ? ' class="on"' : ''}><th scope="row">${y}</th><td>${p ? pct(p.ft) : '—'}</td><td>${p ? sgd(p.sal) : '—'}</td>${d.merged ? `<td>${count(d, i) || '—'}</td>` : ''}</tr>`;
    }).join('');
    const parts = d.merged ? d.parts.map((r) => r.u + ' ' + fullName(r)).join(', ') : '';
    pickBox.innerHTML = `<div class="dp-pick-h"><b>${esc(title(d))}${d.merged ? ', merged' : ''}</b> <button type="button" class="dp-x" aria-label="Clear the picked ${d.merged ? 'major' : 'programme'}">Clear</button></div>` +
      (d.merged ? `<p class="nt">Averages ${esc(parts)}, weighted by each one's estimated 2025 respondents. A year with a programme missing averages only those published, so it can jump.</p>` : '') +
      (H0.notes[d.key] ? `<p class="nt">${esc(H0.notes[d.key])}</p>` : '') +
      `<table class="dp-ttbl"><thead><tr><th scope="col">Year</th><th scope="col">Full-time permanent</th><th scope="col">Median pay${S.real ? ' (2025 S$)' : ''}</th>${d.merged ? '<th scope="col">Programmes</th>' : ''}</tr></thead><tbody>${cells}</tbody></table>`;
    pickBox.querySelector('.dp-x').addEventListener('click', () => setPick(null));
  }

  function setPick(k) {
    S.pick = k; if (k) S.hi = null;
    if (k) {
      const d = byKey.get(k);
      if (d.merged && !fam()) setUni('fam');
      else if (!d.merged && (fam() || (S.u !== 'all' && d.u !== S.u))) setUni('all');
      if (S.fac && d.g !== S.fac) { S.fac = ''; facSel.value = ''; }
    }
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
    if (find) find.placeholder = u === 'fam' ? 'e.g. Computer Science' : 'e.g. NTU Computer Science';
  }

  slider.min = YEARS[0]; slider.max = YEARS[LAST]; slider.step = 1;
  slider.addEventListener('input', () => { stop(); setYear(YEARS.indexOf(+slider.value), true); });
  playBtn.addEventListener('click', play);
  // switching view keeps the pick where it can: a programme becomes its merged major, a merged major
  // becomes its biggest programme at the chosen university
  seg('timeUniSeg', (v) => {
    const was = S.pick && byKey.get(S.pick);
    setUni(v);
    if (was) {
      if (v === 'fam') S.pick = was.merged ? was.key : 'F|' + was.fam;
      else {
        const c = (was.merged ? was.parts : [was]).filter((r) => v === 'all' || r.u === v).sort((a, b) => b.resp - a.resp)[0];
        S.pick = c ? c.key : null;
      }
      if (S.pick && S.fac && byKey.get(S.pick).g !== S.fac) { S.fac = ''; facSel.value = ''; }
      if (find) find.value = '';
    }
    pickDraw(); update(true);
  });
  // Faculty: narrows the bubbles, the median lines and the readout to one faculty group
  const facSel = document.getElementById('timeFac');
  facSel.innerHTML = '<option value="">All faculties</option>' +
    GROUPS.filter(([g]) => rows.some((r) => r.g === g)).map(([g]) => `<option value="${esc(g)}">${esc(g)}</option>`).join('');
  facSel.addEventListener('change', () => {
    S.fac = facSel.value; S.hi = null;
    if (S.pick && S.fac && byKey.get(S.pick).g !== S.fac) { S.pick = null; if (find) find.value = ''; }
    pickDraw(); update(true);
  });
  seg('timePaySeg', (v) => { S.real = v === 'real'; pickDraw(); update(true); });
  seg('timeLabSeg', (v) => { S.labels = v === 'on'; drawLabels(); });

  // Find: every typed word must start a word in the programme's name, faculty or university.
  // In the merged view it searches the merged majors instead.
  const words = (s) => s.toLowerCase().replace(/[^a-z0-9&]+/g, ' ').trim().split(' ').filter(Boolean);
  const hay = new Map(all.map((r) => [r.key, words([r.n, fullName(r), r.fam, r.fac, r.g, r.u].join(' '))]));
  // the programme's own name (plus university): a match here beats one that only hits the faculty name,
  // so "NUS medicine" finds Medicine, not Nursing (which sits in the School of Medicine)
  const own = new Map(all.map((r) => [r.key, words([r.n, fullName(r), r.fam, r.u].join(' '))]));
  if (find) find.addEventListener('input', () => {
    const qs = words(find.value);
    if (!qs.length) { if (S.pick) setPick(null); return; }
    const pool = fam() ? famRows : rows;
    const match = (m) => pool.filter((r) => qs.every((q) => m.get(r.key).some((w) => w.startsWith(q))));
    const named = match(own), hits = named.length ? named : match(hay);
    if (hits.length === 1 || (hits.length && hits.every((h) => h.fam === hits[0].fam) && S.u !== 'all')) setPick(hits[0].key);
    else if (hits.length >= 1 && hits.length <= 3) setPick(hits.sort((a, b) => b.resp - a.resp)[0].key);
  });

  layout(); setYear(LAST, false);
  let rw = W;
  new ResizeObserver(() => { if (Math.abs(stage.clientWidth - rw) > 4) { rw = stage.clientWidth; layout(); update(false); } }).observe(stage);
})();
