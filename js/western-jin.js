/* Western Jin explainer: a scrollytelling timeline, 265-318. Built on the same engine as js/three-kingdoms.js.
   Left (top on phones): a map of the Jin provinces coloured by who held them at each step.
   Right: the story of the realm at that step, plus the life of one person the reader picks.
   History follows the Book of Jin (《晋书》); borders are simplified to provinces. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NARROW = matchMedia('(max-width: 900px)').matches;

/* ---------------- language: English or Simplified Chinese (js/western-jin-zh.js) ----------------
   ?lang=zh in the URL, or the reader's last choice, picks the starting language. */
const ZH = window.WJ_ZH || null;
let LANG = 'en';
try {
  const q = new URLSearchParams(location.search).get('lang');
  LANG = q === 'zh' || q === 'en' ? q : (localStorage.getItem('wj-lang') || 'en');
} catch (e) {}
if (!ZH) LANG = 'en';
const isZh = () => LANG === 'zh';
const langHooks = []; // things that redraw themselves when the language changes

/* ---------------- page basics: reveal, progress bar, TOC, copy link ---------------- */
const rio = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in-view');
  rio.unobserve(e.target);
}), { threshold: 0, rootMargin: '0px 0px -12% 0px' }); // any part on screen counts, so very tall figures still appear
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

