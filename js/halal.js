/* Halal food explainer: reveal-on-scroll, progress bar, TOC, copy link, and the
   pinned supply-chain scrollytelling graphic (where halal status can break). */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.flow').forEach((chain) => {
  [...chain.children].forEach((child, i) => child.style.setProperty('--i', i));
});

const rio = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in-view');
  rio.unobserve(e.target);
}), { threshold: 0.15 });
document.querySelectorAll('.rv, #qs').forEach((e) => rio.observe(e));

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

/* ---------------- The pinned supply-chain graphic ---------------- */
(function () {
  const svg = document.getElementById('chainSvg'); if (!svg) return;
  const steps = [...document.querySelectorAll('#chainSteps .step')];
  const titleEl = document.getElementById('chainTitle');
  const subEl = document.getElementById('chainSub');
  if (!steps.length) return;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const tx = (p, x, y, s, a = {}) => { const t = el('text', Object.assign({ x, y, 'font-family': 'Inter' }, a), p); t.textContent = s; return t; };

  // six stages of the chain; each can keep or break halal status
  const STAGES = [
    { k: 'source', label: 'The animal', sub: 'A permitted species, alive and healthy' },
    { k: 'slaughter', label: 'Slaughter', sub: 'Dhabihah: the cut, the name, the blood' },
    { k: 'process', label: 'Processing', sub: 'Additives, enzymes, carriers' },
    { k: 'transport', label: 'Transport & store', sub: 'Kept apart from haram goods' },
    { k: 'kitchen', label: 'Kitchen', sub: 'Shared fryers, grills and utensils' },
    { k: 'cert', label: 'Certificate', sub: 'Audited end to end, or not' }
  ];
  const W = 460, H = 520, PAD = 30, n = STAGES.length;
  const gap = (H - PAD * 2) / (n - 1);
  const cx = 150;
  const Y = (i) => PAD + i * gap;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  // connecting spine
  el('line', { x1: cx, y1: Y(0), x2: cx, y2: Y(n - 1), stroke: '#2a2a2e', 'stroke-width': 3 }, svg);

  const nodes = STAGES.map((s, i) => {
    const g = el('g', {}, svg);
    const ring = el('circle', { cx, cy: Y(i), r: 15, fill: '#15151a', stroke: '#4a4a52', 'stroke-width': 2, class: 'cn-ring' }, g);
    const num = tx(g, cx, Y(i) + 4, String(i + 1), { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#cfcbc3', class: 'cn-num' });
    const lab = tx(g, cx + 28, Y(i) - 2, s.label, { 'font-size': 14, 'font-weight': 700, fill: '#e7e3da', class: 'cn-lab' });
    const sub = tx(g, cx + 28, Y(i) + 15, s.sub, { 'font-size': 11, fill: '#8d8a84', class: 'cn-sub' });
    // "can break" marker, hidden until active
    const mark = tx(g, cx - 26, Y(i) + 4, '\u2715', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: '#c2412d', opacity: 0, class: 'cn-x' });
    return { ring, num, lab, sub, mark };
  });

  function activate(i) {
    nodes.forEach((nd, k) => {
      const on = k === i, done = k < i;
      nd.ring.setAttribute('fill', on ? '#c2412d' : (done ? '#3a2420' : '#15151a'));
      nd.ring.setAttribute('stroke', on ? '#e0b65a' : '#4a4a52');
      nd.ring.setAttribute('r', on ? 17 : 15);
      nd.num.setAttribute('fill', on ? '#fff' : '#cfcbc3');
      nd.lab.setAttribute('fill', on ? '#fff' : (done ? '#cfcbc3' : '#6f6c66'));
      nd.sub.setAttribute('fill', on ? '#e7e3da' : '#6f6c66');
      nd.mark.setAttribute('opacity', (on && i > 0) ? 1 : 0);
    });
    if (titleEl) titleEl.textContent = STAGES[i].label;
    if (subEl) subEl.textContent = STAGES[i].sub;
  }

  let active = -1;
  function setActive(i) { if (i !== active) { active = i; activate(i); } }
  setActive(0);

  const sio = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { const i = steps.indexOf(e.target); if (i >= 0) { steps.forEach((s) => s.classList.remove('on')); e.target.classList.add('on'); setActive(i); } } });
  }, { threshold: 0.6, rootMargin: '-20% 0px -20% 0px' });
  steps.forEach((s) => sio.observe(s));
})();
