/* Bottleneck: Swiping Abroad (html/explainers/card-abroad.html)
   Page chrome (reveal, progress, contents, copy link), the fee bars and the cost calculator. */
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
  tocLinks.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); const s = document.querySelector(a.getAttribute('href')); if (s) s.scrollIntoView({ behavior: 'smooth' }); }));
  const cl = $('copyLink');
  if (cl) cl.addEventListener('click', async (e) => { try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; } catch (_) { e.target.textContent = 'Copy from address bar'; } });

  /* ---------------- the routes ----------------
     `pct(dcc)` is the extra cost over the exchange rate, in percent of the purchase.
     Fees: DBS 1% network + 2.25% bank; DCC = merchant markup on the amount, then DBS's 1% on the SGD charge;
     Live Fresh Student: 3.25% fee less 0.3% base cashback. Illustrative rate below. */
  const RATE = 1.29; // S$ per US$, illustrative
  const ROUTES = [
    { n: 'Bank card, “Pay in SGD”', s: 'merchant markup + 1% bank fee', k: 'bad', pct: (d) => ((1 + d / 100) * 1.01 - 1) * 100 },
    { n: 'Bank card, pay in USD', s: '1% network + 2.25% bank', k: 'mid', pct: () => 3.25 },
    { n: 'DBS Live Fresh Student', s: '3.25% fee, 0.3% back', k: 'mid', pct: () => 2.95 },
    { n: 'Trust card', s: 'Visa rate, no fee', k: 'good', pct: () => 0 },
    { n: 'YouTrip or bank wallet', s: 'US$ held in advance, no fee', k: 'good', pct: () => 0 }
  ];
  const sgd = (v) => 'S$' + v.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pc = (v) => (Math.round(v * 100) / 100).toLocaleString('en-SG', { maximumFractionDigits: 2 }) + '%';

  function rows(usd, dcc) {
    const base = usd * RATE;
    const data = ROUTES.map((r) => ({ r, p: r.pct(dcc), extra: base * r.pct(dcc) / 100 }));
    const max = Math.max(...data.map((d) => d.extra)) || 1;
    return data.map(({ r, p, extra }) => `<div class="bar-r ${r.k}"><span class="bar-n">${r.n}<small>${r.s}</small></span><span class="bar-t"><i style="--v:${Math.max(extra / max * 100, p ? 1 : 0)}%"></i></span><span class="bar-v">+${sgd(extra)}<small>${pc(p)}</small></span></div>`).join('');
  }

  /* Part 6: fixed US$100 at the study-average markup */
  const nb = $('netBars');
  if (nb) nb.innerHTML = rows(100, 7.6);

  /* Part 7: the calculator */
  const amt = $('cAmt'), out = $('calcOut'), dccEl = $('cDcc');
  if (amt && out && dccEl) {
    let dcc = 7.6;
    const draw = () => {
      const usd = +amt.value, base = usd * RATE;
      $('cAmtV').textContent = 'US$' + usd.toLocaleString('en-US');
      const worst = ROUTES[0].pct(dcc) / 100 * base, std = 0.0325 * base;
      out.innerHTML = `<p class="calc-say">At S$${RATE.toFixed(2)} per US dollar, US$${usd.toLocaleString('en-US')} is <b>${sgd(base)}</b> before any fees. An ordinary bank card adds <b>${sgd(std)}</b>; pressing “Pay in SGD” adds about <b>${sgd(worst)}</b>. A no-fee card or wallet adds nothing on top of its exchange rate.</p>` + rows(usd, dcc);
    };
    amt.addEventListener('input', draw);
    dccEl.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      dccEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      dcc = +b.dataset.v; draw();
    });
    draw();
  }
})();
