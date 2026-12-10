/* Bottleneck: Thirteen Famous Effects, Tested (html/explainers/psych-effects.html)
   Page chrome (reveal, progress, contents, copy link) and the filters on the effect grid.
   The grid itself is plain HTML, so it reads fine with JavaScript off. */
(function () {
  const $ = (id) => document.getElementById(id);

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
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  tocLinks.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); const s = document.querySelector(a.getAttribute('href')); if (s) s.scrollIntoView({ behavior: smooth }); }));
  const cl = $('copyLink');
  if (cl) cl.addEventListener('click', async (e) => { try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; } catch (_) { e.target.textContent = 'Copy from address bar'; } });

  /* ---------------- grid filters: verdict (class v1–v4) and area (data-a) ---------------- */
  const items = [...document.querySelectorAll('#grid li')], none = $('gridNone');
  const state = { v: 'all', a: 'all' };
  function apply() {
    let shown = 0;
    items.forEach((li) => {
      const ok = (state.v === 'all' || li.classList.contains(state.v)) && (state.a === 'all' || li.dataset.a === state.a);
      li.hidden = !ok; if (ok) shown++;
    });
    if (none) none.hidden = shown > 0;
  }
  [['fv', 'v'], ['fa', 'a']].forEach(([id, key]) => {
    const grp = $(id); if (!grp) return;
    grp.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      grp.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      state[key] = b.dataset.v; apply();
    });
  });
})();
