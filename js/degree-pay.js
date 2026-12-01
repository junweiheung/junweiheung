/* Degree-pay explainer: reveal-on-scroll, progress bar, TOC, copy link, plus three graphics built from
   js/degree-pay-data.js: the bubble map (university tablist, colour and lines controls, legend filter,
   pick-a-major panel), the same-major dot plot, and the sortable, filterable table. */

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const rio = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in-view');
  rio.unobserve(e.target);
}), { threshold: 0.1 });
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
const say = (p, x, y, str, a = {}) => { const t = mk('text', Object.assign({ x, y }, a), p); t.textContent = str; return t; };
const ease = (p) => p * p * (3 - 2 * p);
const lerp = (a, b, p) => a + (b - a) * p;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sgd = (v) => 'S$' + Math.round(v).toLocaleString('en-GB');
const pct = (v, d = 1) => v.toFixed(d).replace(/\.0$/, '') + '%';
function seg(id, onChange) {
  const box = document.getElementById(id); if (!box) return;
  const btns = [...box.querySelectorAll('button')];
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    onChange(b.dataset.v);
  }));
}
function tween(dur, step, done) {
  if (reduced || dur <= 0) { step(1); if (done) done(); return () => {}; }
  let raf, t0 = null, stop = false;
  const tick = (t) => {
    if (stop) return;
    if (t0 === null) t0 = t;
    const p = Math.min(1, (t - t0) / dur);
    step(ease(p));
    if (p < 1) raf = requestAnimationFrame(tick); else if (done) done();
  };
  raf = requestAnimationFrame(tick);
  return () => { stop = true; cancelAnimationFrame(raf); };
}

/* ---------------- data ---------------- */
const GROUPS = [
  ['Computing & Data', '#4f86b8'], ['Business & Accountancy', '#d9963f'], ['Engineering', '#7ea35a'],
  ['Science', '#8f7bbd'], ['Humanities & Social Sciences', '#c9707f'], ['Health & Medicine', '#d65a5a'],
  ['Design & Built Environment', '#a68a5b'], ['Law', '#5f6b78'], ['Arts & Music', '#d99cc4'], ['Education & Sport', '#4fb0a5']
];
const GCOL = Object.fromEntries(GROUPS);
const UNIS = [['NUS', '#c8642a'], ['NTU', '#2f62a8'], ['SMU', '#7c5a9e']];
const UCOL = Object.fromEntries(UNIS);
// Bubble labels use SHORT names to save room; tooltips, tables and search use FULL names.
const FULL = {
  'Civil Eng.': 'Civil Engineering', 'Chemical Eng.': 'Chemical Engineering', 'Computer Eng.': 'Computer Engineering',
  'Electrical Eng.': 'Electrical Engineering', 'Mechanical Eng.': 'Mechanical Engineering', 'Biomedical Eng.': 'Biomedical Engineering',
  'Environmental Eng.': 'Environmental Engineering', 'Aerospace Eng.': 'Aerospace Engineering', 'Materials Eng.': 'Materials Engineering',
  'Industrial & Systems': 'Industrial & Systems Engineering', 'Info Security': 'Information Security',
  'Info Eng. & Media': 'Information Engineering & Media', 'Landscape Arch.': 'Landscape Architecture',
  'Data Science & AI': 'Data Science & Artificial Intelligence', 'Eng. / CS & Economics': 'Engineering / Computer Science & Economics',
  'CoHASS Double Majors': 'Humanities, Arts & Social Sciences Double Majors', 'CoS Double Majors': 'College of Science Double Majors',
  'NIE Arts (with Education)': 'Arts (with Education), National Institute of Education',
  'NIE Science (with Education)': 'Science (with Education), National Institute of Education'
};
const SHORT = {
  'Computer Science': 'Comp. Sci.', 'Information Systems': 'Info Systems', 'Business Analytics': 'Bus. Analytics',
  'Arts & Social Sciences': 'Arts & Soc. Sci.', 'Accountancy & Business': 'Acct. & Business', 'Business & Computing': 'Bus. & Computing',
  'Environmental Studies': 'Env. Studies', 'Mathematical Sciences': 'Maths', 'Engineering Science': 'Eng. Science',
  'Art, Design & Media': 'ADM', 'Biological Sciences': 'Bio. Sci.', 'Biomedical Sciences': 'Biomed. Sci.',
  'Business Management': 'Bus. Mgmt', 'Project Management': 'Project Mgmt', 'Materials Science': 'Materials Sci.',
  'Industrial Design': 'Ind. Design', 'Industrial & Systems': 'Ind. & Systems', 'Environmental Eng.': 'Env. Eng.',
  'Biomedical Eng.': 'Biomed. Eng.', 'Electrical Eng.': 'Elec. Eng.', 'Mechanical Eng.': 'Mech. Eng.',
  'Chemical Eng.': 'Chem. Eng.', 'Info Eng. & Media': 'IEM', 'Eng. / CS & Economics': 'Eng./CS & Econ.',
  'CoHASS Double Majors': 'CoHASS Doubles', 'CoS Double Majors': 'CoS Doubles',
  'NIE Arts (with Education)': 'NIE Arts', 'NIE Science (with Education)': 'NIE Science', 'Data Science & AI': 'DSAI'
};
const fullName = (d) => FULL[d.n] || d.n;
const shortName = (d) => SHORT[d.n] || d.n;
const ROWS = (window.DEGREE_PAY || []).map((r) => Object.assign({}, r, { key: r.u + '|' + r.n, resp: r.intake * r.rr / 100 }));

