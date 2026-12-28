/* Roman Empire explainer: a scrollytelling timeline, 44 BC to AD 476.
   Left (top on phones): a map of the Roman provinces, simplified into regions, coloured by who held them.
   Right: the story at each step, plus the life of one person the reader picks.
   A leaner copy of the Three Kingdoms engine (js/three-kingdoms.js), English only; it reuses
   css/three-kingdoms.css for the map, steps and cast chart. Data: js/roman-empire-data.js. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NARROW = matchMedia('(max-width: 900px)').matches;

/* ---------------- page basics: reveal, progress bar, TOC, copy link ---------------- */
const rio = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in-view');
  rio.unobserve(e.target);
}), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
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
const srcBtn = document.getElementById('srcBtn');
if (srcBtn) srcBtn.addEventListener('click', () => document.getElementById('sources').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));

const SVGNS = 'http://www.w3.org/2000/svg';
const mk = (t, a, p) => { const e = document.createElementNS(SVGNS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
const say = (p, x, y, str, a = {}) => { const t = mk('text', Object.assign({ x, y, 'font-family': 'Inter' }, a), p); t.textContent = str; return t; };
const fmtY = (y) => (y < 0 ? `${-y} BC` : `AD ${y}`);

/* ================= DATA ================= */

/* Regions: groups of Roman provinces, drawn as rough [lon, lat] outlines that share their land borders.
   Sea edges are pushed out to sea; the coastline clip trims them. Islands go with the nearest region
   (Sicily, Sardinia and Corsica with Italy; Crete with Greece; Cyprus with Anatolia). */
const REG = {
  hisp: { n: 'Hispania', p: [[-10, 44.5], [-1.8, 43.4], [0, 42.8], [3.2, 42.4], [3.8, 42], [4.6, 40], [1.2, 38.2], [-2.3, 36.6], [-5.3, 35.97], [-6.0, 35.97], [-6.6, 36.3], [-10, 36.6]] },
  gallS: { n: 'Southern Gaul', p: [[-1.8, 43.4], [-2.6, 45.5], [-3, 47.2], [0.5, 47.3], [3, 46.8], [4.8, 46.2], [6.2, 46.3], [7.1, 45.9], [6.9, 44.5], [7.5, 43.75], [7, 43.2], [4, 42.9], [3.2, 42.4], [0, 42.8]] },
  gallN: { n: 'Northern Gaul', p: [[-3, 47.2], [-5.5, 48.6], [-2, 49.9], [0.5, 49.9], [1.7, 51.1], [3, 51.5], [4.2, 52.35], [4.4, 52.25], [5.1, 52.09], [5.9, 51.85], [6.45, 51.66], [6.96, 50.94], [7.1, 50.7], [7.6, 50.36], [7.9, 49.97], [8.27, 50], [8.4, 49.3], [7.75, 48.58], [7.6, 47.56], [6.2, 46.3], [4.8, 46.2], [3, 46.8], [0.5, 47.3]] },
  brit: { n: 'Britannia', p: [[-6.5, 49.8], [0.5, 50.4], [1.45, 51.0], [2.2, 51.6], [2, 53], [-0.3, 54.7], [-1.0, 55.0], [-3.2, 54.95], [-3.8, 54.6], [-5, 54.3], [-5.5, 53], [-5.6, 51.8]] },
  germ: { n: 'Germania', p: [[4.2, 52.35], [4.8, 53.2], [6, 53.8], [8.5, 54.1], [8.8, 53.95], [10, 53.55], [11.6, 52.1], [13.7, 51], [12.1, 49], [10, 48.4], [9.4, 47.65], [7.6, 47.56], [7.75, 48.58], [8.4, 49.3], [8.27, 50], [7.9, 49.97], [7.6, 50.36], [7.1, 50.7], [6.96, 50.94], [6.45, 51.66], [5.9, 51.85], [5.1, 52.09], [4.4, 52.25]] },
  raetia: { n: 'Raetia & Noricum', p: [[7.1, 45.9], [6.2, 46.3], [7.6, 47.56], [9.4, 47.65], [10, 48.4], [12.1, 49], [13.4, 48.6], [15.9, 48.4], [16.0, 47.3], [15.5, 46.6], [13.7, 46.5], [12.5, 46.7], [10.5, 46.6], [8.5, 46.4]] },
  italia: { n: 'Italia', p: [[7.5, 43.75], [6.9, 44.5], [7.1, 45.9], [8.5, 46.4], [10.5, 46.6], [12.5, 46.7], [13.7, 46.5], [13.8, 45.6], [14.3, 45.2], [13.6, 44.6], [16.5, 42.2], [18.8, 40], [17, 38.5], [15.7, 36.4], [12, 36.4], [11.8, 38], [10, 38.5], [8, 38.7], [7.9, 41.3], [8.3, 43.2]] },
  illyr: { n: 'Pannonia & Dalmatia', p: [[13.7, 46.5], [15.5, 46.6], [16.0, 47.3], [15.9, 48.4], [16.6, 48.35], [17.1, 48.2], [18.1, 47.85], [18.8, 47.85], [19.15, 47.55], [19.0, 46.0], [19.3, 45.2], [20.4, 44.8], [19.4, 43.2], [19.4, 41.7], [17, 42.6], [14.8, 44.3], [14.3, 45.2], [13.8, 45.6]] },
  dacia: { n: 'Dacia', p: [[20.3, 46.1], [21.5, 47.5], [24.5, 47.9], [26, 46.6], [25.8, 45.3], [24.5, 44.9], [24.4, 43.7], [22.9, 44.0], [22.6, 44.6], [21.4, 44.75]] },
  moesia: { n: 'Moesia & Thrace', p: [[19.4, 41.7], [19.4, 43.2], [20.4, 44.8], [21.4, 44.75], [22.6, 44.6], [22.9, 44.0], [24.4, 43.7], [26, 43.9], [27.5, 44.1], [28.2, 45.3], [29.7, 45.2], [30, 43], [29.2, 41.3], [29.0, 41.0], [27.5, 40.6], [26.4, 40.1], [25.8, 39.9], [26.0, 40.6], [24.5, 41.2], [23, 41.6], [21, 42]] },
  greece: { n: 'Greece', p: [[19.4, 41.7], [21, 42], [23, 41.6], [24.5, 41.2], [26.0, 40.6], [25.8, 39.9], [25.5, 38], [26.5, 36.5], [27, 35.3], [26, 34.5], [23, 34.6], [21, 36.5], [19.5, 39.5], [19, 41]] },
  asia: { n: 'Asia', p: [[25.8, 39.9], [26.4, 40.1], [27.5, 40.6], [29.0, 41.0], [29.2, 41.3], [31.5, 41.6], [31.5, 36.3], [29, 35.8], [27, 35.3], [26.5, 36.5], [25.5, 38]] },
  anat: { n: 'Anatolia', p: [[31.5, 41.6], [35, 42.3], [41.6, 41.7], [41.5, 40.8], [39.5, 40.2], [38.5, 39], [38.3, 37.4], [37.5, 37.1], [36.4, 36.9], [35.8, 36.0], [34.8, 34.5], [32, 34.4], [31.5, 36.3]] },
  armenia: { n: 'Armenia', p: [[38.5, 39], [39.5, 40.2], [41.5, 40.8], [44, 41.3], [46.5, 40], [45, 38.5], [43.5, 37.3], [41.5, 38], [38.3, 37.4]] },
  syria: { n: 'Syria', p: [[34.9, 33.1], [35.8, 36.0], [36.4, 36.9], [37.5, 37.1], [38.3, 37.4], [38.1, 36.6], [39, 36], [40.5, 34.5], [38.5, 33], [37.5, 32], [36, 33.1]] },
  mesoN: { n: 'Mesopotamia', p: [[38.3, 37.4], [41.5, 38], [43.5, 37.3], [42.5, 35.8], [40.5, 34.5], [39, 36], [38.1, 36.6]] },
  mesoS: { n: 'Babylonia', p: [[43.5, 37.3], [45.5, 35.5], [48.5, 30.5], [47.5, 29.5], [44, 31], [40.5, 34.5], [42.5, 35.8]] },
  persia: { n: 'Iran', p: [[45, 38.5], [46.5, 40], [49, 41], [53, 41], [56, 38], [56, 24], [50, 26], [48.5, 30.5], [45.5, 35.5], [43.5, 37.3]] },
  judaea: { n: 'Judaea & Arabia', p: [[34.25, 31.3], [34.2, 31.6], [34.9, 33.1], [36, 33.1], [37.5, 32], [38.5, 30], [36.5, 29.2], [34.95, 29.5]] },
  egypt: { n: 'Egypt', p: [[25.2, 32.5], [30.5, 31.8], [32.3, 31.6], [34.2, 31.6], [34.25, 31.3], [34.95, 29.5], [34.6, 28], [34.3, 27.6], [35.5, 25], [36, 22.5], [31, 22.5], [25.2, 29]] },
  cyren: { n: 'Cyrenaica', p: [[19, 31], [19.6, 32.6], [22, 33.5], [25.2, 32.5], [25.2, 29], [19, 29]] },
  africa: { n: 'Africa', p: [[8.6, 37.2], [11, 37.5], [11.5, 36], [11, 34.5], [11.5, 33.8], [13.5, 33.5], [16, 32], [19, 31], [19, 29], [14, 29.5], [10, 30.5], [8.3, 32], [8.3, 35]] },
  mauret: { n: 'Mauretania', p: [[-10, 36], [-5.5, 35.9], [0, 36.6], [5, 37.3], [8.6, 37.2], [8.3, 35], [6, 34.5], [1, 34.6], [-4, 33.5], [-7, 33.6], [-10, 33.5]] }
};
// where a region's small name sits, when its centre is a poor spot
const LABEL_AT = { italia: [12.8, 42.6], greece: [22.2, 39.4], hisp: [-4, 40.2], persia: [49.5, 33], egypt: [30.6, 27], africa: [9.6, 33.6], mauret: [-1, 34.6], anat: [35, 39.3], asia: [29.3, 38.8], judaea: [36.2, 30.6], syria: [38, 35.2], cyren: [21.6, 30.5], brit: [-1.8, 52.4], moesia: [24.8, 42.7], illyr: [17.3, 45.6] };

/* Who's who on the map. A step's `nm` renames a faction from that step on. */
const FAC = {
  rome: { n: 'Roman Empire', c: '#a8322d' },
  oct: { n: 'Octavian', c: '#a8322d' },
  ant: { n: 'Mark Antony', c: '#3e6aa8' },
  lep: { n: 'Lepidus', c: '#c49a2c' },
  ptol: { n: 'Ptolemaic Egypt', c: '#b58db0' },
  client: { n: 'Client kingdoms', c: '#cdbf98' },
  persia: { n: 'Parthian Empire', c: '#7c8f63' },
  gallic: { n: 'Gallic Empire', c: '#4f8a55' },
  palmyra: { n: 'Palmyrene Empire', c: '#8f6fa8' },
  tE: { n: 'Diocletian', c: '#a8322d' },
  tB: { n: 'Galerius', c: '#c2672d' },
  tI: { n: 'Maximian', c: '#3e6aa8' },
  tG: { n: 'Constantius', c: '#4f8a55' },
  east: { n: 'Eastern Empire', c: '#7a3b69' },
  west: { n: 'Western Empire', c: '#3e6aa8' },
  visi: { n: 'Visigoths', c: '#c49a2c' },
  vand: { n: 'Vandals', c: '#6d4b3d' },
  barb: { n: 'Vandals, Alans and Suebi', c: '#b9967a' },
  huns: { n: 'Huns', c: '#5a5446' },
  odo: { n: 'Odoacer', c: '#8c96a1' },
  other: { n: 'Other rulers', c: '#dcd5c6' }
};

/* Places the six lives pass through, [lon, lat]. */
const P = {
  rome: [12.49, 41.89], apollonia: [19.43, 40.72], brundisium: [17.94, 40.63], actium: [20.75, 38.95], lugdunum: [4.83, 45.76],
  nola: [14.53, 40.93], sarmizegetusa: [23.31, 45.62], antioch: [36.16, 36.2], wall: [-2.3, 55.0], baiae: [14.07, 40.82],
  vindobona: [16.37, 48.21], palmyra: [38.27, 34.55], naissus: [21.9, 43.32], nicomedia: [29.92, 40.77], york: [-1.08, 53.96],
  constantinople: [28.98, 41.01], milan: [9.19, 45.46], ravenna: [12.2, 44.42],
  // places for the emperors' lives (js/roman-empire-data.js, rulers)
  misenum: [14.08, 40.78], brixellum: [10.51, 44.91], alexandria: [29.92, 31.2], reate: [12.86, 42.4], selinus: [32.25, 36.27],
  altinum: [12.4, 45.55], carrhae: [39.03, 36.87], moguntiacum: [8.27, 50.0], aquileia: [13.37, 45.77], carthage: [10.32, 36.85],
  ctesiphon: [44.58, 33.09], verona: [10.99, 45.44], abritus: [26.95, 43.52], interamna: [12.65, 42.56], spoletium: [12.74, 42.73],
  edessa: [38.79, 37.16], sirmium: [19.61, 44.97], caenophrurium: [27.8, 41.16], tyana: [34.62, 37.83], tarsus: [34.9, 36.92],
  margus: [21.1, 44.6], spalatum: [16.44, 43.51], massilia: [5.37, 43.3], treveri: [6.64, 49.75], thessalonica: [22.94, 40.64],
  serdica: [23.32, 42.7], carnuntum: [16.86, 48.11], helena: [2.95, 42.6], mopsucrenae: [34.87, 37.2], lutetia: [2.35, 48.86],
  dadastana: [31.2, 40.3], nicaea: [29.72, 40.43], brigetio: [18.15, 47.75], adrianople: [26.56, 41.68], aquincum: [19.05, 47.56],
  vienne: [4.87, 45.52], arelate: [4.63, 43.68], placentia: [9.69, 45.05], dertona: [8.86, 44.9], salona: [16.48, 43.54],
  lucullanum: [14.25, 40.83]
};
const PLACE = { rome: 'Rome', apollonia: 'Apollonia', brundisium: 'Brundisium', actium: 'Actium', lugdunum: 'Lugdunum (Lyon)', nola: 'Nola', sarmizegetusa: 'Sarmizegetusa, Dacia', antioch: 'Antioch', wall: 'Hadrian’s Wall', baiae: 'Baiae', vindobona: 'Vindobona (Vienna)', palmyra: 'Palmyra', naissus: 'Naissus (Niš)', nicomedia: 'Nicomedia', york: 'Eboracum (York)', constantinople: 'Constantinople', milan: 'Mediolanum (Milan)', ravenna: 'Ravenna',
  misenum: 'Misenum', brixellum: 'Brixellum', alexandria: 'Alexandria', reate: 'Reate', selinus: 'Selinus, Cilicia',
  altinum: 'Altinum', carrhae: 'Carrhae', moguntiacum: 'Moguntiacum (Mainz)', aquileia: 'Aquileia', carthage: 'Carthage',
  ctesiphon: 'Ctesiphon', verona: 'Verona', abritus: 'Abritus', interamna: 'Interamna', spoletium: 'Spoletium',
  edessa: 'Edessa', sirmium: 'Sirmium', caenophrurium: 'Caenophrurium', tyana: 'Tyana', tarsus: 'Tarsus',
  margus: 'the river Margus', spalatum: 'Split', massilia: 'Massilia (Marseille)', treveri: 'Trier', thessalonica: 'Thessalonica',
  serdica: 'Serdica (Sofia)', carnuntum: 'Carnuntum', helena: 'Helena', mopsucrenae: 'Mopsucrenae', lutetia: 'Lutetia (Paris)',
  dadastana: 'Dadastana', nicaea: 'Nicaea', brigetio: 'Brigetio', adrianople: 'Adrianople', aquincum: 'Aquincum',
  vienne: 'Vienne', arelate: 'Arles', placentia: 'Placentia', dertona: 'Dertona', salona: 'Salona', lucullanum: 'Campania'
};

/* Cities shown on the map: [name, lon/lat, from year, name before that year]. */
const CITIES = [['Rome', [12.49, 41.89]], ['Alexandria', [29.92, 31.2]], ['Carthage', [10.32, 36.85]], ['Antioch', [36.16, 36.2]],
  ['Constantinople', [28.98, 41.01], 330, 'Byzantium'], ['Londinium', [-0.1, 51.5], 43], ['Ravenna', [12.2, 44.42], 402]];

/* The steps and lives. Each step's full map and faction names carry the changes forward. */
const DATA = window.RE_DATA;
const STEPS = DATA.steps;
STEPS.reduce((prev, s) => { s.map = Object.assign({}, prev, s.own); return s.map; }, {});
STEPS.reduce((prev, s) => { s.names = Object.assign({}, prev, s.nm || {}); return s.names; }, {});
const PEOPLE = DATA.people;
/* the emperors: each event goes on the step whose years hold it, or the next step if it falls between two */
const STEP_SPAN = STEPS.map((s) => {
  const ns = (s.yr.match(/\d+/g) || []).map(Number), bc = /BC/.test(s.yr) ? -1 : 1;
  const lo = ns[0] * bc, hi = (ns[1] !== undefined ? ns[1] : ns[0]) * bc;
  return [Math.min(lo, hi), Math.max(lo, hi)];
});
const stepFor = (y) => { const i = STEP_SPAN.findIndex(([, hi]) => y <= hi); return STEPS[i < 0 ? STEPS.length - 1 : i].id; };
(DATA.rulers || []).forEach((r) => {
  let per = PEOPLE[r.k];
  if (!per) {
    per = PEOPLE[r.k] = { n: r.n, also: r.also, av: r.av, fac: r.fac, born: r.b, died: r.d, approx: !!r.ap, diedNote: r.dn, life: {} };
    const add = (ev) => {
      if (!ev) return;
      const id = stepFor(ev[0]), old = per.life[id];
      per.life[id] = old ? [ev[1] || old[0], old[1] + ' ' + ev[2], !!(old[2] || ev[3])] : [ev[1], ev[2], !!ev[3]];
    };
    [r.a, r.e, r.x].forEach(add);
  }
  per.reign = r.r; per.next = r.next || []; per.ev = r.ev || [];
  // the button to the next ruler sits on the card where the reign ends: the end card, or the death card
  per.endId = r.e ? stepFor(r.e[0]) : null;
});
// the picker, by period; the lifespan chart keeps the original six lives
const GROUPS = [
  { n: 'Julio-Claudians', who: ['augustus', 'tiberius', 'caligula', 'claudius', 'nero'] },
  { n: 'Year of the Four Emperors and Flavians', who: ['galba', 'otho', 'vitellius', 'vespasian', 'titus', 'domitian'] },
  { n: 'The high empire', who: ['nerva', 'trajan', 'hadrian', 'antoninus', 'marcus', 'verus', 'commodus'] },
  { n: 'Severans', who: ['pertinax', 'julianus', 'severus', 'caracalla', 'geta', 'macrinus', 'elagabalus', 'alexander'] },
  { n: 'Crisis of the third century', who: ['maximinus', 'gordian1', 'gordian2', 'pupienus', 'balbinus', 'gordian3', 'philip', 'decius', 'gallus', 'aemilian', 'valerian', 'gallienus', 'zenobia', 'claudius2', 'quintillus', 'aurelian', 'tacitus', 'florianus', 'probus', 'carus', 'carinus', 'numerian'] },
  { n: 'Tetrarchy and Constantine', who: ['diocletian', 'maximian', 'constantius1', 'galerius', 'severus2', 'maxentius', 'licinius', 'daza', 'constantine'] },
  { n: 'Constantine’s heirs to Theodosius', who: ['constantine2', 'constans', 'constantius2', 'julian', 'jovian', 'valentinian1', 'valens', 'gratian', 'valentinian2', 'theodosius'] },
  { n: 'The west, 395–476', who: ['honorius', 'constantius3', 'placidia', 'valentinian3', 'petronius', 'avitus', 'majorian', 'severus3', 'anthemius', 'olybrius', 'glycerius', 'nepos', 'romulus'] },
  { n: 'The east, 395–476', who: ['arcadius', 'theodosius2', 'marcian', 'leo1', 'leo2', 'zeno'] }
];
const ORDER = ['augustus', 'hadrian', 'marcus', 'zenobia', 'constantine', 'placidia'];
const perLabel = (k) => (PEOPLE[k].reign ? `${PEOPLE[k].n} (${PEOPLE[k].reign})` : PEOPLE[k].n);
Object.values(PEOPLE).forEach((per) => {
  per.deathIdx = STEPS.findIndex((s) => per.life[s.id] && per.life[s.id][2]);
});
const facName = (si, f) => STEPS[si].names[f] || FAC[f].n;

/* ================= THE MAP ================= */
(function () {
  const svg = document.getElementById('tkMap'); if (!svg) return;
  const wrap = document.createElement('div'); wrap.className = 'tk-mapwrap';
  svg.parentNode.insertBefore(wrap, svg); wrap.appendChild(svg);
  const stepsBox = document.getElementById('tkSteps');
  const yearEl = document.getElementById('tkYear'), titleEl = document.getElementById('tkTitle'), legendEl = document.getElementById('tkLegend');
  const W = 600, H = NARROW ? 450 : 480;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const hasMap = window.d3 && window.topojson && window.__WORLD110M;
  if (!hasMap) { svg.insertAdjacentHTML('afterend', '<p class="tk-note">The map could not load.</p>'); return; }
  const proj = d3.geoMercator().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'MultiPoint', coordinates: [[-9.5, 24], [49, 56.5]] });
  const pt = (ll) => proj(ll);
  const ring = (pts) => 'M' + pts.map((ll) => pt(ll).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';

  // sea, then land, then the regions clipped to the land
  mk('rect', { x: -W * 2, y: -H * 2, width: W * 5, height: H * 5, fill: '#dfe6ea' }, svg);
  const world = window.__WORLD110M;
  const feats = topojson.feature(world, world.objects.countries).features;
  const gp = d3.geoPath(proj);
  feats.forEach((f) => mk('path', { d: gp(f), fill: '#f1ede3', stroke: '#d9d2c2', 'stroke-width': 0.5 }, svg));
  const defs = mk('defs', {}, svg);
  const clip = mk('clipPath', { id: 'reLand' }, defs);
  feats.forEach((f) => mk('path', { d: gp(f) }, clip));
  const regG = mk('g', { 'clip-path': 'url(#reLand)' }, svg);
  const regEls = {};
  Object.entries(REG).forEach(([k, v]) => {
    regEls[k] = mk('path', { d: ring(v.p), class: 'tk-prov', fill: 'none', stroke: '#fff', 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, regG);
  });
  const centroid = (pts) => d3.polygonCentroid(pts.map(pt));
  const area = (pts) => Math.abs(d3.polygonArea(pts.map(pt)));
  const regLab = mk('g', { class: 'tk-provlab' }, svg);
  const regTexts = Object.entries(REG).map(([k, v]) => {
    const c = LABEL_AT[k] ? pt(LABEL_AT[k]) : centroid(v.p);
    return [k, say(regLab, c[0], c[1], v.n, { 'text-anchor': 'middle', 'font-size': NARROW ? 11.5 : 10, fill: 'rgba(20,20,20,.55)', 'font-weight': 600 })];
  });
  const cityG = mk('g', {}, svg);
  const cityTexts = CITIES.map(([n, ll, from, before]) => {
    const c = pt(ll);
    const g = mk('g', {}, cityG);
    mk('circle', { cx: c[0], cy: c[1], r: 2.6, fill: '#1f1f22' }, g);
    const t = say(g, c[0] + 5, c[1] - 4, n, { 'font-size': NARROW ? 11.5 : 10.5, 'font-weight': 700, fill: '#1f1f22', 'paint-order': 'stroke', stroke: 'rgba(255,255,255,.85)', 'stroke-width': 3 });
    return { g, t, n, from, before };
  });
  const facLab = mk('g', { class: 'tk-faclab' }, svg);
  const trail = mk('path', { fill: 'none', stroke: '#111', 'stroke-width': 2, 'stroke-dasharray': '2 5', 'stroke-linecap': 'round', opacity: 0.75 }, svg);
  const trailDots = mk('g', {}, svg);
  const me = mk('g', { class: 'tk-me' }, svg);
  const pulse = mk('circle', { r: 9, fill: 'none', stroke: '#111', 'stroke-width': 2, class: 'tk-pulse' }, me);
  const meDot = mk('circle', { r: 7, fill: '#111', stroke: '#fff', 'stroke-width': 2.5 }, me);
  const meTag = mk('g', {}, me);
  const meBg = mk('rect', { rx: 3, height: 20, y: -32, fill: '#111' }, meTag);
  const meTx = say(meTag, 0, -18, '', { 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 800, fill: '#fff' });

  let who = 'augustus', si = 0;

  function draw() {
    const s = STEPS[si];
    Object.keys(REG).forEach((k) => {
      const f = s.map[k];
      regEls[k].setAttribute('fill', f ? FAC[f].c : 'none');
      regEls[k].setAttribute('stroke', f ? '#fff' : 'none');
    });
    regTexts.forEach(([k, t]) => { t.style.display = s.map[k] ? '' : 'none'; });
    cityTexts.forEach((c) => {
      c.g.style.display = c.from && !c.before && s.y < c.from ? 'none' : '';
      c.t.textContent = c.before && s.y < c.from ? c.before : c.n;
    });
    // big faction names at the middle of each faction's land; the legend lists every faction on the map
    facLab.innerHTML = '';
    const tally = {};
    Object.entries(s.map).forEach(([k, f]) => {
      if (!f) return;
      const a = area(REG[k].p), c = centroid(REG[k].p);
      const t = (tally[f] = tally[f] || { a: 0, x: 0, y: 0 });
      t.a += a; t.x += c[0] * a; t.y += c[1] * a;
    });
    const total = Object.values(tally).reduce((a, t) => a + t.a, 0);
    Object.entries(tally).forEach(([f, t]) => {
      if (f === 'other' || f === 'client' || t.a < total * 0.06) return;
      const name = facName(si, f).toUpperCase();
      const x = Math.max(70, Math.min(W - 70, t.x / t.a)), y = Math.max(30, Math.min(H - 20, t.y / t.a + 18));
      say(facLab, x, y, name, { 'text-anchor': 'middle', 'font-size': NARROW ? 15 : 14, 'font-weight': 800, 'letter-spacing': '.06em', fill: '#fff', 'paint-order': 'stroke', stroke: FAC[f].c, 'stroke-width': 4, 'stroke-linejoin': 'round' });
    });
    legendEl.innerHTML = Object.keys(tally).sort((a, b) => tally[b].a - tally[a].a)
      .map((f) => `<span><i style="background:${FAC[f].c}"></i>${facName(si, f)}</span>`).join('');
    yearEl.textContent = s.yr; titleEl.textContent = s.t;
    // the person: their route so far, and where they are now
    const per = PEOPLE[who], col = FAC[per.fac].c, st = status(who, si);
    const path = [];
    for (let i = 0; i <= si; i++) { const e = per.life[STEPS[i].id]; if (e && e[0]) path.push(pt(P[e[0]])); }
    trail.setAttribute('d', path.length > 1 ? 'M' + path.map((p) => p.join(' ')).join('L') : '');
    trail.setAttribute('stroke', col);
    trailDots.innerHTML = '';
    path.slice(0, -1).forEach((p) => mk('circle', { cx: p[0], cy: p[1], r: 3, fill: col, opacity: 0.6 }, trailDots));
    if (st.place && st.kind !== 'dead') {
      const c = pt(P[st.place]);
      me.style.display = '';
      me.style.opacity = st.kind === 'silent' ? 0.55 : 1;
      me.setAttribute('transform', `translate(${c[0]} ${c[1]})`);
      meDot.setAttribute('fill', col); pulse.setAttribute('stroke', col);
      meTx.textContent = per.n + (st.kind === 'dies' ? ' †' : '');
      const w = meTx.getComputedTextLength() + 14;
      meBg.setAttribute('x', -w / 2); meBg.setAttribute('width', w); meBg.setAttribute('fill', col);
      const dx = Math.max(-c[0] + w / 2 + 4, Math.min(W - c[0] - w / 2 - 4, 0));
      meTag.setAttribute('transform', `translate(${dx} ${c[1] < 40 ? 50 : 0})`);
    } else me.style.display = 'none';
  }

  /* where a person stands at step i: not yet born, an entry for this step, silent (alive, no entry), or dead */
  function status(k, i) {
    const per = PEOPLE[k], s = STEPS[i], e = per.life[s.id];
    if (per.deathIdx >= 0 && i > per.deathIdx) return { kind: 'dead' };
    if (e) return { kind: e[2] ? 'dies' : 'here', e, place: e[0] };
    if (per.born != null && s.y < per.born) return { kind: 'unborn' };
    let last = null;
    for (let j = i; j >= 0; j--) { const x = per.life[STEPS[j].id]; if (x && x[0]) { last = x[0]; break; } }
    return { kind: 'silent', place: last };
  }
  const age = (per, y) => (per.born == null ? null : y - per.born - (per.born < 0 && y > 0 ? 1 : 0));
  function personBlock(i) {
    const per = PEOPLE[who], s = STEPS[i], st = status(who, i), col = FAC[per.fac].c;
    let meta, text, cls = '';
    const died = per.diedNote || fmtY(per.died);
    if (st.kind === 'dead') { meta = `Died ${died}`; text = `Died ${died}.`; cls = ' gone'; }
    else if (st.kind === 'unborn') { meta = `Born ${per.approx ? 'about ' : ''}${fmtY(per.born)}`; text = 'Not yet born.'; cls = ' quiet'; }
    else {
      const a = age(per, s.y), ab = per.approx ? 'about ' : '';
      meta = (a === null ? 'Age unknown' : a <= 0 ? 'Born' : `Age ${ab}${a}`) + (st.place ? ` · ${PLACE[st.place]}` : '') + (st.kind === 'dies' ? ' · dies' : '');
      // a death on a step that spans several years: give the year of death (the card text gives the age,
      // which a year-only sum can get wrong by one)
      if (st.kind === 'dies' && per.died != null && per.died !== s.y) meta = `Died ${died}` + (st.place ? ` · ${PLACE[st.place]}` : '');
      if (st.kind === 'silent') { text = 'Nothing specific is recorded about this life in these years.'; cls = ' quiet'; }
      else text = st.e[1];
    }
    return `<div class="tk-who${cls}" style="--pc:${col}">
      <div class="tk-av" aria-hidden="true">${per.av}</div>
      <div><div class="tk-wn">${per.n} <span>${per.also}</span></div><div class="tk-wm">${meta}</div></div>
    </div><p class="tk-wt${cls}">${text}</p>${nextBtn(i)}`;
  }
  /* on the card where a reign ends, a button for each ruler who came next */
  function nextBtn(i) {
    const per = PEOPLE[who], end = per.endId || (per.deathIdx >= 0 ? STEPS[per.deathIdx].id : null);
    if (!per.next || !per.next.length || STEPS[i].id !== end) return '';
    return per.next.map((k) => `<button type="button" class="tk-next" data-next="${k}" style="--nc:${FAC[PEOPLE[k].fac].c}"><span class="tk-av" aria-hidden="true">${PEOPLE[k].av}</span>Follow the next ruler: ${PEOPLE[k].n}<span aria-hidden="true"> →</span></button>`).join(' ');
  }
  /* "Emperors in these years": a collapsed list on each step of every emperor with an event in its years
     (from the end of the step before to the end of this one), each with those events, so the reigns are all
     there without adding steps */
  function reignsBlock(i) {
    const lo = i === 0 ? -Infinity : STEP_SPAN[i - 1][1], hi = i === STEPS.length - 1 ? Infinity : STEP_SPAN[i][1];
    const rows = (DATA.rulers || []).map((r) => [r.k, PEOPLE[r.k].ev.filter(([y]) => y > lo && y <= hi)])
      .filter(([, ev]) => ev.length).sort((a, b) => a[1][0][0] - b[1][0][0]);
    if (!rows.length) return '';
    const names = rows.map(([k]) => PEOPLE[k].n);
    const short = names.length <= 4 ? names.join(', ') : `${names.slice(0, 3).join(', ')} and ${names.length - 3} more`;
    return `<details class="re-reigns"><summary><span class="re-rs">${rows.length === 1 ? 'The emperor' : 'Emperors'} in these years</span> <span class="re-rn">${short}</span></summary><ol class="re-rlist">` +
      rows.map(([k, ev]) => { const p = PEOPLE[k];
        return `<li class="re-r" data-k="${k}" style="--pc:${FAC[p.fac].c}"><div class="re-rh"><span class="tk-av" aria-hidden="true">${p.av}</span><b>${p.n}</b> <span class="re-rr">${p.reign.replace('first emperor, ', '')}</span>` +
          `<button type="button" class="re-follow" data-follow="${k}" aria-label="Follow ${p.n} through the timeline">Follow</button></div>` +
          `<ul class="re-ev">${ev.map(([y, tx]) => `<li><span class="re-y">${y < 0 ? fmtY(y) : y}</span>${tx}</li>`).join('')}</ul></li>`; }).join('') + '</ol></details>';
  }
  function quoteBlock(i) {
    const q = STEPS[i].q; if (!q) return '';
    if (!q.c) return `<blockquote class="tk-q"><div class="tk-qs">In translation · ${q.s}</div><p class="tk-qe">${q.en}</p></blockquote>`;
    return `<blockquote class="tk-q"><div class="tk-qs">Original text · ${q.s}</div><p lang="${q.lang}"><i>${q.c}</i></p><p class="tk-qe">${q.en}</p></blockquote>`;
  }

  stepsBox.innerHTML = STEPS.map((s, i) => `<div class="tk-step" data-i="${i}"><div class="card">
    <div class="tk-yr">${s.yr} <span>· ${s.era}</span></div><h3 class="tk-h">${s.t}</h3><p class="tk-p">${s.x}</p>
    ${quoteBlock(i)}${reignsBlock(i)}
    <div class="tk-person" data-i="${i}"></div></div></div>`).join('');
  const stepEls = [...stepsBox.querySelectorAll('.tk-step')];
  const personEls = [...stepsBox.querySelectorAll('.tk-person')];
  const renderPeople = () => personEls.forEach((el, i) => { el.innerHTML = personBlock(i); });

  /* the person picker: a dropdown grouped by period, with the chosen person's badge beside it */
  const toggles = document.querySelectorAll('.tk-pick');
  toggles.forEach((box) => {
    const opts = GROUPS.map((g) => `<optgroup label="${g.n}">` + g.who.map((k) => `<option value="${k}">${perLabel(k)}</option>`).join('') + '</optgroup>').join('');
    box.innerHTML = `<span class="tk-selav" aria-hidden="true"></span><select class="tk-sel" aria-label="Choose whose life to follow">${opts}</select>`;
  });
  const syncPicker = () => toggles.forEach((box) => {
    box.querySelector('select').value = who;
    const av = box.querySelector('.tk-selav');
    av.textContent = PEOPLE[who].av; av.style.setProperty('--pc', FAC[PEOPLE[who].fac].c);
  });
  function pick(k, from) {
    who = k;
    syncPicker(); renderPeople(); draw();
    stepsBox.querySelectorAll('.re-r').forEach((li) => li.classList.toggle('on', li.dataset.k === k));
    document.querySelectorAll('#castSvg .cast-row').forEach((g) => g.classList.toggle('on', g.dataset.p === k));
    if (from === 'cast') {
      // jump to the first step of this person's life, so the reader lands where their story starts
      const first = STEPS.findIndex((s) => PEOPLE[k].life[s.id]);
      const el = first >= 0 ? stepEls[first] : document.getElementById('tkScrolly');
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  }
  // the next-ruler button: switch to the successor and stay on this step, keeping keyboard focus on the card
  // the same goes for "Follow" in a step's list of emperors
  stepsBox.addEventListener('click', (e) => {
    const b = e.target.closest('.tk-next, .re-follow'); if (!b) return;
    const el = b.closest('.tk-step').querySelector('.tk-person');
    pick(b.dataset.next || b.dataset.follow);
    // the new card can be shorter, which would let the next step slide under the reading line (mid-screen,
    // or about 72% down on phones), so put this card back across that line
    const r = el.getBoundingClientRect();
    scrollBy(0, r.top + r.height / 2 - innerHeight * (NARROW ? 0.72 : 0.5));
    el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
  });
  toggles.forEach((box) => box.addEventListener('change', (e) => { if (e.target.matches('select')) pick(e.target.value); }));
  syncPicker();
  window.__rePick = pick;
  window.__reWho = () => who;

  function setStep(i) {
    if (i === si && stepEls[i].classList.contains('on')) return;
    si = i;
    stepEls.forEach((el, k) => el.classList.toggle('on', k === i));
    draw();
  }
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStep(+e.target.dataset.i); }),
    { rootMargin: NARROW ? '-70% 0px -25% 0px' : '-48% 0px -48% 0px' });
  stepEls.forEach((el) => obs.observe(el));
  // hide the contents list while the timeline or a wide table is on screen
  const wideOn = new Set();
  const wideObs = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) wideOn.add(e.target); else wideOn.delete(e.target); });
    document.body.classList.toggle('tk-wide', wideOn.size > 0);
  }, { rootMargin: '-20% 0px -20% 0px' });
  ['tkScrolly', 'mythFig'].forEach((id) => { const el = document.getElementById(id); if (el) wideObs.observe(el); });
  stepsBox.querySelectorAll('.re-r').forEach((li) => li.classList.toggle('on', li.dataset.k === who));
  renderPeople(); setStep(0);
})();