const SVGNS = 'http://www.w3.org/2000/svg';
const mk = (t, a, p) => { const e = document.createElementNS(SVGNS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
const say = (p, x, y, str, a = {}) => { const t = mk('text', Object.assign({ x, y, 'font-family': 'Inter' }, a), p); t.textContent = str; return t; };

/* ================= DATA ================= */

/* The provinces, drawn approximately as [lon, lat] outlines that share their borders (the Three Kingdoms page's
   outlines, renamed for Jin). Bing is split into the north (Jinyang, which Liu Kun held for Jin until 316) and
   the south (Pingyang and Lishi, Liu Yuan's base); the old Sili into Yong (Chang'an) and Sili (Luoyang). */
const PROV = {
  liang: { n: 'Liang 涼', p: [[92, 40.5], [104, 40.5], [106.5, 37.5], [106.8, 35.6], [105.8, 34.2], [103.5, 34.0], [101, 35], [98, 33], [92, 37]] },
  bingN: { n: 'Bing 并', p: [[106.5, 37.5], [104, 40.5], [107, 41.5], [112, 41.3], [114.3, 40.3], [114.0, 37.8], [112.3, 37.5], [111.5, 37.9]] },
  bingS: { n: 'Pingyang 平陽', p: [[106.5, 37.5], [111.5, 37.9], [112.3, 37.5], [114.0, 37.8], [113.9, 36.2], [113.6, 35.3], [111.8, 35.8], [110.3, 36.2], [108.6, 35.4], [106.8, 35.6]] },
  yong: { n: 'Yong 雍', p: [[106.8, 35.6], [108.6, 35.4], [110.3, 36.2], [110.5, 34.6], [110.8, 33.7], [108.5, 33.8], [106.6, 34.0], [105.8, 34.2]] },
  sili: { n: 'Sili 司', p: [[110.3, 36.2], [111.8, 35.8], [113.6, 35.3], [114.3, 35.4], [114.3, 34.8], [113.9, 34.2], [112.8, 33.9], [110.8, 33.7], [110.5, 34.6]] },
  ji: { n: 'Ji 冀', p: [[114.0, 37.8], [114.3, 40.3], [115.2, 39.2], [116.6, 38.9], [117.6, 38.6], [119, 39.2], [119, 38.3], [117.9, 38.2], [116.2, 37.6], [116.8, 36.8], [115.8, 36.3], [114.6, 35.8], [114.3, 35.4], [113.6, 35.3], [113.9, 36.2]] },
  you: { n: 'You 幽', p: [[114.3, 40.3], [112, 41.3], [115, 42.3], [120, 42.5], [120.5, 41.0], [120.3, 39.5], [119, 39.2], [117.6, 38.6], [116.6, 38.9], [115.2, 39.2]] },
  liaodong: { n: 'Ping 平', p: [[120, 42.5], [125.5, 43], [126.5, 40.5], [125.6, 39.3], [124, 39.4], [121, 38.6], [120.3, 39.5], [120.5, 41.0]] },
  qing: { n: 'Qing 青', p: [[116.2, 37.6], [117.9, 38.2], [119, 38.3], [123, 38], [122.8, 36.5], [120.8, 35.9], [119.3, 35.9], [117.8, 35.9], [116.8, 36.8]] },
  yan: { n: 'Yan 兗', p: [[115.8, 36.3], [116.8, 36.8], [117.8, 35.9], [117.4, 35.1], [116.4, 34.6], [115.2, 34.4], [114.3, 34.8], [114.3, 35.4], [114.6, 35.8]] },
  xu: { n: 'Xu 徐', p: [[117.8, 35.9], [119.3, 35.9], [120.8, 35.9], [121.5, 34.5], [121.4, 33.0], [118.6, 33.0], [117.0, 33.5], [116.4, 34.6], [117.4, 35.1]] },
  yu: { n: 'Yu 豫', p: [[114.3, 34.8], [115.2, 34.4], [116.4, 34.6], [117.0, 33.5], [116.3, 32.5], [115.0, 32.2], [113.9, 32.4], [113.0, 33.0], [112.8, 33.9], [113.9, 34.2]] },
  huainan: { n: 'Huainan 淮南', p: [[115.0, 32.2], [116.3, 32.5], [117.0, 33.5], [118.6, 33.0], [121.4, 33.0], [122.0, 31.8], [119.5, 32.25], [118.6, 32.2], [118.0, 31.4], [117.2, 30.6], [116.1, 29.9], [115.4, 30.0], [114.6, 31.4], [113.9, 32.4]] },
  jiangdong: { n: 'Yang 揚', p: [[122.0, 31.8], [122.5, 31], [122, 28], [119.8, 25.8], [119.4, 24.6], [117.3, 23.5], [116.5, 24.8], [114.0, 26.0], [114.2, 28.5], [115.4, 30.0], [116.1, 29.9], [117.2, 30.6], [118.0, 31.4], [118.6, 32.2], [119.5, 32.25]] },
  jingN: { n: 'North Jing 荊', p: [[110.8, 33.7], [112.8, 33.9], [113.0, 33.0], [113.9, 32.4], [114.6, 31.4], [113.6, 30.9], [112.3, 30.9], [111.2, 31.3], [110.0, 31.6], [110.2, 32.6]] },
  jingS: { n: 'South Jing 荊', p: [[110.0, 31.6], [111.2, 31.3], [112.3, 30.9], [113.6, 30.9], [114.6, 31.4], [115.4, 30.0], [114.2, 28.5], [114.0, 26.0], [113.5, 25.2], [111.5, 25.0], [109.5, 26.0], [108.8, 28.5], [109.3, 30.2]] },
  hanzhong: { n: 'Liang 梁', p: [[105.3, 33.6], [105.8, 34.2], [106.6, 34.0], [108.5, 33.8], [110.8, 33.7], [110.2, 32.6], [108.5, 32.3], [106.5, 32.4], [105.3, 32.6]] },
  yi: { n: 'Yi 益', p: [[98, 33], [101, 35], [103.5, 34.0], [105.8, 34.2], [105.3, 33.6], [105.3, 32.6], [106.5, 32.4], [108.5, 32.3], [110.2, 32.6], [110.0, 31.6], [109.3, 30.2], [108.8, 28.5], [109.5, 26.0], [108.5, 24.8], [106, 23], [104, 22.5], [101, 21.5], [98, 24.5], [97.5, 28]] },
  jiao: { n: 'Guang 廣', p: [[106, 23], [108.5, 24.8], [109.5, 26.0], [111.5, 25.0], [113.5, 25.2], [114.0, 26.0], [116.5, 24.8], [117.3, 23.5], [115, 21.5], [111.4, 20.3], [111.4, 18.0], [108.6, 16.2], [107.9, 19.5], [108.0, 21.5], [106.8, 22.2]] },
  jiaozhi: { n: 'Jiao 交', p: [[104, 22.5], [106, 23], [106.8, 22.2], [108.0, 21.5], [107.9, 19.5], [108.6, 16.2], [106.6, 16.6], [104.8, 18.6], [103.5, 21.5], [101, 21.5]] }
};

/* Who's who on the map. Names can change over time; a step's `nm` overrides them ([English, Chinese]).
   The eight princes do not colour the map (they all ruled in the emperor's name); their keys give each one
   a colour for the timeline cards, the cast chart and the dots on the map. */
const FAC = {
  jin: { n: 'Jin court', c: '#6b4f8f' },
  wu: { n: 'Wu', c: '#c2412d' },
  tufa: { n: 'Tufa Shujineng', c: '#b58db0' },
  lun: { n: 'Sima Lun (Luoyang)', c: '#3d2a5c' },
  jiong: { n: 'Sima Jiong (Xuchang)', c: '#9b86c4' },
  ying: { n: 'Sima Ying (Ye)', c: '#a3708f' },
  yong: { n: 'Sima Yong (Chang’an)', c: '#8a7aa0' },
  yue: { n: 'Sima Yue', c: '#4b5d99' },
  pliang: { n: 'Sima Liang', c: '#7b68a6' },
  pwei: { n: 'Sima Wei', c: '#b0558f' },
  pai: { n: 'Sima Ai', c: '#c0392b' },
  rui: { n: 'Sima Rui (Jianye)', c: '#3f8fb0' },
  hanzhao: { n: 'Han (Liu Yuan)', c: '#2f6b57' },
  shile: { n: 'Shi Le', c: '#8a4b2f' },
  cheng: { n: 'Cheng (Li Xiong)', c: '#c49a2c' },
  zhang: { n: 'Zhang Gui (Liang)', c: '#9aa3ad' },
  wangjun: { n: 'Wang Jun (You)', c: '#b9967a' },
  murong: { n: 'Murong Xianbei', c: '#a9b59d' },
  other: { n: 'Rebels and local strongmen', c: '#dcd5c6' }
};

/* Places the seven lives pass through, [lon, lat]. */
const P = {
  luoyang: [112.45, 34.62], changan: [108.94, 34.26], ye: [114.35, 36.33], xuchang: [113.82, 34.04], jianye: [118.8, 32.05],
  jiankang: [118.8, 32.05], chengdu: [104.06, 30.66], pingyang: [111.52, 36.08], lishi: [111.13, 37.52], puzi: [110.93, 36.7],
  jinyang: [112.55, 37.87], xiangguo: [114.5, 37.07], ji: [116.4, 39.9], huating: [121.23, 31.03], lexiang: [111.95, 30.3],
  heqiao: [112.75, 34.85], dangyin: [114.36, 35.92], tan: [118.35, 34.6], xiapi: [117.95, 34.3], xiang: [114.88, 33.45],
  ningping: [115.2, 33.65], wuxiang: [112.85, 36.84], chiping: [116.25, 36.58], mengcheng: [115.85, 34.47],
  xiangyang: [112.14, 32.04]
};
const PLACE = { luoyang: 'Luoyang', changan: 'Chang’an', ye: 'Ye', xuchang: 'Xuchang', jianye: 'Jianye', jiankang: 'Jiankang', chengdu: 'Chengdu', pingyang: 'Pingyang', lishi: 'Lishi', puzi: 'Puzi', jinyang: 'Jinyang', xiangguo: 'Xiangguo', ji: 'Ji (Beijing)', huating: 'Huating', lexiang: 'Lexiang', heqiao: 'outside Luoyang', dangyin: 'Dangyin', tan: 'Tan, Donghai', xiapi: 'Xiapi', xiang: 'Xiang', ningping: 'Ningping', wuxiang: 'Wuxiang', chiping: 'Chiping', mengcheng: 'Mengcheng', xiangyang: 'Xiangyang' };

/* Capitals and seats shown on the map. */
const CITIES = [['Luoyang', 'luoyang'], ["Chang'an", 'changan'], ['Ye', 'ye'], ['Chengdu', 'chengdu'], ['Jianye', 'jianye'], ['Pingyang', 'pingyang'], ['Xiangguo', 'xiangguo']];

/* The eight princes of the War of the Eight Princes (291-306), drawn on the political map from the step each one
   enters the fighting: [place] by step id, carried forward until a later entry; `dies` is the step he is killed in.
   Steps not listed after his first entry keep his last place. */
const PRINCES = [
  { k: 'liang', n: ['Sima Liang', '司马亮'], t: ['Runan', '汝南王'], c: '#7b68a6', at: { '291': 'luoyang' }, dies: '291' },
  { k: 'wei', n: ['Sima Wei', '司马玮'], t: ['Chu', '楚王'], c: '#b0558f', at: { '291': 'luoyang' }, dies: '291' },
  { k: 'lun', n: ['Sima Lun', '司马伦'], t: ['Zhao', '赵王'], c: '#3d2a5c', at: { '300': 'luoyang' }, dies: '301b' },
  { k: 'jiong', n: ['Sima Jiong', '司马冏'], t: ['Qi', '齐王'], c: '#9b86c4', at: { '300': 'xuchang', '301b': 'luoyang' }, dies: '302' },
  { k: 'ai', n: ['Sima Ai', '司马乂'], t: ['Changsha', '长沙王'], c: '#c0392b', at: { '301b': 'luoyang' }, dies: '304a' },
  { k: 'ying', n: ['Sima Ying', '司马颖'], t: ['Chengdu', '成都王'], c: '#a3708f', at: { '300': 'ye', '304b': 'changan', '306': 'ye' }, dies: '306' },
  { k: 'yong', n: ['Sima Yong', '司马颙'], t: ['Hejian', '河间王'], c: '#8a7aa0', at: { '300': 'changan' }, dies: '306' },
  { k: 'yue', n: ['Sima Yue', '司马越'], t: ['Donghai', '东海王'], c: '#4b5d99', at: { '304a': 'dangyin', '304b': 'tan', '306': 'luoyang', '307': 'xuchang', '310': 'xiang' }, dies: '311a' }
];
// the war's span on the timeline: the strip of eight names shows from the first step to the last
const WAR = ['291', '311a'];

/* ---------------- the other map view: battles ---------------- */
const VIEWS = [['political', 'Political', '政治'], ['battles', 'Battles', '战役']];

/* Battles: [year, place, winner's colour key, English, Chinese, English note, Chinese note]. */
const BATTLES = [
  [272, [111.3, 30.75], 'wu', 'Xiling', '西陵', "Lu Kang retakes Xiling from the defector Bu Chan and turns back a Jin relief army.", "陆抗攻破西陵，诛杀降晋的步阐，击退晋朝援军。"],
  [280, [118.8, 32.05], 'jin', 'Jianye', '建业', "Wang Jun’s fleet reaches the Wu capital and Sun Hao surrenders.", "王濬楼船直抵建业，孙皓投降。"],
  [297, [108.25, 34.55], 'other', 'Liumo', '六陌', "Zhou Chu, sent with too few men and no support, is killed fighting Qi Wannian’s rebels.", "周处兵少无援，与齐万年军力战而死。"],
  [301, [112.45, 34.62], 'jiong', 'Luoyang', '洛阳', "The three princes’ armies beat Sima Lun’s; about 100,000 die in sixty days.", "三王联军击败赵王伦，六十余日间死者近十万。"],
  [302, [112.45, 34.62], 'jin', 'Luoyang', '洛阳', "Three days of street fighting; the regent Sima Jiong is killed by the Prince of Changsha.", "城中巷战三日，长沙王乂杀齐王冏。"],
  [303, [112.75, 34.85], 'jin', 'Qili stream', '七里涧', "Lu Ji’s army of 200,000 is routed outside Luoyang; the stream is choked with bodies.", "陆机二十余万大军在洛阳城外大败，尸体堵塞涧水。"],
  [304, [114.36, 35.92], 'ying', 'Dangyin', '荡阴', "Sima Ying routs Sima Yue’s army and captures the emperor; Ji Shao dies shielding him.", "司马颖大败司马越，俘获惠帝，嵇绍以身护驾而死。"],
  [304, [114.35, 36.33], 'wangjun', 'Ye', '邺城', "Wang Jun’s Xianbei and Wuhuan cavalry take and sack Ye.", "王浚率鲜卑、乌桓骑兵攻破邺城，大肆劫掠。"],
  [306, [108.94, 34.26], 'yue', 'Chang’an', '长安', "Sima Yue’s Xianbei troops storm Chang’an, killing more than 20,000.", "司马越的鲜卑兵攻入长安，杀二万余人。"],
  [307, [114.35, 36.33], 'shile', 'Ye', '邺城', "Ji Sang and Shi Le storm Ye, kill Sima Teng and burn the palace.", "汲桑、石勒攻破邺城，杀司马腾，焚烧宫室。"],
  [311, [115.2, 33.65], 'shile', 'Ningping', '宁平城', "Shi Le’s cavalry destroy Jin’s last great army, more than 100,000 men.", "石勒骑兵围歼晋军主力十余万人。"],
  [311, [112.45, 34.62], 'hanzhao', 'Luoyang', '洛阳', "Han troops take and burn Luoyang and capture Emperor Huai.", "汉军攻陷洛阳，焚烧宫庙，俘获晋怀帝。"],
  [314, [116.4, 39.9], 'shile', 'Ji', '蓟城', "Shi Le enters Ji by a trick and kills Wang Jun.", "石勒诈降入蓟，擒杀王浚。"],
  [316, [108.94, 34.26], 'hanzhao', 'Chang’an', '长安', "After a starving siege Emperor Min surrenders to Liu Yao.", "长安城中饥困，晋愍帝向刘曜投降。"]
];
const stepEnd = (s) => { const m = String(s.yr).match(/(\d{3})\D*$/); return m ? +m[1] : s.y; };

/* The steps and lives (js/western-jin-data.js). Each step's full map and faction names are built by
   carrying the changes forward from the step before. */
const DATA = window.WJ_DATA;
const STEPS = DATA.steps;
STEPS.reduce((prev, s) => { s.map = Object.assign({}, prev, s.own); return s.map; }, {});
STEPS.reduce((prev, s) => { s.names = Object.assign({}, prev, s.nm || {}); return s.names; }, {});
const PEOPLE = DATA.people;
// people grouped by where they stood: the court, the eight princes, the south, the northern peoples (the picker and the cast chart use this order)
const GROUPS = [
  { k: 'court', n: ['The Jin court', '晋室'], who: ['simayan', 'simazhong', 'simachi', 'simaye', 'jianan'] },
  { k: 'princes', n: ['The eight princes', '八王'], who: ['simaliang', 'simawei', 'simalun', 'simajiong', 'simaai', 'simaying', 'simayong', 'simayue'] },
  { k: 'south', n: ['The south', '南方'], who: ['luji', 'simarui'] },
  { k: 'north', n: ['The northern peoples', '北方诸族'], who: ['liuyuan', 'liuhe', 'liucong', 'liucan', 'liuyao', 'shile'] }
];
// the lifespan chart keeps the fourteen main lives; the picker also offers the later rulers of Jin and of Han–Zhao
const CAST = ['simayan', 'jianan', 'simaliang', 'simawei', 'simalun', 'simajiong', 'simaai', 'simaying', 'simayong', 'simayue', 'luji', 'simarui', 'liuyuan', 'shile'];
const ORDER = GROUPS.flatMap((g) => g.who).filter((k) => CAST.includes(k));
// for each person: the step where they die, and where they first appear
Object.values(PEOPLE).forEach((per) => {
  per.deathIdx = STEPS.findIndex((s) => per.life[s.id] && per.life[s.id][3]);
  per.firstIdx = STEPS.findIndex((s) => per.life[s.id]);
});

/* text lookups that follow the current language */
const L = () => (isZh() ? 1 : 0);
const facName = (si, f) => { const o = STEPS[si].names[f]; return o ? o[L()] : (isZh() ? ZH.fac[f] : FAC[f].n); };
const stepTitle = (i) => STEPS[i][isZh() ? 'zh' : 'en'].t;
const stepText = (i) => STEPS[i][isZh() ? 'zh' : 'en'].x;
const perName = (k) => PEOPLE[k].n[L()];
const perCh = (k) => PEOPLE[k].ch[L()];
// picker label: rulers carry their place in their state's line, e.g. "司马衷（晋朝第二君主）", "Sima Zhong (2nd ruler of Jin)"
const STATES = { jin: ['Jin', '晋朝'], han: ['Han–Zhao', '汉赵'] };
const ORD_EN = ['', '1st', '2nd', '3rd', '4th', '5th', '6th'], ORD_ZH = '〇一二三四五六';
const perLabel = (k) => {
  const r = PEOPLE[k].rule; if (!r) return perName(k);
  return isZh() ? `${perName(k)}（${STATES[r[0]][1]}第${ORD_ZH[r[1]]}君主）` : `${perName(k)} (${ORD_EN[r[1]]} ruler of ${STATES[r[0]][0]})`;
};
const placeName = (k) => (isZh() ? ZH.place[k] : PLACE[k]) || '';

/* swap the page's static text; the English is remembered from the HTML on first use */
/* swap the page's static text; the English is remembered from the HTML on first use */
const EN_TITLE = document.title;
function applyStatic() {
  document.documentElement.lang = isZh() ? 'zh-Hans' : 'en';
  document.title = isZh() ? ZH.title : EN_TITLE;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (el.__en === undefined) el.__en = el.innerHTML;
    const zh = ZH && ZH.page[el.dataset.i18n];
    el.innerHTML = isZh() && zh ? zh : el.__en;
  });
  const b = document.getElementById('langBtn');
  if (b) {
    b.textContent = isZh() ? 'English' : '中文';
    b.lang = isZh() ? 'en' : 'zh';
    b.setAttribute('aria-label', isZh() ? 'Switch to English' : '切换到中文');
  }
}
function setLang(l) {
  LANG = l;
  try { localStorage.setItem('wj-lang', l); } catch (e) {}
  try { const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); } catch (e) {}
  applyStatic();
  langHooks.forEach((f) => f());
}
const langBtn = document.getElementById('langBtn');
if (langBtn) { if (!ZH) langBtn.hidden = true; else langBtn.addEventListener('click', () => setLang(isZh() ? 'en' : 'zh')); }
applyStatic();