// the same major merged across universities, each programme weighted by its estimated respondents
const FAMS = (() => {
  const by = {};
  ROWS.forEach((r) => (by[r.fam] = by[r.fam] || []).push(r));
  return Object.entries(by).map(([fam, rs]) => {
    const resp = rs.reduce((t, r) => t + r.resp, 0);
    const top = rs.reduce((a, b) => (b.resp > a.resp ? b : a));
    return {
      key: 'F|' + fam, fam, n: fam, fac: top.fac, g: top.g, u: [...new Set(rs.map((r) => r.u))].join(', '),
      ft: rs.reduce((t, r) => t + r.ft * r.resp, 0) / resp, sal: rs.reduce((t, r) => t + r.sal * r.resp, 0) / resp,
      resp, intake: rs.reduce((t, r) => t + r.intake, 0), fb: rs.some((r) => r.fb) ? 1 : 0, count: rs.length, merged: true
    };
  });
})();
const MAXRESP = Math.max(...FAMS.map((f) => f.resp));

const wmean = (rs, k) => rs.reduce((t, r) => t + r[k] * r.resp, 0) / rs.reduce((t, r) => t + r.resp, 0);
// The middle graduate: sort programmes by k and walk up until half the estimated respondents are passed
const wmedian = (rs, k) => {
  const a = [...rs].sort((x, y) => x[k] - y[k]), half = a.reduce((t, r) => t + r.resp, 0) / 2;
  let c = 0;
  for (const r of a) { c += r.resp; if (c >= half) return r[k]; }
  return NaN;
};
const median = (a) => { a = [...a].sort((x, y) => x - y); const m = a.length / 2; return a.length % 2 ? a[m | 0] : (a[m - 1] + a[m]) / 2; };

/* ======================================================================
   1. The bubble map
   ====================================================================== */