/* ================= THE CAST: six lifespans on one timeline ================= */
(function () {
  const s = document.getElementById('castSvg'); if (!s) return;
  const NAR = matchMedia('(max-width: 560px)').matches;
  const W = NAR ? 360 : 680, L = NAR ? 12 : 150, R = W - 14, RH = NAR ? 50 : 40, T = 46;
  const H = T + ORDER.length * RH + 30;
  s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const X0 = -75, X1 = 490;
  const X = (y) => L + (y - X0) / (X1 - X0) * (R - L);
  const MARKS = [[-31, 'Actium'], [117, 'Largest'], [235, 'Crisis'], [330, NAR ? 'New Rome' : 'Constantinople'], [410, 'Rome sacked'], [476, 'West ends']];
  MARKS.forEach(([y, lab], i) => {
    mk('line', { x1: X(y), x2: X(y), y1: T - 8, y2: H - 22, stroke: '#d8d2c4', 'stroke-dasharray': '3 4' }, s);
    say(s, X(y), i % 2 ? T - 14 : T - 28, lab, { 'text-anchor': i === MARKS.length - 1 ? 'end' : 'middle', 'font-size': NAR ? 10 : 11, 'font-weight': 700, fill: '#8a8578' });
  });
  [[-50, '50 BC'], [50, 'AD 50'], [150, '150'], [250, '250'], [350, '350'], [450, '450']].forEach(([y, l]) => say(s, X(y), H - 6, l, { 'text-anchor': 'middle', 'font-size': 10.5, fill: '#8a8578' }));
  ORDER.forEach((k, i) => {
    const per = PEOPLE[k], col = FAC[per.fac].c, y = T + i * RH + (NAR ? 18 : 8);
    const g = mk('g', { class: 'cast-row', 'data-p': k, tabindex: 0, role: 'button', 'aria-label': `Follow ${per.n} through the timeline` }, s);
    mk('rect', { x: 0, y: y - (NAR ? 20 : 8), width: W, height: RH, fill: 'transparent' }, g);
    mk('rect', { x: X(per.born), y, width: X(per.died) - X(per.born), height: 16, rx: 3, fill: col, class: 'cast-bar' }, g);
    const nameX = NAR ? X(per.born) : L - 10, nameY = NAR ? y - 5 : y + 12;
    say(g, nameX, nameY, per.n, { 'text-anchor': NAR && X(per.born) > W - 110 ? 'end' : (NAR ? 'start' : 'end'), 'font-size': 13, 'font-weight': 800, fill: '#1f1f22' });
    const span = (per.approx ? 'c. ' : '') + fmtY(per.born) + '–' + (per.diedNote ? '?' : (per.born < 0 && per.died > 0 ? fmtY(per.died) : per.died));
    const late = X(per.died) + 6 > W - 80;
    say(g, late ? X(per.born) - 6 : X(per.died) + 6, y + 12, span, { 'text-anchor': late ? 'end' : 'start', 'font-size': 11, fill: '#5d5a55' });
    const go = () => window.__rePick && window.__rePick(k, 'cast');
    g.addEventListener('click', go);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    if (k === (window.__reWho ? window.__reWho() : 'augustus')) g.classList.add('on');
  });
})();