/* ================= THE MAP ================= */
(function () {
  const svg = document.getElementById('tkMap'); if (!svg) return;
  // wrap the map so whatever it draws beyond its own box is clipped there, not over the year or legend
  const wrap = document.createElement('div'); wrap.className = 'tk-mapwrap';
  svg.parentNode.insertBefore(wrap, svg); wrap.appendChild(svg);
  const stepsBox = document.getElementById('tkSteps');
  const yearEl = document.getElementById('tkYear'), titleEl = document.getElementById('tkTitle'), legendEl = document.getElementById('tkLegend');
  const W = 600, H = NARROW ? 470 : 600;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const hasMap = window.d3 && window.topojson && window.__WORLD110M;
  const proj = hasMap
    ? d3.geoMercator().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'MultiPoint', coordinates: [[95, 19], [125, 42.5]] })
    : null;
  if (!proj) { svg.insertAdjacentHTML('afterend', '<p class="tk-note">The map needs JavaScript and an internet connection to load.</p>'); return; }
  const pt = (ll) => proj(ll);
  const ring = (pts) => 'M' + pts.map((ll) => pt(ll).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';

  // land and sea
  // the sea reaches well past the drawing area: when the map box is wider or taller than the map,
  // the SVG shows what lies beyond its viewBox instead of blank bands (see #tkMap overflow in the CSS)
  mk('rect', { x: -W * 2, y: -H * 2, width: W * 5, height: H * 5, fill: '#dfe6ea' }, svg);
  const world = window.__WORLD110M;
  const feats = topojson.feature(world, world.objects.countries).features;
  const NEAR = new Set(['China', 'Vietnam', 'Laos', 'Myanmar', 'Mongolia', 'North Korea', 'South Korea', 'Taiwan', 'Thailand', 'Cambodia', 'Russia', 'India', 'Bhutan', 'Nepal', 'Bangladesh', 'Kazakhstan', 'Japan']);
  const HAN = new Set(['China', 'Vietnam', 'North Korea']);
  const gp = d3.geoPath(proj);
  const land = feats.filter((f) => NEAR.has(f.properties.name));
  land.forEach((f) => mk('path', { d: gp(f), fill: '#f1ede3', stroke: '#d9d2c2', 'stroke-width': 0.5 }, svg));
  // provinces are clipped to the coastline of China, Vietnam and North Korea
  const defs = mk('defs', {}, svg);
  const clip = mk('clipPath', { id: 'tkLand' }, defs);
  feats.filter((f) => HAN.has(f.properties.name)).forEach((f) => mk('path', { d: gp(f) }, clip));
  const provG = mk('g', { 'clip-path': 'url(#tkLand)' }, svg);
  const provEls = {};
  Object.entries(PROV).forEach(([k, v]) => {
    provEls[k] = mk('path', { d: ring(v.p), class: 'tk-prov', fill: FAC.jin.c, stroke: '#fff', 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, provG);
  });
  // province names, small
  const provLab = mk('g', { class: 'tk-provlab' }, svg);
  const centroid = (pts) => d3.polygonCentroid(pts.map(pt));
  const LABEL_AT = { yi: [103.5, 29.5], jiao: [110, 23.3], jiangdong: [118.6, 28.5], liang: [99.5, 38.2], liaodong: [123, 41.3], huainan: [117.2, 32.3], hanzhong: [107.3, 32.95], bingN: [109.5, 39.4], bingS: [111.2, 36.7] };
  const provTexts = Object.entries(PROV).map(([k, v]) => {
    const c = LABEL_AT[k] ? pt(LABEL_AT[k]) : centroid(v.p);
    return [k, say(provLab, c[0], c[1], v.n, { 'text-anchor': 'middle', 'font-size': NARROW ? 12 : 10.5, fill: 'rgba(20,20,20,.55)', 'font-weight': 600 })];
  });
  // cities
  const cityG = mk('g', {}, svg);
  const cityTexts = CITIES.map(([n, k]) => {
    const c = pt(P[k]);
    mk('circle', { cx: c[0], cy: c[1], r: 2.6, fill: '#1f1f22' }, cityG);
    return [n, k, say(cityG, c[0] + 5, c[1] - 4, n, { 'font-size': NARROW ? 12 : 10.5, 'font-weight': 700, fill: '#1f1f22', 'paint-order': 'stroke', stroke: 'rgba(255,255,255,.85)', 'stroke-width': 3 })];
  });
  const mapLabels = () => {
    provTexts.forEach(([k, t]) => { t.textContent = isZh() ? ZH.prov[k] : PROV[k].n; });
    cityTexts.forEach(([n, k, t]) => { t.textContent = isZh() ? ZH.city[k] : n; });
  };
  // faction names, placed at the middle of each faction's land
  const facLab = mk('g', { class: 'tk-faclab' }, svg);
  const ovG = mk('g', { class: 'tk-ov' }, svg); // markers for the economy, population and battle views
  const prG = mk('g', { class: 'wj-pr' }, svg); // the eight princes, on the political map during the war
  const strip = document.createElement('div'); strip.className = 'wj-strip';
  legendEl.parentNode.insertBefore(strip, legendEl);
  // a prince's name in the strip follows his life through the timeline
  strip.addEventListener('click', (e) => { const b = e.target.closest('button[data-p]'); if (b && window.__wjPick) window.__wjPick(b.dataset.p); });
  // a small card with the marker's name and a one-line description: on hover with a mouse, on tap on phones
  const tip = document.createElement('div'); tip.className = 'tk-tipbox'; tip.hidden = true;
  wrap.appendChild(tip);
  let tipTimer = 0;
  const showTip = (m) => {
    const c = svg.getScreenCTM(); if (!c) return;
    const p = svg.createSVGPoint(); [p.x, p.y] = m.__xy; const q = p.matrixTransform(c);
    const r = wrap.getBoundingClientRect();
    tip.innerHTML = `<b>${m.__name}</b>${m.__desc ? `<span>${m.__desc}</span>` : ''}`;
    tip.hidden = false;
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let x = q.x - r.left - w / 2, y = q.y - r.top - h - 14;
    if (y < 4) y = q.y - r.top + 16;
    tip.style.left = Math.max(4, Math.min(r.width - w - 4, x)) + 'px';
    tip.style.top = y + 'px';
  };
  const hideTip = () => { tip.hidden = true; };
  ovG.addEventListener('pointerover', (e) => { const m = e.target.closest('.tk-mk'); if (m && e.pointerType === 'mouse') showTip(m); });
  ovG.addEventListener('pointerout', (e) => { const m = e.target.closest('.tk-mk'); if (m && e.pointerType === 'mouse' && !m.contains(e.relatedTarget)) hideTip(); });
  ovG.addEventListener('click', (e) => {
    const m = e.target.closest('.tk-mk'); if (!m) return;
    showTip(m); clearTimeout(tipTimer); tipTimer = setTimeout(hideTip, 5000);
  });
  let view = 'political';
  const head = document.querySelector('.tk-head');
  const viewBox = document.createElement('div'); viewBox.className = 'tk-views'; viewBox.setAttribute('role', 'group');
  head.appendChild(viewBox);
  const renderViews = () => {
    viewBox.setAttribute('aria-label', isZh() ? '地图视图' : 'Map view');
    viewBox.innerHTML = VIEWS.map(([k, en, zh]) => `<button type="button" data-v="${k}" aria-pressed="${k === view}">${isZh() ? zh : en}</button>`).join('');
  };
  viewBox.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; view = b.dataset.v; renderViews(); draw(curSi, curWho); });
  // a switch for the big faction names on the political map
  let showNames = true;
  const namesBtn = document.createElement('button'); namesBtn.type = 'button'; namesBtn.className = 'tk-namesbtn';
  head.appendChild(namesBtn);
  const renderNamesBtn = () => {
    namesBtn.setAttribute('aria-pressed', showNames);
    namesBtn.textContent = (isZh() ? '势力名称' : 'Big names') + (showNames ? (isZh() ? '：开' : ': on') : (isZh() ? '：关' : ': off'));
  };
  namesBtn.addEventListener('click', () => { showNames = !showNames; renderNamesBtn(); draw(curSi, curWho); });
  renderViews(); renderNamesBtn();
  let curSi = 0, curWho = 'simayan';
  // the chosen person's trail and position
  const trail = mk('path', { fill: 'none', stroke: '#111', 'stroke-width': 2, 'stroke-dasharray': '2 5', 'stroke-linecap': 'round', opacity: 0.75 }, svg);
  const trailDots = mk('g', {}, svg);
  const me = mk('g', { class: 'tk-me' }, svg);
  const pulse = mk('circle', { r: 9, fill: 'none', stroke: '#111', 'stroke-width': 2, class: 'tk-pulse' }, me);
  mk('circle', { r: 7, fill: '#111', stroke: '#fff', 'stroke-width': 2.5 }, me);
  const meTag = mk('g', {}, me);
  const meBg = mk('rect', { rx: 3, height: 20, y: -32, fill: '#111' }, meTag);
  const meTx = say(meTag, 0, -18, '', { 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 800, fill: '#fff' });

  const area = (pts) => Math.abs(d3.polygonArea(pts.map(pt)));
  function drawView(si) {
    const s = STEPS[si], end = stepEnd(s), zh = isZh();
    ovG.innerHTML = ''; tip.hidden = true;
    provG.style.opacity = view === 'political' ? 1 : 0.4;
    facLab.style.display = view === 'political' && showNames ? '' : 'none';
    trail.style.display = trailDots.style.display = view === 'political' ? '' : 'none';
    if (view === 'battles') {
      BATTLES.filter((b) => b[0] <= end).forEach(([y, ll, f, en, zhn, den, dzh]) => {
        const c = pt(ll), now = y >= s.y && y <= end;
        const grp = mk('g', { transform: `translate(${c[0]} ${c[1]})`, opacity: now ? 1 : 0.7, class: 'tk-mk' }, ovG);
        Object.assign(grp, { __xy: c, __name: `${zh ? zhn : en} · ${y}`, __desc: zh ? dzh : den });
        grp.setAttribute('aria-label', grp.__name);
        mk('circle', { r: 9, fill: 'transparent' }, grp); // a bigger target for hover and tap
        if (now) mk('circle', { r: 16, fill: 'none', stroke: FAC[f].c, 'stroke-width': 2.5, class: 'tk-pulse' }, grp);
        const k = now ? 7 : 4.5;
        mk('path', { d: `M-${k} -${k} L${k} ${k} M${k} -${k} L-${k} ${k}`, stroke: FAC[f].c, 'stroke-width': now ? 4 : 2.5, 'stroke-linecap': 'round' }, grp);
        if (now) say(grp, 11, -7, `${zh ? zhn : en} ${y}`, { 'font-size': NARROW ? 13 : 12, 'font-weight': 800, fill: '#1f1f22', 'paint-order': 'stroke', stroke: 'rgba(255,255,255,.9)', 'stroke-width': 3 });
      });
      legendEl.innerHTML = `<span class="tk-lnote">${zh ? '✕ 颜色为胜方；只标注本节点的战役，悬停或点按查看说明。' : '✕ coloured by the winner; only this step’s battles are named. Hover or tap for details.'}</span>`;
    }
  }
  /* the eight princes: who is in the fight at this step, where, and who is already dead */
  const idxOf = (id) => STEPS.findIndex((x) => x.id === id);
  function princeState(pr, si) {
    const d = idxOf(pr.dies);
    let place = null, first = -1;
    for (let i = 0; i <= si; i++) { const q = pr.at[STEPS[i].id]; if (q) { place = q; if (first < 0) first = i; } }
    if (si > d) return { kind: 'dead' };
    if (first < 0) return { kind: 'waiting' };
    return { kind: si === d ? 'dies' : 'active', place };
  }
  const RANK = { on: 0, wait: 1, dead: 2 };
  function drawPrinces(si) {
    prG.innerHTML = '';
    const zh = isZh(), w0 = idxOf(WAR[0]), w1 = idxOf(WAR[1]);
    const on = si >= w0 && si <= w1;
    strip.hidden = !on;
    if (!on) return;
    const used = {};
    const chips = PRINCES.map((pr) => {
      const st = princeState(pr, si);
      // the prince being followed already has the big marker, so he gets no second dot
      if (view === 'political' && (st.kind === 'active' || st.kind === 'dies') && curWho !== 'sima' + pr.k) {
        const n = used[st.place] = (used[st.place] || 0) + 1; // princes in the same city are stacked
        const c = pt(P[st.place]), dy = Math.floor((n - 1) / 2) * (NARROW ? 19 : 16), right = n % 2 === 0; // alternate sides, then stack
        const g = mk('g', { transform: `translate(${c[0]} ${c[1]})`, opacity: st.kind === 'dies' ? 0.85 : 1 }, prG);
        mk('circle', { r: 5.5, fill: st.kind === 'dies' ? '#fff' : pr.c, stroke: st.kind === 'dies' ? pr.c : '#fff', 'stroke-width': 2 }, g);
        const lab = (zh ? pr.n[1] : pr.n[0]) + (st.kind === 'dies' ? ' †' : '');
        say(g, right ? 9 : -9, 4 + dy, lab, { 'text-anchor': right ? 'start' : 'end', 'font-size': NARROW ? 12 : 11, 'font-weight': 800, fill: pr.c, 'paint-order': 'stroke', stroke: 'rgba(255,255,255,.92)', 'stroke-width': 3.5 });
      }
      const cls = st.kind === 'dead' || st.kind === 'dies' ? 'dead' : st.kind === 'waiting' ? 'wait' : 'on';
      const tip = zh ? `${pr.t[1]}${pr.n[1]}` : `${pr.n[0]}, Prince of ${pr.t[0]}`;
      const me = curWho === 'sima' + pr.k ? ' me' : '';
      return [cls, `<button type="button" class="${cls}${me}" data-p="sima${pr.k}" style="--pc:${pr.c}" title="${tip}" aria-label="${zh ? ZH.ui.follow(pr.n[1]) : `Follow ${pr.n[0]}`}"><i></i>${zh ? pr.n[1] : pr.n[0].replace('Sima ', '')}${cls === 'dead' ? ' †' : ''}</button>`];
    }).sort((x, y) => RANK[x[0]] - RANK[y[0]]).map((x) => x[1]); // the living first, so phones see them without scrolling
    const alive = PRINCES.filter((pr) => { const k = princeState(pr, si).kind; return k === 'active'; }).length;
    strip.innerHTML = `<b>${zh ? '八王' : 'The eight princes'}</b>` + chips.join('') +
      `<em>${zh ? `在场${alive}位 · †已死` : `${alive} in the fight · † dead`}</em>`;
  }
  function draw(si, who) {
    curSi = si; curWho = who;
    const s = STEPS[si];
    Object.entries(s.map).forEach(([k, f]) => provEls[k].setAttribute('fill', FAC[f].c));
    // faction labels and legend
    facLab.innerHTML = '';
    const tally = {};
    Object.entries(s.map).forEach(([k, f]) => { const a = area(PROV[k].p); const c = centroid(PROV[k].p); (tally[f] = tally[f] || { a: 0, x: 0, y: 0 }); tally[f].a += a; tally[f].x += c[0] * a; tally[f].y += c[1] * a; });
    const total = Object.values(tally).reduce((a, t) => a + t.a, 0);
    Object.entries(tally).forEach(([f, t]) => {
      if (f === 'other' || t.a < total * 0.06) return;
      const name = facName(si, f).toUpperCase();
      say(facLab, t.x / t.a, t.y / t.a + 18, name, { 'text-anchor': 'middle', 'font-size': NARROW ? 17 : 15, 'font-weight': 800, 'letter-spacing': '.06em', fill: '#fff', 'paint-order': 'stroke', stroke: FAC[f].c, 'stroke-width': 4 });
    });
    legendEl.innerHTML = Object.keys(tally).sort((a, b) => tally[b].a - tally[a].a)
      .map((f) => `<span><i style="background:${FAC[f].c}"></i>${facName(si, f)}</span>`).join('');
    yearEl.textContent = s.yr; titleEl.textContent = stepTitle(si);
    drawView(si);
    drawPrinces(si);
    // the person: their route so far, and where they are now
    const per = PEOPLE[who], col = FAC[per.fac].c, st = status(who, si);
    const path = [];
    for (let i = 0; i <= si; i++) { const e = per.life[STEPS[i].id]; if (e && e[0] && (per.deathIdx < 0 || i <= per.deathIdx)) path.push(pt(P[e[0]])); }
    trail.setAttribute('d', path.length > 1 ? 'M' + path.map((p) => p.join(' ')).join('L') : '');
    trail.setAttribute('stroke', col);
    trailDots.innerHTML = '';
    path.slice(0, -1).forEach((p) => mk('circle', { cx: p[0], cy: p[1], r: 3, fill: col, opacity: 0.6 }, trailDots));
    if (st.place && (st.kind === 'here' || st.kind === 'silent' || st.kind === 'dies')) {
      const c = pt(P[st.place]);
      me.style.display = '';
      me.style.opacity = st.kind === 'silent' ? 0.55 : 1;
      me.setAttribute('transform', `translate(${c[0]} ${c[1]})`);
      me.querySelector('circle:nth-of-type(2)').setAttribute('fill', col);
      pulse.setAttribute('stroke', col);
      meTx.textContent = perName(who) + (st.kind === 'dies' ? ' †' : '');
      const w = meTx.getComputedTextLength() + 14;
      meBg.setAttribute('x', -w / 2); meBg.setAttribute('width', w); meBg.setAttribute('fill', col);
      // keep the name tag inside the map
      const dx = Math.max(-c[0] + w / 2 + 4, Math.min(W - c[0] - w / 2 - 4, 0));
      meTag.setAttribute('transform', `translate(${dx} ${c[1] < 40 ? 50 : 0})`);
    } else me.style.display = 'none';
  }

  /* ---------------- the steps and the person toggle ---------------- */
  let who = 'simayan', si = 0;
  const age = (per, y) => per.born ? y - per.born : null;
  /* where a person stands at step i: not yet born, an entry for this step, silent (alive, no entry), or dead */
  function status(k, i) {
    const per = PEOPLE[k], s = STEPS[i], e = per.life[s.id];
    let last = null;
    for (let j = i; j >= 0; j--) { const x = per.life[STEPS[j].id]; if (x && x[0]) { last = x[0]; break; } }
    if (per.deathIdx >= 0 && i > per.deathIdx) return { kind: 'dead', e };
    if (e) return { kind: e[3] ? 'dies' : 'here', e, place: e[0] };
    if (per.born && s.y < per.born) return { kind: 'unborn' };
    // before their first entry: with a known birth year they are simply silent, otherwise their early life is unknown
    if (i < per.firstIdx) return per.born ? { kind: 'silent', place: null } : { kind: 'early' };
    return { kind: 'silent', place: last };
  }
  function personBlock(i) {
    const per = PEOPLE[who], s = STEPS[i], st = status(who, i), U = ZH && ZH.ui, zh = isZh();
    const col = FAC[per.fac].c;
    let meta, text, cls = '';
    if (st.kind === 'dead') {
      meta = zh ? `${per.died}年去世` : `Died ${per.died}`;
      text = st.e ? st.e[zh ? 1 : 2] : (zh ? `已于${per.died}年去世。` : `${per.she ? 'She' : 'He'} died in ${per.died}.`);
      cls = ' gone';
    } else if (st.kind === 'unborn') {
      meta = zh ? `${per.born}年出生` : `Born ${per.born}`;
      text = zh ? '尚未出生。' : 'Not yet born.';
      cls = ' quiet';
    } else if (st.kind === 'early') {
      meta = zh ? '生年不详' : 'Birth year unknown';
      text = zh ? '早年事迹史书无载。' : `The record says nothing of ${per.she ? 'her' : 'his'} early years.`;
      cls = ' quiet';
    } else {
      const a = age(per, s.y);
      const ageTx = a === null ? (zh ? '年龄不详' : 'Age unknown') : a === 0 ? (zh ? '出生' : 'Born') : (zh ? `约${a}岁` : `Age about ${a}`);
      meta = ageTx + (st.place ? ` · ${placeName(st.place)}` : '') + (st.kind === 'dies' ? (zh ? ' · 去世' : ' · dies') : '');
      if (st.kind === 'silent') {
        text = zh ? `本时期史书对${per.she ? '她' : '他'}没有专门记载。` : `The sources say nothing specific about ${per.she ? 'her' : 'him'} in these years.`;
        cls = ' quiet';
      } else text = st.e[zh ? 1 : 2];
    }
    // in Chinese the name is already in characters, so the second (characters) label is left out
    const sub = zh ? '' : ` <span lang="zh">${per.zh}</span>`;
    return `<div class="tk-who${cls}" style="--pc:${col}">
      <div class="tk-av" aria-hidden="true">${perCh(who)}</div>
      <div><div class="tk-wn">${perName(who)}${sub}</div><div class="tk-wm">${meta}</div></div>
    </div><p class="tk-wt${cls}">${text}</p>${nextBtn(i)}`;
  }
  /* on the step where a ruler dies, a button to follow the next ruler of the same state */
  function nextBtn(i) {
    const r = PEOPLE[who].rule; if (!r || i !== PEOPLE[who].deathIdx) return '';
    const k = Object.keys(PEOPLE).find((x) => { const q = PEOPLE[x].rule; return q && q[0] === r[0] && q[1] === r[1] + 1; });
    if (!k) return '';
    const tx = isZh() ? `跟随下一位君主：${perName(k)}` : `Follow the next ruler: ${perName(k)}`;
    return `<button type="button" class="tk-next" data-next="${k}" style="--nc:${FAC[PEOPLE[k].fac].c}"><span class="tk-av" aria-hidden="true">${perCh(k)}</span>${tx}<span aria-hidden="true"> →</span></button>`;
  }
  function quoteBlock(i) {
    const q = STEPS[i].q; if (!q) return '';
    const src = `<div class="tk-qs">${isZh() ? '原文' : 'Original text'} · <span lang="zh">${q.s}</span></div>`;
    return `<blockquote class="tk-q">${src}<p lang="zh">「${q.c}」</p>${isZh() ? '' : `<p class="tk-qe">${q.en}</p>`}</blockquote>`;
  }

  stepsBox.innerHTML = STEPS.map((s, i) => `<div class="tk-step" data-i="${i}"><div class="card">
    <div class="tk-yr">${s.yr} <span lang="zh">· ${s.era}</span></div><h3 class="tk-h"></h3><p class="tk-p"></p>
    <div class="tk-quote"></div>
    <div class="tk-person" data-i="${i}"></div></div></div>`).join('');
  const stepEls = [...stepsBox.querySelectorAll('.tk-step')];
  const personEls = [...stepsBox.querySelectorAll('.tk-person')];
  const renderPeople = () => personEls.forEach((el, i) => { el.innerHTML = personBlock(i); });
  const renderSteps = () => stepEls.forEach((el, i) => {
    el.querySelector('.tk-h').textContent = stepTitle(i);
    el.querySelector('.tk-p').textContent = stepText(i);
    el.querySelector('.tk-quote').innerHTML = quoteBlock(i);
  });
  renderSteps();

  const toggles = document.querySelectorAll('.tk-pick');
  /* the person picker: a dropdown grouped by side (Wei, Shu, Wu), with the chosen person's badge beside it */
  const syncPicker = () => toggles.forEach((box) => {
    const sel = box.querySelector('select'); if (sel) sel.value = who;
    const av = box.querySelector('.tk-selav');
    if (av) { av.textContent = perCh(who); av.style.setProperty('--pc', FAC[PEOPLE[who].fac].c); }
  });
  function pick(k, from) {
    who = k;
    syncPicker();
    renderPeople(); draw(si, who);
    document.querySelectorAll('#castSvg .cast-row').forEach((g) => g.classList.toggle('on', g.dataset.p === k));
    if (from === 'cast') document.getElementById('tkScrolly').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
  const renderToggles = () => {
    toggles.forEach((box) => {
      const opts = GROUPS.map((g) => `<optgroup label="${g.n[L()]}">` +
        g.who.map((k) => `<option value="${k}">${perLabel(k)}</option>`).join('') + '</optgroup>').join('');
      box.innerHTML = `<span class="tk-selav" aria-hidden="true" lang="zh"></span><select class="tk-sel" aria-label="${isZh() ? '选择要跟随的人物' : 'Choose whose life to follow'}">${opts}</select>`;
    });
    syncPicker();
  };
  // the next-ruler button: switch to the successor and stay on this step, keeping keyboard focus on the card
  stepsBox.addEventListener('click', (e) => {
    const b = e.target.closest('.tk-next'); if (!b) return;
    const el = b.closest('.tk-person');
    pick(b.dataset.next);
    // the new card can be shorter, which would let the next step slide under the reading line (mid-screen,
    // or about 72% down on phones), so put this card back across that line
    const r = el.getBoundingClientRect();
    scrollBy(0, r.top + r.height / 2 - innerHeight * (NARROW ? 0.72 : 0.5));
    el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
  });
  toggles.forEach((box) => box.addEventListener('change', (e) => { if (e.target.matches('select')) pick(e.target.value); }));
  renderToggles();
  window.__wjPick = pick;
  window.__wjWho = () => who;
  mapLabels();
  langHooks.push(() => { mapLabels(); renderViews(); renderNamesBtn(); renderSteps(); renderPeople(); renderToggles(); draw(si, who); });

  function setStep(i) {
    if (i === si && stepEls[i].classList.contains('on')) return;
    si = i;
    stepEls.forEach((el, k) => el.classList.toggle('on', k === i));
    draw(si, who);
  }
  // a step becomes active when it crosses a line near the middle of the screen (lower on phones, under the map)
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStep(+e.target.dataset.i); }),
    { rootMargin: NARROW ? '-70% 0px -25% 0px' : '-48% 0px -48% 0px' });
  stepEls.forEach((el) => obs.observe(el));
  // hide the "In this story" list while the timeline is on screen, so the map can use that column
  // (the wide novel table below does the same)
  const wideOn = new Set();
  const wideObs = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) wideOn.add(e.target); else wideOn.delete(e.target); });
    document.body.classList.toggle('tk-wide', wideOn.size > 0);
  }, { rootMargin: '-20% 0px -20% 0px' });
  ['tkScrolly'].forEach((id) => { const el = document.getElementById(id); if (el) wideObs.observe(el); });
  renderPeople(); setStep(0);
})();

