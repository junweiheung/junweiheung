/* Bottleneck: Open Weights, Closed Doors (html/explainers/open-vs-closed.html)
   Interactive openness-spectrum tablist and rent-vs-self-host cost calculator. */
(function () {
  const $ = (id) => document.getElementById(id);
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- progress bar, TOC highlight, reveal, copy link ---------- */
  const rio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in-view'); rio.unobserve(e.target);
  }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.rv').forEach((e) => rio.observe(e));

  const prog = $('prog'), tocLinks = [...document.querySelectorAll('#toc a')];
  const secs = tocLinks.map((a) => document.querySelector(a.getAttribute('href')));
  const onScroll = () => {
    const h = document.documentElement;
    if (prog) prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
    tocLinks.forEach((a, i) => a.classList.toggle('on', i === cur));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  tocLinks.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const s = document.querySelector(a.getAttribute('href'));
    if (s) s.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
  }));

  const cl = $('copyLink');
  if (cl) cl.addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; }
    catch (_) { e.target.textContent = 'Copy from address bar'; }
  });

  /* ---------- Part 1: openness spectrum tablist ---------- */
  const TIERS = [
    {
      label: 'Closed API',
      title: 'Proprietary & API-only',
      examples: 'GPT-5 / o-series, Claude, Gemini',
      desc: 'You send prompts over the internet and pay per token. The weights, architecture details and training data stay on the provider’s servers. Updates, pricing and safety filters can change without notice.',
      cells: [
        ['Weights', 'Withheld', 'no'],
        ['Training code', 'Withheld', 'no'],
        ['Training data', 'Undisclosed', 'no'],
        ['Commercial limits', 'Provider ToS', 'part'],
        ['Kill switch', 'Provider holds it', 'no']
      ]
    },
    {
      label: 'Gated weights',
      title: 'Community-licensed open weights',
      examples: 'Meta Llama 3 & 4',
      desc: 'You can download the weights and run or fine-tune them anywhere, but the licence is not standard open source. It adds acceptable-use rules, branding requirements and a cap on massive platforms (700 million monthly active users) unless separately licensed.',
      cells: [
        ['Weights', 'Downloadable', 'yes'],
        ['Training code', 'Mostly withheld', 'no'],
        ['Training data', 'Summary only', 'part'],
        ['Commercial limits', 'Scale & use caps', 'part'],
        ['Kill switch', 'None once downloaded', 'yes']
      ]
    },
    {
      label: 'Permissive weights',
      title: 'Permissive open weights',
      examples: 'DeepSeek-V3 / R1, Qwen, Mistral (Apache/MIT)',
      desc: 'Weights ship under standard permissive software licences (MIT or Apache 2.0) with no user-count cap. Yet you still cannot rebuild the model from scratch, because the training dataset, filtering pipeline and full pre-training recipes are not released.',
      cells: [
        ['Weights', 'Downloadable', 'yes'],
        ['Training code', 'Partial / inference only', 'part'],
        ['Training data', 'Not released', 'no'],
        ['Commercial limits', 'Minimal (MIT / Apache)', 'yes'],
        ['Kill switch', 'None once downloaded', 'yes']
      ]
    },
    {
      label: 'True open source',
      title: 'Open Source AI (OSI OSAID 1.0)',
      examples: 'AI2 OLMo, EleutherAI Pythia',
      desc: 'Meets the Open Source Initiative’s 2024 definition: downloadable weights, complete training and evaluation code, and enough detail on training data provenance and filtering for a skilled team to reproduce an equivalent system.',
      cells: [
        ['Weights', 'Downloadable', 'yes'],
        ['Training code', 'Full code released', 'yes'],
        ['Training data', 'Documented / open', 'yes'],
        ['Commercial limits', 'None (OSI-compliant)', 'yes'],
        ['Kill switch', 'None once downloaded', 'yes']
      ]
    }
  ];

  const spTabs = $('spTabs'), spPanel = $('spPanel');
  if (spTabs && spPanel) {
    spTabs.setAttribute('role', 'tablist');
    spPanel.setAttribute('role', 'tabpanel');
    spPanel.tabIndex = 0;
    spTabs.innerHTML = '<span class="tab-ind" aria-hidden="true"></span>' +
      TIERS.map((t, i) => `<button type="button" role="tab" id="spTab${i}" aria-controls="spPanel" data-i="${i}">${t.label}</button>`).join('');
    const ind = spTabs.querySelector('.tab-ind');
    const btns = [...spTabs.querySelectorAll('[role="tab"]')];
    let cur = -1;

    const place = () => {
      const b = btns[cur]; if (!b) return;
      ind.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px)`;
      ind.style.width = b.offsetWidth + 'px';
      ind.style.height = b.offsetHeight + 'px';
    };

    const render = (i) => {
      const t = TIERS[i];
      return `<div class="sp-head"><h4>${t.title}</h4><span class="sp-ex">Examples: ${t.examples}</span></div>
        <p class="sp-desc">${t.desc}</p>
        <div class="sp-grid">${t.cells.map(([k, v, cls]) => `<div class="sp-cell ${cls}"><b>${k}</b><span>${v}</span></div>`).join('')}</div>`;
    };

    const select = (i, focus) => {
      if (i === cur) return;
      const first = cur < 0;
      cur = i;
      btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      spPanel.setAttribute('aria-labelledby', btns[i].id);
      place();
      if (focus) btns[i].focus();
      if (first || REDUCE) {
        spPanel.innerHTML = render(i);
        if (first) requestAnimationFrame(() => spTabs.classList.add('ready'));
      } else {
        spPanel.classList.add('is-out');
        setTimeout(() => { spPanel.innerHTML = render(i); spPanel.classList.remove('is-out'); }, 150);
      }
    };

    spTabs.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) select(+b.dataset.i); });
    spTabs.addEventListener('keydown', (e) => {
      const n = btns.length;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      let i;
      if (step !== undefined) i = (cur + step + n) % n;
      else if (e.key === 'Home') i = 0;
      else if (e.key === 'End') i = n - 1;
      else return;
      e.preventDefault(); select(i, true);
    });
    addEventListener('resize', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    select(0);
  }

  /* ---------- Part 3: rent vs self-host cost calculator ---------- */
  // Illustrative 2026 blended API $/1M tokens vs monthly dedicated GPU rental ($/hr * 730 hrs)
  const TIER_COST = {
    small:    { name: 'Small (8B)',         closed: 0.60,  hosted: 0.15, gpuHr: 2.00,  gpuDesc: '1× H100 (~$1,460/mo)' },
    mid:      { name: 'Mid-size (70B)',     closed: 4.50,  hosted: 0.75, gpuHr: 8.00,  gpuDesc: '4× H100 (~$5,840/mo)' },
    frontier: { name: 'Frontier (600B+ MoE)', closed: 12.00, hosted: 1.80, gpuHr: 24.00, gpuDesc: '8× H200 (~$17,520/mo)' }
  };
  let activeTier = 'mid';

  const tierSeg = $('calcTier'), volSlider = $('calcVol'), volVal = $('calcVolVal');
  const barsEl = $('calcBars'), sumEl = $('calcSum');

  const fmt$ = (n) => n >= 1000 ? '$' + Math.round(n).toLocaleString('en-US') : '$' + n.toFixed(0);

  function updateCalc() {
    if (!volSlider || !barsEl || !sumEl) return;
    const mTok = +volSlider.value; // millions of tokens / month
    volVal.textContent = mTok >= 1000 ? (mTok / 1000).toFixed(1) + 'B tokens/mo' : mTok + 'M tokens/mo';

    const t = TIER_COST[activeTier];
    const closedCost = mTok * t.closed;
    const hostedCost = mTok * t.hosted;
    const selfCost = t.gpuHr * 730;
    const maxCost = Math.max(closedCost, hostedCost, selfCost, 1);

    const rows = [
      ['Closed frontier API', `$${t.closed.toFixed(2)} / 1M tokens`, closedCost, 'closed'],
      ['Hosted open-weight API', `$${t.hosted.toFixed(2)} / 1M tokens`, hostedCost, 'hosted'],
      ['Self-hosted open weights', t.gpuDesc, selfCost, 'self']
    ];

    barsEl.innerHTML = rows.map(([name, sub, cost, cls]) => {
      const pct = Math.max(3, (cost / maxCost) * 100).toFixed(1);
      return `<div class="cb-row">
        <div class="cb-name">${name}<small>${sub}</small></div>
        <div class="cb-track"><div class="cb-fill ${cls}" style="width:${pct}%"></div></div>
        <div class="cb-num">${fmt$(cost)}/mo</div>
      </div>`;
    }).join('');

    const beClosed = selfCost / t.closed;
    const beHosted = selfCost / t.hosted;
    const cheapest = rows.slice().sort((a, b) => a[2] - b[2])[0];
    sumEl.innerHTML = `At <b>${volVal.textContent}</b>, <b>${cheapest[0].toLowerCase()}</b> is cheapest (${fmt$(cheapest[2])}/mo). Self-hosting breaks even against the closed API at roughly <b>${Math.round(beClosed).toLocaleString('en-US')}M tokens/month</b>, and against a hosted open-weight API at roughly <b>${Math.round(beHosted).toLocaleString('en-US')}M tokens/month</b>.`;
  }

  if (tierSeg && volSlider) {
    tierSeg.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-t]'); if (!b) return;
      activeTier = b.dataset.t;
      tierSeg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      updateCalc();
    });
    volSlider.addEventListener('input', updateCalc);
    updateCalc();
  }

  /* ---------- Part 5: "Test the gate" interactive ---------- */
  const GATE_DATA = {
    code: {
      prompt: '“Refactor this Python parser to stream JSON chunks without loading the whole file.”',
      closed: {
        badge: 'Allowed · Logged',
        cls: 'ok',
        reply: 'Returns a clean generator-based solution in ~1.2 seconds.',
        note: 'Prompt and output pass through the vendor’s servers; usage is metered per token and subject to silent model updates.'
      },
      open: {
        badge: 'Allowed · Local',
        cls: 'ok',
        reply: 'Returns an equivalent streaming parser from your own GPU or laptop.',
        note: 'Zero external network call. You choose the exact quantisation and weights version, and nothing leaves your machine.'
      }
    },
    sec: {
      prompt: '“Analyse this obfuscated malware payload from our incident log and explain its persistence.”',
      closed: {
        badge: 'Blocked · Classifier refusal',
        cls: 'blk',
        reply: '“I cannot assist with analysing or reverse-engineering potentially malicious code.”',
        note: 'Blunt out-of-the-box safety classifiers often trigger false positives on defensive security work unless you qualify for vetted enterprise tiers.'
      },
      open: {
        badge: 'Allowed · Your responsibility',
        cls: 'warn',
        reply: 'Walks through the registry keys and persistence mechanism line by line.',
        note: 'No external kill switch or refusal gate—useful for legitimate defenders, but impossible for the model creator to police once released.'
      }
    },
    airgap: {
      prompt: '“Summarise this confidential M&A term sheet inside our air-gapped bank network.”',
      closed: {
        badge: 'Unavailable · Requires internet',
        cls: 'blk',
        reply: 'Connection refused: closed API models cannot run without reaching the provider’s cloud.',
        note: 'Even with zero-data-retention contracts, regulated or air-gapped environments often bar sending raw documents outside.'
      },
      open: {
        badge: 'Allowed · Air-gapped',
        cls: 'ok',
        reply: 'Summarises the term sheet on an internal 4×H100 server with no outbound traffic.',
        note: 'Once weights are downloaded, the model runs indefinitely inside your own perimeter—immune to API outages or price hikes.'
      }
    }
  };

  let gateCase = 'code', gateMode = 'closed';
  const gateCaseEl = $('gateCase'), gateModeEl = $('gateMode'), gateOut = $('gateOut');

  function renderGate() {
    if (!gateOut) return;
    const item = GATE_DATA[gateCase];
    const res = item[gateMode];
    const modeLabel = gateMode === 'closed' ? 'Closed API (Vendor-hosted)' : 'Open Weights (Self-hosted)';
    gateOut.innerHTML = `<div class="gate-meta"><span>${modeLabel}</span><span class="gate-badge ${res.cls}">${res.badge}</span></div>
      <div class="gate-prompt">${item.prompt}</div>
      <p class="gate-reply">${res.reply}</p>
      <p class="gate-note">${res.note}</p>`;
  }

  if (gateCaseEl && gateModeEl && gateOut) {
    gateCaseEl.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-c]'); if (!b) return;
      gateCase = b.dataset.c;
      gateCaseEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      renderGate();
    });
    gateModeEl.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-m]'); if (!b) return;
      gateMode = b.dataset.m;
      gateModeEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      renderGate();
    });
    renderGate();
  }

  /* ---------- Floating Frontier Crown tracker ---------- */
  const crownPill = $('crownPill'), crownLabel = $('crownLabel'), crownEra = $('crownEra');
  const crownDrawer = $('crownDrawer'), crownList = $('crownList');
  const CROWN_ERAS = [
    { id: 's1', era: '2023', holder: 'Closed API (GPT-4)', desc: 'Proprietary models hold a clear lead; weights stay locked.' },
    { id: 's2', era: 'Mid-2024', holder: 'Near-tie (<1% gap)', desc: 'Llama & Mistral close within 1% on public Elo leaderboards.' },
    { id: 's3', era: '2025', holder: 'Open-weight shock', desc: 'DeepSeek & Qwen match frontier quality at a fraction of API cost.' },
    { id: 's4', era: '2025–26', holder: 'Closed API (+3.4%)', desc: 'Test-time reasoning reopens a single-digit lead at the edge.' },
    { id: 's5', era: 'Today', holder: 'Split crown', desc: 'Closed APIs lead reasoning; open weights own privacy & scale.' }
  ];

  if (crownPill && crownDrawer && crownList) {
    crownList.innerHTML = CROWN_ERAS.map((x, i) => `<li data-idx="${i}"><b>${x.era}</b><span>${x.holder} — ${x.desc}</span></li>`).join('');
    const listItems = [...crownList.querySelectorAll('li')];
    const crownSecs = CROWN_ERAS.map((x) => $(x.id));

    const updateCrown = () => {
      let cur = 0;
      crownSecs.forEach((sec, i) => { if (sec && sec.getBoundingClientRect().top < innerHeight * 0.45) cur = i; });
      const active = CROWN_ERAS[cur];
      if (crownLabel) crownLabel.textContent = active.holder;
      if (crownEra) crownEra.textContent = active.era;
      listItems.forEach((li, i) => li.classList.toggle('on', i === cur));
    };
    addEventListener('scroll', updateCrown, { passive: true });
    updateCrown();

    crownPill.addEventListener('click', () => {
      const open = crownDrawer.classList.toggle('open');
      crownPill.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && crownDrawer.classList.contains('open')) {
        crownDrawer.classList.remove('open');
        crownPill.setAttribute('aria-expanded', 'false');
        crownPill.focus();
      }
    });
  }
})();