(function () {
  const svg = document.getElementById('mapSvg'), stage = document.getElementById('mapStage');
  if (!svg || !ROWS.length) return;
  const tip = document.getElementById('mapTip'), legend = document.getElementById('mapLegend');
  const readout = document.getElementById('mapRead'), pickBox = document.getElementById('mapPick');
  const lineKey = document.getElementById('lineKey');
  const S = { view: 'all', colour: 'g', fac: '', lines: 'ref', hi: null, pick: null };
  // Fixed lines: all graduates, or one faculty group's graduates across all three universities
  const REF = [wmedian(ROWS, 'ft'), wmedian(ROWS, 'sal')]; // the middle graduate, unrounded
  const facRef = (g) => { const rs = ROWS.filter((r) => r.g === g); return [wmedian(rs, 'ft'), wmedian(rs, 'sal')]; };
  const XMIN = 30, XMAX = 101, YMIN = 3000, YMAX = 7400;
  let W = 0, H = 0, M, narrow = false, gAxis, gLines, gBub, gLab, stopTween = () => {};
  const nodes = new Map(); // key -> { g, c, x, y, r, d }

  const xs = (v) => M.l + (Math.max(v, XMIN) - XMIN) / (XMAX - XMIN) * (W - M.l - M.r);
  const ys = (v) => M.t + (YMAX - v) / (YMAX - YMIN) * (H - M.t - M.b);
  const rad = (resp) => {
    // Area in proportion to estimated respondents, with a small floor so the tiniest stay visible
    const rmax = narrow ? 17 : 28;
    return Math.max(narrow ? 2.5 : 3.5, rmax * Math.sqrt(resp / MAXRESP));
  };
  const colour = (d) => (S.colour === 'u' ? (d.merged ? '#8a8578' : UCOL[d.u]) : GCOL[d.g]);
  const label = (d) => (S.view === 'all' ? d.u + ' ' + shortName(d) : shortName(d)) + (d.ft < XMIN ? ' (' + pct(d.ft) + ')' : '');
  const shown = () => {
    const base = S.view === 'fam' ? FAMS : S.view === 'all' ? ROWS : ROWS.filter((r) => r.u === S.view);
    return S.fac ? base.filter((d) => d.g === S.fac) : base;
  };
  const isHi = (d) => {
    if (S.pick) return d.fam === S.pick;
    if (!S.hi) return true;
    if (S.hi.t === 'q') return S.hi.v.has(d.fam);
    return S.hi.t === 'g' ? d.g === S.hi.v : d.u === S.hi.v;
  };

  function layout() {
    W = stage.clientWidth || 680; narrow = W < 560;
    H = narrow ? Math.round(W * 1.3) : Math.round(Math.min(W * 0.78, 660));
    M = narrow ? { l: 46, r: 10, t: 12, b: 34 } : { l: 74, r: 16, t: 14, b: 40 };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    [...svg.querySelectorAll('g.layer')].forEach((g) => g.remove());
    nodes.clear();
    gAxis = mk('g', { class: 'layer' }, svg); gLines = mk('g', { class: 'layer' }, svg);
    gBub = mk('g', { class: 'layer' }, svg); gLab = mk('g', { class: 'layer' }, svg);
    drawAxes();
  }

  function drawAxes() {
    gAxis.innerHTML = '';
    const fs = narrow ? 10 : 11;
    for (let v = 3500; v <= 7000; v += 500) {
      const y = ys(v);
      mk('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, M.l - 6, y + 3.5, narrow ? (v / 1000).toFixed(1) + 'k' : sgd(v), { 'text-anchor': 'end', 'font-size': fs, fill: '#8a8578' });
    }
    for (let v = 40; v <= 100; v += 10) {
      const x = xs(v);
      mk('line', { x1: x, x2: x, y1: M.t, y2: H - M.b, stroke: '#ece7dc', 'stroke-dasharray': '2 3' }, gAxis);
      say(gAxis, x, H - M.b + 15, v + '%', { 'text-anchor': 'middle', 'font-size': fs, fill: '#8a8578' });
    }
    // axis break: anything below 30% is pinned to the left edge
    const bx = xs(XMIN);
    mk('path', { d: `M${bx - 4},${H - M.b + 3} l4,-6 l4,6`, fill: 'none', stroke: '#8a8578' }, gAxis);
    say(gAxis, bx, H - M.b + 15, '<30', { 'text-anchor': 'middle', 'font-size': fs - 1, fill: '#8a8578' });
    say(gAxis, (M.l + W - M.r) / 2, H - 4, 'Graduates in full-time permanent jobs →', { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600 });
    const yl = say(gAxis, 12, (M.t + H - M.b) / 2, 'Median gross monthly pay →', { 'text-anchor': 'middle', 'font-size': fs, fill: '#3d3d3d', 'font-weight': 600 });
    yl.setAttribute('transform', `rotate(-90 12 ${(M.t + H - M.b) / 2})`);
    if (narrow) yl.remove();
    const q = narrow
      ? [['More hired, more pay', W - M.r - 4, M.t + 12, 'end'], ['Fewer hired, less pay', M.l + 6, H - M.b - 6, 'start']]
      : [['More hired · higher pay', W - M.r - 6, M.t + 14, 'end'], ['Fewer hired · higher pay', M.l + 8, M.t + 14, 'start'], ['More hired · lower pay', W - M.r - 6, H - M.b - 8, 'end'], ['Fewer hired · lower pay', M.l + 8, H - M.b - 8, 'start']];
    q.forEach(([t, x, y, a]) => say(gAxis, x, y, t, { class: 'qd', 'text-anchor': a, 'font-size': narrow ? 9 : 11 }));
  }

  function lineVals(ds) {
    if (S.lines !== 'ref' && !ds.length) return null;
    if (S.lines === 'med') return [median(ds.map((d) => d.ft)), median(ds.map((d) => d.sal))];
    if (S.lines === 'avg') return [wmean(ds, 'ft'), wmean(ds, 'sal')];
    return S.fac ? facRef(S.fac) : REF;
  }
  function drawLines(ds) {
    gLines.innerHTML = '';
    // with a faculty chosen, the all-graduate lines stay faintly in place for comparison
    if (S.fac) {
      const fx = xs(REF[0]), fy = ys(REF[1]);
      mk('line', { x1: fx, x2: fx, y1: M.t, y2: H - M.b, stroke: '#bbb4a6', 'stroke-dasharray': '2 4', 'stroke-width': 1 }, gLines);
      mk('line', { x1: M.l, x2: W - M.r, y1: fy, y2: fy, stroke: '#bbb4a6', 'stroke-dasharray': '2 4', 'stroke-width': 1 }, gLines);
      say(gLines, M.l + 4, fy + 13, 'All graduates', { 'font-size': 10, fill: '#9a9488' });
    }
    const v = lineVals(ds);
    if (!v) return [NaN, NaN];
    const [lx, ly] = v, x = xs(lx), y = ys(ly);
    mk('line', { x1: x, x2: x, y1: M.t, y2: H - M.b, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    mk('line', { x1: M.l, x2: W - M.r, y1: y, y2: y, stroke: '#555', 'stroke-dasharray': '5 4', 'stroke-width': 1.2 }, gLines);
    say(gLines, x + 4, H - M.b - 22, pct(lx), { 'font-size': 10.5, 'font-weight': 700, fill: '#333' });
    say(gLines, M.l + 4, y - 5, sgd(ly), { 'font-size': 10.5, 'font-weight': 700, fill: '#333' });
    return [lx, ly];
  }

  function tipHtml(d) {
    const extra = d.merged
      ? `<span class="nt">${d.count} programme${d.count > 1 ? 's' : ''} merged: ${esc(d.u)}. Averages weighted by estimated respondents.</span>`
      : `<span class="nt">${esc(d.fac)} · ${d.yr} figures${d.note ? '. ' + esc(d.note) : ''}</span>`;
    return `<span class="u">${esc(d.merged ? 'Merged major' : d.u)}</span><b>${esc(fullName(d))}</b><br>` +
      `Full-time permanent: <b>${pct(d.ft)}</b><br>Median gross pay: <b>${sgd(d.sal)}</b><br>` +
      (d.merged ? '' : `Response rate: ${d.rr}% · `) + `≈${Math.round(d.resp).toLocaleString('en-GB')} answered${extra}`;
  }
  function showTip(d, n) {
    tip.innerHTML = tipHtml(d); tip.hidden = false;
    const sc = stage.clientWidth / W, tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = n.x * sc + n.r + 10, top = n.y * sc - th / 2;
    if (left + tw > stage.clientWidth) left = n.x * sc - n.r - 10 - tw;
    if (left < 0) left = Math.max(0, n.x * sc - tw / 2), top = n.y * sc + n.r + 8;
    tip.style.left = left + 'px'; tip.style.top = Math.max(0, Math.min(top, H * sc - th)) + 'px';
  }
  const hideTip = () => { tip.hidden = true; };

  function makeNode(d) {
    const g = mk('g', { class: 'b', tabindex: 0, role: 'button' }, gBub);
    // An invisible, larger circle behind each bubble so small ones are easy to hover and tap
    const h = mk('circle', { class: 'hit', r: 0, fill: 'transparent' }, g);
    const c = mk('circle', { class: 'dot', r: 0, stroke: '#fff', 'stroke-width': 1 }, g);
    const n = { g, c, h, x: xs(d.ft), y: ys(d.sal), r: 0, d };
    g.addEventListener('mouseenter', () => showTip(n.d, n));
    g.addEventListener('mouseleave', hideTip);
    g.addEventListener('focus', () => showTip(n.d, n));
    g.addEventListener('blur', hideTip);
    const act = () => setPick(S.pick === n.d.fam ? null : n.d.fam);
    g.addEventListener('click', act);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    return n;
  }

  function update(animate = true) {
    stopTween(); hideTip();
    const ds = shown();
    const want = new Set(ds.map((d) => d.key));
    // remove nodes not in view
    for (const [k, n] of nodes) if (!want.has(k)) { n.g.remove(); nodes.delete(k); }
    const from = [], to = [];
    ds.forEach((d) => {
      let n = nodes.get(d.key);
      if (!n) { n = makeNode(d); nodes.set(d.key, n); }
      n.d = d;
      n.g.setAttribute('aria-label', `${d.merged ? '' : d.u + ' '}${fullName(d)}: ${pct(d.ft)} in full-time permanent jobs, median ${sgd(d.sal)}`);
      n.c.setAttribute('fill', colour(d)); n.c.setAttribute('fill-opacity', 0.8);
      if (d.fb) { n.c.setAttribute('stroke', '#333'); n.c.setAttribute('stroke-dasharray', '3 2'); n.c.setAttribute('stroke-width', 1.4); }
      else { n.c.setAttribute('stroke', '#fff'); n.c.removeAttribute('stroke-dasharray'); n.c.setAttribute('stroke-width', 1); }
      n.g.classList.toggle('dim', !isHi(d));
      n.g.classList.toggle('on', !!S.pick && d.fam === S.pick);
      n.twin = null;
      from.push([n, n.x, n.y, n.r]); to.push([xs(d.ft), ys(d.sal), rad(d.resp)]);
    });
    // Programmes with exactly the same figures (NUS and NTU Medicine both report 100% and S$6,500) would sit
    // on top of each other: set them side by side, touching, centred on the true point, under one label.
    const same = new Map();
    ds.forEach((d, i) => { const k = d.ft + '|' + d.sal; (same.get(k) || same.set(k, []).get(k)).push(i); });
    for (const idx of same.values()) {
      if (idx.length < 2) continue;
      idx.sort((a, b) => ds[a].u.localeCompare(ds[b].u));
      const total = idx.reduce((t, i) => t + 2 * to[i][2], 0);
      let x = Math.min(to[idx[0]][0] - total / 2, W - M.r - total);
      const txt = idx.map((i) => ds[i].u).join(' & ') + ' ' + shortName(ds[idx[0]]);
      idx.forEach((i, j) => { to[i][0] = x + to[i][2]; x += 2 * to[i][2]; from[i][0].twin = { lead: j === 0, txt }; });
    }
    // big bubbles behind small ones
    [...nodes.values()].sort((a, b) => rad(b.d.resp) - rad(a.d.resp)).forEach((n) => gBub.appendChild(n.g));
    const [lx, ly] = drawLines(ds);
    gLab.innerHTML = '';
    stopTween = tween(animate ? 650 : 0, (p) => {
      from.forEach(([n, x0, y0, r0], i) => {
        const [x1, y1, r1] = to[i];
        n.x = lerp(x0, x1, p); n.y = lerp(y0, y1, p); n.r = lerp(r0, r1, p);
        n.c.setAttribute('cx', n.x.toFixed(1)); n.c.setAttribute('cy', n.y.toFixed(1)); n.c.setAttribute('r', n.r.toFixed(1));
        n.h.setAttribute('cx', n.x.toFixed(1)); n.h.setAttribute('cy', n.y.toFixed(1)); n.h.setAttribute('r', Math.max(n.r, 9).toFixed(1));
      });
    }, () => drawLabels(ds));
    legendDraw(ds);
    readoutDraw(ds, lx, ly);
  }

  // greedy labelling: biggest (and picked) first, skip any label that would collide
  function drawLabels(ds) {
    gLab.innerHTML = '';
    const fs = narrow ? 10 : 11;
    // corner captions and the lines' value labels count as placed, so programme labels never sit on them
    const placed = [...gAxis.querySelectorAll('.qd'), ...gLines.querySelectorAll('text')].map((t) => { const b = t.getBBox(); return { x: b.x - 2, y: b.y - 2, w: b.width + 4, h: b.height + 4 }; });
    const limit = narrow ? (S.view === 'all' ? 7 : 16) : (S.view === 'all' ? 28 : 60);
    const order = [...ds].sort((a, b) => ((b.fam === S.pick) - (a.fam === S.pick)) || (isHi(b) - isHi(a)) || (b.resp - a.resp));
    const over = (b, p) => b.x < p.x + p.w && b.x + b.w > p.x && b.y < p.y + p.h && b.y + b.h > p.y;
    // highlighted bubbles count as obstacles too, so a label never hides another programme
    const dots = ds.filter(isHi).map((d) => nodes.get(d.key)).filter(Boolean)
      .map((n) => ({ n, x: n.x - n.r - 1, y: n.y - n.r - 1, w: 2 * n.r + 2, h: 2 * n.r + 2 }));
    const hit = (b, own) => placed.some((p) => over(b, p)) || dots.some((p) => p.n !== own && over(b, p));
    let count = 0;
    for (const d of order) {
      if (!isHi(d)) continue;
      const forced = S.pick && d.fam === S.pick;
      if (!forced && count >= limit) continue;
      const n = nodes.get(d.key); if (!n) continue;
      if (n.twin && !n.twin.lead) continue;
      const txt = n.twin ? n.twin.txt : label(d), h = fs + 2;
      const probe = say(gLab, 0, 0, txt, { class: 'lbl', 'font-size': fs }), w = probe.getComputedTextLength() + 2;
      probe.remove();
      const cands = [
        [n.x + n.r + 3, n.y + fs * 0.35, 'start', n.x + n.r + 3],
        [n.x - n.r - 3, n.y + fs * 0.35, 'end', n.x - n.r - 3 - w],
        [n.x, n.y - n.r - 4, 'middle', n.x - w / 2],
        [n.x, n.y + n.r + fs + 1, 'middle', n.x - w / 2]
      ];
      // a side-by-side pair's right-hand neighbour sits where the first candidate would go
      // a twin's label must clear its partner's bubble as well as its own
      const own = n.twin ? null : n;
      const inside = (b) => !(b.x < M.l || b.x + b.w > W - M.r + 2 || b.y < M.t || b.y + b.h > H - M.b);
      const opts = (n.twin ? cands.slice(1) : cands).map(([tx, ty, anchor, bx]) => ({ tx, ty, anchor, box: { x: bx, y: ty - fs + 1, w, h } })).filter((o) => inside(o.box));
      // a picked programme is always labelled: in a clear spot if there is one, else the first that fits
      const pick = opts.find((o) => !hit(o.box, own)) || (forced ? opts[0] : null);
      if (!pick) continue;
      placed.push(pick.box); count++;
      say(gLab, pick.tx, pick.ty, txt, { class: 'lbl', 'text-anchor': pick.anchor, 'font-size': fs });
    }
  }

  function legendDraw(ds) {
    legend.innerHTML = '';
    const items = S.colour === 'u'
      ? UNIS.filter(([u]) => ds.some((d) => d.u.includes(u))).map(([u, c]) => ['u', u, c])
      : GROUPS.filter(([g]) => ds.some((d) => d.g === g)).map(([g, c]) => ['g', g, c]);
    if (S.colour === 'u' && S.view === 'fam') items.length = 0;
    items.forEach(([t, v, c]) => {
      const b = document.createElement('button');
      b.type = 'button';
      const on = !!S.hi && S.hi.t === t && S.hi.v === v;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.innerHTML = `<i style="background:${c}"></i>${esc(v)}`;
      b.addEventListener('click', () => { S.hi = on ? null : { t, v }; S.pick = null; pickDraw(); update(false); });
      legend.appendChild(b);
    });
    if (ds.some((d) => d.fb)) {
      const s = document.createElement('span');
      s.className = 'fb'; s.innerHTML = '<button type="button" class="fb" tabindex="-1" aria-hidden="true"><i></i>2024 figures</button>';
      legend.appendChild(s.firstChild);
    }
  }

  function readoutDraw(ds, lx, ly) {
    lineKeyDraw(ds);
    if (!ds.length) {
      readout.innerHTML = `No ${esc(S.fac)} programmes at ${esc(S.view)} in this survey. Pick another tab or faculty.`;
      return;
    }
    const tot = ds.reduce((t, d) => t + d.resp, 0);
    const tr = ds.filter((d) => d.ft >= lx && d.sal >= ly).reduce((t, d) => t + d.resp, 0);
    const what = (S.view === 'fam' ? `${ds.length} majors` : `${ds.length} programmes`) + (S.fac ? ` in ${esc(S.fac)}` : '');
    const lineTxt = {
      ref: S.fac ? `weighted median of ${esc(S.fac)} across all three, fixed` : 'weighted median of all three, fixed',
      med: 'simple medians of the programmes shown', avg: 'means weighted by respondents'
    }[S.lines];
    readout.innerHTML = `<b>${what}</b> shown. Lines at <b>${pct(lx)}</b> and <b>${sgd(ly)}</b> (${lineTxt}). ` +
      `<b>${Math.round(tr / tot * 100)}%</b> of the estimated respondents shown are in the top-right corner.`;
  }

  // The three ways to split the map, side by side, with this view's numbers and the chosen one marked
  function lineKeyDraw(ds) {
    if (!lineKey) return;
    const where = S.fac
      ? `the ${S.fac} ${S.view === 'fam' ? 'majors' : 'programmes'} shown`
      : S.view === 'all' ? `all ${ROWS.length} programmes` : S.view === 'fam' ? 'the merged majors' : S.view + '\u2019s programmes';
    const none = '\u2014';
    const m = ds.length ? [median(ds.map((d) => d.ft)), median(ds.map((d) => d.sal))] : null;
    const a = ds.length ? [wmean(ds, 'ft'), wmean(ds, 'sal')] : null;
    const fr = S.fac ? facRef(S.fac) : null;
    const rows = [
      S.fac
        ? ['ref', 'Weighted median (fixed)', `${pct(fr[0])} · ${sgd(fr[1])} for ${S.fac}, on every tab`,
          `The middle ${S.fac} graduate across all three universities, weighting each programme by its estimated respondents. Stays put on every tab, so one university\u2019s ${S.fac} programmes can be read against the field. The faint lines are all graduates (${pct(REF[0])} · ${sgd(REF[1])}).`,
          `Is this degree above or below the typical ${S.fac} graduate?`]
        : ['ref', 'Weighted median (fixed)', `${pct(REF[0])} · ${sgd(REF[1])} on every tab`, 'The middle graduate across all three universities, weighting each programme by its estimated respondents. Stays put on every tab, so one university can be read against the whole.', 'Is this degree above or below the typical graduate?'],
      ['med', 'Simple median', m ? `${pct(m[0])} · ${sgd(m[1])}` : none, `The middle programme of ${where}, each counting once however few graduates it has. Moves with the tab. Small programmes count as much as large ones.`, 'Where is the middle programme, if every course counts the same?'],
      ['avg', 'Weighted mean', a ? `${pct(a[0])} · ${sgd(a[1])}` : none, `The average across ${where}, weighting each programme by its estimated respondents. Moves with the tab. A few large, well-paid programmes pull the pay line up.`, 'How does it compare with the average programme outcome within the currently selected university?']
    ];
    lineKey.innerHTML = rows.map(([k, name, val, txt, use]) =>
      `<div class="${k === S.lines ? 'on' : ''}"><dt>${name} <span>${val}</span></dt><dd>${esc(txt)}</dd><dd class="use"><b>Use it to ask:</b> ${esc(use)}</dd></div>`).join('');
  }

  function pickDraw() {
    if (!S.pick) { pickBox.innerHTML = ''; return; }
    const rs = ROWS.filter((r) => r.fam === S.pick).sort((a, b) => b.sal - a.sal);
    const f = FAMS.find((x) => x.fam === S.pick);
    pickBox.innerHTML = `<button type="button" class="x" id="pickX">Clear</button><h4>${esc(S.pick)}</h4>` +
      `<table><thead><tr><th>Programme</th><th>FT perm.</th><th>Median pay</th><th>Answered</th></tr></thead><tbody>` +
      rs.map((r) => `<tr><td><b>${r.u}</b> ${esc(fullName(r))}${r.fb ? ' †' : ''}</td><td>${pct(r.ft)}</td><td>${sgd(r.sal)}</td><td>≈${Math.round(r.resp)}</td></tr>`).join('') +
      (rs.length > 1 ? `<tr><td><i>Merged</i></td><td>${pct(f.ft)}</td><td>${sgd(f.sal)}</td><td>≈${Math.round(f.resp)}</td></tr>` : '') +
      `</tbody></table>`;
    document.getElementById('pickX').addEventListener('click', () => setPick(null));
  }
  function setPick(fam) {
    if (fam && S.fac && !ROWS.some((r) => r.fam === fam && r.g === S.fac)) { S.fac = ''; if (facSel) facSel.value = ''; }
    S.pick = fam; S.hi = null;
    const fb = document.getElementById('findBox');
    if (fb && !fam) fb.value = '';
    pickDraw(); update(false);
  }

  // controls
  seg('colourSeg', (v) => { S.colour = v; S.hi = null; update(false); });
  seg('lineSeg', (v) => { S.lines = v; update(false); });
  const facSel = document.getElementById('facSel');
  if (facSel) {
    facSel.innerHTML = '<option value="">All faculties</option>' + GROUPS.map(([g]) => `<option value="${esc(g)}">${esc(g)}</option>`).join('');
    facSel.addEventListener('change', () => { S.fac = facSel.value; S.hi = null; S.pick = null; pickDraw(); update(true); });
  }
  const dl = document.getElementById('famList'), find = document.getElementById('findBox');
  if (dl) dl.innerHTML = [...new Set(ROWS.map((r) => r.fam))].sort().map((f) => `<option value="${esc(f)}">`).join('');
  // Search by full name, short name, faculty or university. Every typed word must start a word in the
  // programme's text, so "chem eng", "chemical engineering" and "NTU chemical" all find the same thing.
  // One major matching opens its panel; several matching are highlighted together.
  const words = (s) => s.toLowerCase().replace(/[^a-z0-9&]+/g, ' ').trim().split(' ').filter(Boolean);
  const hay = new Map(ROWS.map((r) => [r, words([r.n, fullName(r), r.fam, r.fac, r.g, r.u].join(' '))]));
  // a match on the programme's own name beats one that only hits the faculty: "NUS medicine" means Medicine,
  // not Nursing, which sits in the Yong Loo Lin School of Medicine
  const own = new Map(ROWS.map((r) => [r, words([r.n, fullName(r), r.fam, r.u].join(' '))]));
  if (find) find.addEventListener('input', () => {
    const raw = find.value.trim().toLowerCase(), qs = words(raw);
    if (!qs.length) { if (S.pick || (S.hi && S.hi.t === 'q')) { S.hi = null; setPick(null); } return; }
    const exact = ROWS.find((r) => r.fam.toLowerCase() === raw || r.n.toLowerCase() === raw || fullName(r).toLowerCase() === raw);
    const match = (m) => ROWS.filter((r) => qs.every((q) => m.get(r).some((w) => w.startsWith(q))));
    const named = match(own), fams = new Set((named.length ? named : match(hay)).map((r) => r.fam));
    if (exact || fams.size === 1) { setPick(exact ? exact.fam : [...fams][0]); return; }
    S.pick = null; S.hi = fams.size ? { t: 'q', v: fams } : null;
    pickDraw(); update(false);
  });

  // university tablist with sliding indicator and arrow keys
  const box = document.getElementById('viewTabs');
  const tabs = [...box.querySelectorAll('[role=tab]')], ind = box.querySelector('.dp-ind');
  function select(i, focus) {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
    const t = tabs[i];
    ind.style.transform = `translateX(${t.offsetLeft}px)`; ind.style.width = t.offsetWidth + 'px';
    if (focus) t.focus();
    if (S.view !== t.dataset.v) { S.view = t.dataset.v; update(true); }
  }
  tabs.forEach((t, i) => {
    t.setAttribute('aria-controls', 'mapStage');
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); select((n + tabs.length) % tabs.length, true);
    });
  });
  const cur = () => Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));

  layout(); update(false); select(cur());
  let lastW = stage.clientWidth;
  addEventListener('resize', () => {
    select(cur());
    if (Math.abs(stage.clientWidth - lastW) < 4) return;
    lastW = stage.clientWidth; layout(); update(false);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { select(cur()); update(false); });
})();