/* ================= THE CAST: seven lifespans on one timeline ================= */
(function () {
  const s = document.getElementById('castSvg'); if (!s) return;
  function build() {
  s.innerHTML = '';
  const NAR = matchMedia('(max-width: 560px)').matches;
  const W = NAR ? 360 : 680, L = NAR ? 12 : 150, R = W - 14, RH = NAR ? 50 : 40, T = 46;
  const H = T + ORDER.length * RH + 30;
  s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const X = (y) => L + (y - 230) / (352 - 230) * (R - L);
  const MARKS = [[265, 'Jin founded'], [280, 'Wu falls'], [291, 'Princes’ war'], [311, 'Luoyang falls'], [317, 'Eastern Jin']].map(([y, l], i) => [y, isZh() ? ZH.ui.marks[i] : l]);
  MARKS.forEach(([y, lab], i) => {
    mk('line', { x1: X(y), x2: X(y), y1: T - 8, y2: H - 22, stroke: '#d8d2c4', 'stroke-dasharray': '3 4' }, s);
    say(s, X(y), i % 2 ? T - 14 : T - 28, lab, { 'text-anchor': 'middle', 'font-size': NAR ? 10 : 11, 'font-weight': 700, fill: '#8a8578' });
  });
  [240, 260, 280, 300, 320, 340].forEach((y) => say(s, X(y), H - 6, y, { 'text-anchor': 'middle', 'font-size': 10.5, fill: '#8a8578' }));
  ORDER.forEach((k, i) => {
    const per = PEOPLE[k], col = FAC[per.fac].c, y = T + i * RH + (NAR ? 18 : 8);
    const g = mk('g', { class: 'cast-row', 'data-p': k, tabindex: 0, role: 'button', 'aria-label': isZh() ? ZH.ui.follow(perName(k)) : `Follow ${perName(k)} through the timeline` }, s);
    mk('rect', { x: 0, y: y - (NAR ? 20 : 8), width: W, height: RH, fill: 'transparent' }, g);
    const b0 = per.born || 250;
    if (!per.born) mk('rect', { x: X(230), y, width: X(b0) - X(230), height: 16, fill: 'none', stroke: col, 'stroke-dasharray': '3 3', rx: 3 }, g);
    mk('rect', { x: X(b0), y, width: X(per.died) - X(b0), height: 16, rx: 3, fill: col, class: 'cast-bar' }, g);
    const nameX = NAR ? X(b0) : L - 10, nameY = NAR ? y - 5 : y + 12;
    say(g, nameX, nameY, perName(k), { 'text-anchor': NAR ? 'start' : 'end', 'font-size': 13, 'font-weight': 800, fill: '#1f1f22' });
    say(g, X(per.died) + 6, y + 12, (per.born ? per.born : '?') + '–' + per.died, { 'font-size': 11, fill: '#5d5a55' });
    const pick = () => window.__wjPick && window.__wjPick(k, 'cast');
    g.addEventListener('click', pick);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    if (k === (window.__wjWho ? window.__wjWho() : 'simayan')) g.classList.add('on');
  });
  }
  build();
  langHooks.push(build);
})();
