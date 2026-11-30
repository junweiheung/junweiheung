/* Bottleneck: Open Weights, Closed Doors (html/explainers/open-vs-closed.html)
   Openness-spectrum tablist, rent-vs-self-host cost calculator and the "Test the gate" comparison. */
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

  /* ---------- shared: ARIA tablist with sliding indicator ---------- */
  // Wires up the buttons inside `el` as tabs controlling `panelId`.
  // onSelect(index, button, isFirst) runs whenever the selection changes.
  function tablist(el, panelId, initial, onSelect) {
    el.setAttribute('role', 'tablist');
    const btns = [...el.querySelectorAll('button')];
    const ind = document.createElement('span');
    ind.className = 'tab-ind'; ind.setAttribute('aria-hidden', 'true');
    el.prepend(ind);
    btns.forEach((b, i) => {
      b.setAttribute('role', 'tab');
      if (!b.id) b.id = el.id + 'Tab' + i;
      b.setAttribute('aria-controls', panelId);
    });
    let cur = -1;
    const place = () => {
      const b = btns[cur]; if (!b) return;
      ind.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px)`;
      ind.style.width = b.offsetWidth + 'px';
      ind.style.height = b.offsetHeight + 'px';
    };
    const select = (i, focus) => {
      if (i === cur) return;
      const first = cur < 0;
      cur = i;
      btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      place();
      if (focus) btns[i].focus();
      if (first) requestAnimationFrame(() => el.classList.add('ready'));
      onSelect(i, btns[i], first);
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[role="tab"]'); if (b) select(btns.indexOf(b)); });
    el.addEventListener('keydown', (e) => {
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
    select(initial);
    return btns;
  }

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
      examples: 'DeepSeek-R1, Qwen3, OpenAI gpt-oss, many Mistral models',
      desc: 'Weights ship under standard permissive software licences (MIT or Apache 2.0) with no user-count cap, though not every release from these labs does. Yet you still cannot rebuild the model from scratch, because the training dataset, filtering pipeline and full pre-training recipes are not released.',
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
    spPanel.setAttribute('role', 'tabpanel');
    spPanel.tabIndex = 0;
    spTabs.innerHTML = TIERS.map((t, i) => `<button type="button" id="spTab${i}">${t.label}</button>`).join('');

    const render = (t) => `<div class="sp-head"><h4>${t.title}</h4><span class="sp-ex">Examples: ${t.examples}</span></div>
        <p class="sp-desc">${t.desc}</p>
        <div class="sp-grid">${t.cells.map(([k, v, cls]) => `<div class="sp-cell ${cls}"><b>${k}</b><span>${v}</span></div>`).join('')}</div>`;

    tablist(spTabs, 'spPanel', 0, (i, b, first) => {
      spPanel.setAttribute('aria-labelledby', b.id);
      if (first || REDUCE) { spPanel.innerHTML = render(TIERS[i]); return; }
      spPanel.classList.add('is-out');
      setTimeout(() => { spPanel.innerHTML = render(TIERS[i]); spPanel.classList.remove('is-out'); }, 150);
    });
  }

  /* ---------- Part 3: rent vs self-host cost calculator ---------- */
  // List prices checked 30 Nov 2026 (see source 7). API $/1M tokens are OpenRouter input/output
  // prices blended at 3 input : 1 output. GPU rental is Lambda on-demand $/GPU-hour x 730 hours.
  const blend = (inp, out) => (3 * inp + out) / 4;
  const HOURS = 730;
  const TIER_COST = {
    small: {
      closed: { name: 'GPT-5 mini', rate: blend(0.25, 2.00) },
      hosted: { name: 'Llama 3.1 8B', rate: blend(0.05, 0.08) },
      gpus: 1, gpuHr: 4.89, gpuName: 'H100'
    },
    mid: {
      closed: { name: 'Claude Sonnet 5.5', rate: blend(2.00, 10.00) },
      hosted: { name: 'Llama 3.3 70B', rate: blend(0.59, 0.79) },
      gpus: 4, gpuHr: 4.79, gpuName: 'H100'
    },
    frontier: {
      closed: { name: 'GPT-5.5', rate: blend(5.00, 30.00) },
      hosted: { name: 'GLM-5', rate: blend(1.00, 3.20) },
      gpus: 8, gpuHr: 7.69, gpuName: 'B200'
    }
  };
  const TIER_KEYS = ['small', 'mid', 'frontier'];
  let activeTier = 'mid';

  const tierTabs = $('calcTier'), volSlider = $('calcVol'), volVal = $('calcVolVal');
  const barsEl = $('calcBars'), sumEl = $('calcSum'), calcOut = $('calcOut');

  const fmt$ = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const rate$ = (n) => '$' + (n < 0.1 ? n.toFixed(3) : n.toFixed(2));
  // Millions of tokens -> "500M" / "3.5B" / "62B"
  const bil = (m) => (m >= 10000 ? Math.round(m / 1000) : +(m / 1000).toFixed(1));
  const fmtTok = (m) => (m >= 1000 ? bil(m) + 'B' : Math.round(m) + 'M');
  const fmtTokWords = (m) => (m >= 1000 ? bil(m) + ' billion' : Math.round(m) + ' million');
  // The slider is logarithmic: 0..300 maps to 50M..50B tokens a month (100 = 500M), rounded to two significant figures.
  const sliderToTok = (x) => {
    const v = 50 * Math.pow(10, x / 100);
    const mag = Math.pow(10, Math.floor(Math.log10(v)) - 1);
    return Math.round(v / mag) * mag;
  };

  function updateCalc() {
    if (!volSlider || !barsEl || !sumEl) return;
    const mTok = sliderToTok(+volSlider.value); // millions of tokens a month
    volVal.textContent = fmtTok(mTok) + ' tokens/mo';
    volSlider.setAttribute('aria-valuetext', fmtTokWords(mTok) + ' tokens a month');

    const t = TIER_COST[activeTier];
    const selfCost = t.gpus * t.gpuHr * HOURS;
    const rows = [
      { label: 'Closed API', sub: `${t.closed.name} · ${rate$(t.closed.rate)} / 1M tokens`, cost: mTok * t.closed.rate, cls: 'closed', inText: 'a closed API' },
      { label: 'Hosted open-weight API', sub: `${t.hosted.name} · ${rate$(t.hosted.rate)} / 1M tokens`, cost: mTok * t.hosted.rate, cls: 'hosted', inText: 'a hosted open-weight API' },
      { label: 'Self-hosted open weights', sub: `${t.gpus}× ${t.gpuName} at $${t.gpuHr.toFixed(2)}/GPU-hour`, cost: selfCost, cls: 'self', inText: 'self-hosting' }
    ];
    const maxCost = Math.max(...rows.map((r) => r.cost), 1);

    barsEl.innerHTML = rows.map((r) => {
      const pct = Math.max(2, (r.cost / maxCost) * 100).toFixed(1);
      return `<div class="cb-row">
        <div class="cb-name">${r.label}<small>${r.sub}</small></div>
        <div class="cb-track"><div class="cb-fill ${r.cls}" style="width:${pct}%"></div></div>
        <div class="cb-num">${fmt$(r.cost)}/mo</div>
      </div>`;
    }).join('');

    const beClosed = selfCost / t.closed.rate;
    const beHosted = selfCost / t.hosted.rate;
    const cheapest = rows.slice().sort((a, b) => a.cost - b.cost)[0];
    sumEl.innerHTML = `At <b>${volVal.textContent}</b>, <b>${cheapest.inText}</b> is cheapest (${fmt$(cheapest.cost)}/mo). ` +
      `Self-hosting breaks even with the closed API at about <b>${fmtTok(beClosed)} tokens a month</b>, ` +
      `and with the hosted open-weight API only at about <b>${fmtTok(beHosted)}</b>.`;
  }

  if (tierTabs && volSlider && calcOut) {
    calcOut.setAttribute('role', 'tabpanel');
    calcOut.setAttribute('aria-live', 'polite');
    tablist(tierTabs, 'calcOut', TIER_KEYS.indexOf(activeTier), (i, b) => {
      activeTier = b.dataset.t;
      calcOut.setAttribute('aria-labelledby', b.id);
      updateCalc();
    });
    volSlider.addEventListener('input', updateCalc);
  }

  /* ---------- Part 5: "Test the gate" interactive ---------- */
  const GATE_DATA = {
    code: {
      prompt: '“Refactor this Python parser to stream JSON chunks without loading the whole file.”',
      closed: {
        badge: 'Allowed · Logged',
        cls: 'ok',
        reply: 'Returns a clean generator-based solution.',
        note: 'Prompt and output pass through the vendor’s servers; usage is metered per token, and the model behind the API can change between versions.'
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
        badge: 'Usually allowed',
        cls: 'warn',
        reply: 'Usually walks through the payload, but may hedge or decline if the request looks like building or spreading malware rather than defending against it.',
        note: 'Each provider sets its own refusal rules and can change them between model versions, so a request that works today may be declined after an update. The provider also sees, and can log, the payload.'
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
    const modeLabel = gateMode === 'closed' ? 'Closed API (vendor-hosted)' : 'Open weights (self-hosted)';
    gateOut.innerHTML = `<div class="gate-meta"><span>${modeLabel}</span><span class="gate-badge ${res.cls}">${res.badge}</span></div>
      <div class="gate-prompt">${item.prompt}</div>
      <p class="gate-reply">${res.reply}</p>
      <p class="gate-note">${res.note}</p>`;
  }

  if (gateCaseEl && gateModeEl && gateOut) {
    gateOut.setAttribute('role', 'tabpanel');
    tablist(gateCaseEl, 'gateOut', 0, (i, b) => {
      gateCase = b.dataset.c;
      gateOut.setAttribute('aria-labelledby', b.id);
      renderGate();
    });
    tablist(gateModeEl, 'gateOut', 0, (i, b) => { gateMode = b.dataset.m; renderGate(); });
  }
})();