/* ======================================================================
   2. Same major, different school: a dot plot
   ====================================================================== */
(function () {
  const svg = document.getElementById('pairSvg'); if (!svg) return;
  // one programme per university per major (the larger, where a university has two)
  const by = {};
  ROWS.forEach((r) => {
    const f = (by[r.fam] = by[r.fam] || {});
    if (!f[r.u] || r.resp > f[r.u].resp) f[r.u] = r;
  });
  const fams = Object.entries(by).filter(([, f]) => Object.keys(f).length > 1).map(([fam, f]) => ({ fam, rs: Object.values(f) }));
  let metric = 'sal', W = 0, dots = [], stop = () => {};

  function draw(animate) {
    stop();
    W = svg.parentNode.clientWidth || 640;
    const narrow = W < 560, lw = narrow ? 112 : 176, rw = narrow ? 44 : 60, rowH = narrow ? 25 : 27, top = 26;
    const dom = metric === 'sal' ? [3200, 7200] : [30, 100];
    const xs = (v) => lw + (v - dom[0]) / (dom[1] - dom[0]) * (W - lw - rw);
    const list = [...fams].sort((a, b) => Math.max(...b.rs.map((r) => r[metric])) - Math.max(...a.rs.map((r) => r[metric])));
    const H = top + list.length * rowH + 6;
    const old = new Map(dots.map((d) => [d.key, d.x]));
    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    const ticks = metric === 'sal' ? [4000, 5000, 6000, 7000] : [40, 60, 80, 100];
    ticks.forEach((v) => {
      mk('line', { x1: xs(v), x2: xs(v), y1: top - 6, y2: H, stroke: '#ece7dc' }, svg);
      say(svg, xs(v), 12, metric === 'sal' ? (narrow ? (v / 1000) + 'k' : sgd(v)) : v + '%', { 'text-anchor': 'middle', 'font-size': 10.5, fill: '#8a8578' });
    });
    dots = [];
    const moves = [];
    list.forEach((f, i) => {
      const y = top + i * rowH + rowH / 2;
      const vals = f.rs.map((r) => r[metric]), lo = Math.min(...vals), hi = Math.max(...vals);
      say(svg, lw - 10, y + 4, f.fam, { 'text-anchor': 'end', 'font-size': narrow ? 10.5 : 12, fill: '#1f1f22', 'font-weight': 600 });
      mk('line', { x1: xs(lo), x2: xs(hi), y1: y, y2: y, stroke: '#cfc8b8', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
      const gap = hi - lo;
      say(svg, W - rw + 8, y + 4, gap < 0.05 ? '=' : '+' + (metric === 'sal' ? (narrow ? Math.round(gap) : sgd(gap)) : gap.toFixed(1) + 'pt'), { 'font-size': 10.5, fill: '#76736c' });
      f.rs.forEach((r) => {
        const key = f.fam + '|' + r.u, x1 = xs(r[metric]);
        const c = mk('circle', { cx: x1, cy: y, r: narrow ? 5.5 : 6.5, fill: UCOL[r.u], stroke: '#fff', 'stroke-width': 1.5 }, svg);
        if (r.fb) { c.setAttribute('stroke', '#333'); c.setAttribute('stroke-dasharray', '2 1.5'); }
        mk('title', {}, c).textContent = `${r.u} ${fullName(r)}: ${metric === 'sal' ? sgd(r.sal) : pct(r.ft)}${r.fb ? ' (2024)' : ''}`;
        dots.push({ key, x: x1 });
        if (old.has(key)) moves.push([c, old.get(key), x1]);
      });
    });
    if (animate && moves.length) {
      moves.forEach(([c, x0]) => c.setAttribute('cx', x0));
      stop = tween(600, (p) => moves.forEach(([c, x0, x1]) => c.setAttribute('cx', lerp(x0, x1, p))));
    }
  }
  seg('pairSeg', (v) => { metric = v; draw(true); });
  draw(false);
  let lastW = svg.parentNode.clientWidth;
  addEventListener('resize', () => { if (Math.abs(svg.parentNode.clientWidth - lastW) > 3) { lastW = svg.parentNode.clientWidth; draw(false); } });
})();

/* ======================================================================
   3. Every programme: a sortable, filterable table
   ====================================================================== */
(function () {
  const tbl = document.getElementById('dpTbl'); if (!tbl) return;
  const body = tbl.querySelector('tbody'), count = document.getElementById('tblCount'), q = document.getElementById('tblFind');
  const S = { u: 'all', k: 'sal', dir: -1, q: '' };
  const fmt = (n) => Math.round(n).toLocaleString('en-GB');
  function render() {
    const words = S.q.toLowerCase().split(/\s+/).filter(Boolean);
    const rs = ROWS.filter((r) => (S.u === 'all' || r.u === S.u) &&
      words.every((w) => (r.n + ' ' + fullName(r) + ' ' + r.fam + ' ' + r.fac + ' ' + r.g + ' ' + r.u).toLowerCase().includes(w)))
      .sort((a, b) => {
        const x = a[S.k], y = b[S.k];
        return (typeof x === 'string' ? x.localeCompare(y) : x - y) * S.dir || b.resp - a.resp;
      });
    body.innerHTML = rs.map((r) => {
      const mark = r.fb ? `<abbr title="${esc(r.note || '2024 figures')}">†</abbr>` : r.note ? `<abbr title="${esc(r.note)}">*</abbr>` : '';
      return `<tr${r.fb ? ' class="fb"' : ''}><td>${r.u}</td><td class="p">${esc(fullName(r))}${mark}</td>` +
        `<td><i class="sw" style="background:${GCOL[r.g]}"></i>${esc(r.g)}</td>` +
        `<td class="num"><span class="bar" style="width:${(r.ft * 0.36).toFixed(1)}px"></span>${pct(r.ft)}</td>` +
        `<td class="num">${sgd(r.sal)}</td><td class="num">${r.rr}%</td><td class="num">${fmt(r.resp)}</td></tr>`;
    }).join('') || '<tr><td colspan="7">No programme matches.</td></tr>';
    count.textContent = `${rs.length} of ${ROWS.length}`;
    tbl.querySelectorAll('th').forEach((th) => {
      const k = th.querySelector('button').dataset.k;
      if (k === S.k) th.setAttribute('aria-sort', S.dir > 0 ? 'ascending' : 'descending'); else th.removeAttribute('aria-sort');
    });
  }
  tbl.querySelectorAll('th button').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.k;
    if (S.k === k) S.dir = -S.dir; else { S.k = k; S.dir = ['u', 'n', 'g'].includes(k) ? 1 : -1; }
    render();
  }));
  seg('tblSeg', (v) => { S.u = v; render(); });
  if (q) q.addEventListener('input', () => { S.q = q.value; render(); });
  render();
})();
