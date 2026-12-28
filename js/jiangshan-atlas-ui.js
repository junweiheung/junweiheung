/* 山河紀 atlas UI. Public UI code; full prefecture geometry is loaded separately from private/. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const snapshots = window.ATLAS_SNAPSHOTS;
  const dynasties = window.DYNASTY_DATA;
  const hydro = window.HYDRO_DATA;
  if (!snapshots || !dynasties || !hydro || !window.d3) {
    $('#eventTitle').textContent = '地圖資料未載入';
    $('#eventText').textContent = '此完整本機版本需要 private/jiangshan-atlas-snapshots.js。';
    return;
  }

  // Resolve compact snapshot references exactly as the source atlas does.
  Object.keys(snapshots).forEach((key) => {
    const s = snapshots[key];
    if (s.prefRef && (!s.prefectures || !s.prefectures.length) && snapshots[s.prefRef]) s.prefectures = snapshots[s.prefRef].prefectures || [];
    if (s.regionRef && (!s.regions || !s.regions.length) && snapshots[s.regionRef]) s.regions = snapshots[s.regionRef].regions || [];
  });

  const PRESENT_YEAR = new Date().getFullYear();
  const years = [];
  // Timeline floor: earliest dynasty start in the data (so extending before 403 BCE is data-driven).
  const START_YEAR = Math.min(-403, ...dynasties.map((d) => d.fromYear));
  for (let y = START_YEAR; y <= PRESENT_YEAR; y++) if (y !== 0) years.push(y);
  const time = $('#time'), ticks = $('#ticks'), eventDots = $('#eventDots'), eraBands = $('#eraBands'), legend = $('#legend'), world = $('#mapworld'), stage = $('#mapstage');
  time.min = 0; time.max = years.length - 1; time.step = 1; time.value = 0;
  // Index of a year within `years`, accounting for the skipped year 0.
  const yearIndexFor = (year) => { const i = year - START_YEAR - (year > 0 && START_YEAR < 0 ? 1 : 0); return Math.max(0, Math.min(years.length - 1, i)); };
  const yearPosition = (year) => yearIndexFor(year) / (years.length - 1) * 100;
  const eraName = (name) => ({ '春秋':'春秋','战国':'戰國','西汉':'西漢','东汉':'東漢','三国':'三國','西晋':'西晉','东晋十六国':'東晉','南北朝':'南北朝','五代十国':'五代','北宋':'北宋','南宋':'南宋','中华民国':'民國','中华人民共和国':'中華人民共和國' }[name] || name);
  const PERSON_LABELS = {
    baiqi:['白起'], quyuan:['屈原'], qinshihuang:['秦始皇','嬴政'], lisi:['李斯'], wangjian:['王翦'], mengtian:['蒙恬'],
    liubang:['劉邦','刘邦'], xiangyu:['項羽','项羽'], zhangliang:['張良','张良'], hanwudi:['漢武帝','汉武帝','劉徹','刘彻'],
    huoqubing:['霍去病'], weiqing:['衛青','卫青'], zhangqian:['張騫','张骞'], liuxiu:['劉秀','刘秀','光武帝'], caocao:['曹操'],
    liubei:['劉備','刘备'], guanyu:['關羽','关羽'], lvbu:['呂布','吕布'], zhangfei:['張飛','张飞'], yuanshao:['袁紹','袁绍'],
    zhugeliang:['諸葛亮','诸葛亮'], zhaoyun:['趙雲','赵云'], luxun:['陸遜','陆逊'], sunquan:['孫權','孙权'], simayi:['司馬懿','司马懿'],
    jiangwei:['姜維','姜维'], wangxizhi:['王羲之'], xiean:['謝安','谢安'], huanwen:['桓溫','桓温'], xiexuan:['謝玄','谢玄'], fujian:['苻堅','苻坚'],
    yangjian:['楊堅','杨坚'], yangguang:['楊廣','杨广','隋煬帝','隋炀帝'], lishimin:['李世民','唐太宗'], weizheng:['魏徵','魏征'],
    lijing:['李靖'], wuzetian:['武則天','武则天'], direnjie:['狄仁傑','狄仁杰'], liuzongyuan:['柳宗元'], liuyuxi:['劉禹錫','刘禹锡'],
    hanyu:['韓愈','韩愈'], baijuyi:['白居易'], chairong:['柴榮','柴荣','周世宗'], zhaokuangyin:['趙匡胤','赵匡胤','宋太祖'],
    liyu_nt:['李煜','南唐後主','南唐后主'], fanzhongyan:['范仲淹'], ouyangxiu:['歐陽修','欧阳修'], baozheng:['包拯'], sushi:['蘇軾','苏轼'],
    wanganshi:['王安石'], simaguang:['司馬光','司马光'], xinqiji:['辛棄疾','辛弃疾'], luyou:['陸游','陆游'], zhudi:['朱棣','明成祖'],
    zhenghe:['鄭和','郑和'], yuqian:['于謙','于谦'], yuanchonghuan:['袁崇煥','袁崇焕'], nurhaci:['努爾哈赤','努尔哈赤'],
    huangtaiji:['皇太極','皇太极'], kangxi:['康熙'], yongzheng:['雍正'], qianlong:['乾隆'], zengguofan:['曾國藩','曾国藩'],
    hongxiuquan:['洪秀全'], lihongzhang:['李鴻章','李鸿章'], zuozongtang:['左宗棠'], sunzhongshan:['孫中山','孙中山'],
    jiangjieshi:['蔣介石','蒋介石'], maozedong:['毛澤東','毛泽东'], dengxiaoping:['鄧小平','邓小平']
  };
  // Merge upstream person lore (138 profiles with 小传/字号/生卒/别名/史源/行迹) imported from
  // jiangshan-map (GPL-3.0). Any id not already in PERSON_LABELS is added with its aliases.
  // Merge imported upstream lore with the 春秋 figures added locally (左传/史记), so both get
  // searchable labels, lifespans, 小传 and auto-populated event chronicles.
  const PERSON_LORE = Object.assign({}, window.PERSON_LORE || {}, window.CHUNQIU_PEOPLE || {});
  Object.entries(PERSON_LORE).forEach(([id, p]) => {
    if (!PERSON_LABELS[id]) PERSON_LABELS[id] = [p.zh, ...(p.aliases || [])].filter((n, i, a) => n && a.indexOf(n) === i);
  });
  const PERSONS = Object.entries(PERSON_LABELS).map(([id, names]) => ({ id, name: names[0], aliases: names }));
  PERSONS.push(
    { id:'songgaozong', name:'宋高宗', aliases:['宋高宗','趙構','赵构','高宗'], born:1107, died:1187 },
    { id:'yuefei', name:'岳飛', aliases:['岳飛','岳飞'], born:1103, died:1142 },
    { id:'qinhui', name:'秦檜', aliases:['秦檜','秦桧'], born:1090, died:1155 },
    { id:'hanshizhong', name:'韓世忠', aliases:['韓世忠','韩世忠'], born:1089, died:1151 }
  );
  const TK_DATA = window.TK_DATA || null;
  const TK_PERSON_IDS = { caocao:'caocao', liubei:'liubei', sunquan:'sunquan', zhugeliang:'zhuge', guanyu:'guanyu', simayi:'simayi' };
  const TK_COLORS = { cao:'#3e6aa8', liubei:'#4f8a55', sun:'#c2412d', jin:'#6b4f8f' };
  const TK_PLACE_COORDS = {
    qiao:[115.78,33.85],zhuo:[115.97,39.49],xiapi:[117.95,34.3],langya:[118.46,35.55],wen:[113.08,34.94],yingchuan:[113.48,34.15],xingyang:[113.38,34.8],chenliu:[114.62,34.68],puyang:[115.03,35.7],shouzhang:[116.1,36],pengcheng:[117.18,34.26],yongqiu:[114.75,34.48],wan:[112.53,33],guandu:[114.05,34.75],cangting:[115.85,36.15],liyang:[114.5,35.67],nanpi:[116.7,38.04],huguan:[113.2,36.12],bailang:[119.75,41.13],chibi:[113.9,29.75],hefei:[117.27,31.86],tongguan:[110.25,34.6],ruxu:[117.95,31.4],nanzheng:[107,33.1],changan:[108.94,34.26],mopi:[113.3,33.75],luoyang:[112.45,34.62],ye:[114.35,36.33],xu:[113.82,34.04],gaotang:[116.23,36.86],pingyuan:[116.43,37.17],pei:[116.93,34.73],runan:[114.36,33],xinye:[112.36,32.52],changban:[111.8,30.85],gongan:[112.23,30.06],fu:[104.75,31.45],jiameng:[105.75,32.3],luo:[104.4,30.99],chengdu:[104.06,30.66],yangping:[106.1,32.95],hanzhong:[107.03,33.07],yiling:[111.3,30.7],baidi:[109.57,31.05],shu:[116.95,31.45],wu:[120.6,31.3],yangxian:[119.8,31.36],chaisang:[115.97,29.7],jingkou:[119.45,32.2],jianye:[118.8,32.05],jiangling:[112.2,30.35],wuchang:[114.89,30.39],yuzhang:[115.9,28.68],longzhong:[112.05,32],linzheng:[112.6,26.9],jieting:[105.7,34.9],wuzhang:[107.6,34.3],baima:[114.6,35.6],yiyang:[112.35,28.55],maicheng:[111.75,30.95],xiangping:[123.17,41.27],fancheng:[112.14,32.05],shouchun:[116.78,32.57],kuaiji:[120.58,30]
  };
  const TK_PLACE_NAMES = { qiao:'譙縣',zhuo:'涿縣',xiapi:'下邳',langya:'琅邪',wen:'溫縣',yingchuan:'潁川',xingyang:'滎陽',chenliu:'陳留',puyang:'濮陽',shouzhang:'壽張',pengcheng:'彭城',yongqiu:'雍丘',wan:'宛城',guandu:'官渡',cangting:'倉亭',liyang:'黎陽',nanpi:'南皮',huguan:'壺關',bailang:'白狼山',chibi:'赤壁',hefei:'合肥',tongguan:'潼關',ruxu:'濡須',nanzheng:'南鄭',changan:'長安',mopi:'摩陂',luoyang:'洛陽',ye:'鄴城',xu:'許都',gaotang:'高唐',pingyuan:'平原',pei:'小沛',runan:'汝南',xinye:'新野',changban:'長坂',gongan:'公安',fu:'涪城',jiameng:'葭萌',luo:'雒城',chengdu:'成都',yangping:'陽平關',hanzhong:'漢中',yiling:'夷陵',baidi:'白帝城',shu:'舒縣',wu:'吳縣',yangxian:'陽羨',chaisang:'柴桑',jingkou:'京口',jianye:'建業',jiangling:'江陵',wuchang:'武昌',yuzhang:'豫章',longzhong:'隆中',linzheng:'臨蒸',jieting:'街亭',wuzhang:'五丈原',baima:'白馬',yiyang:'益陽',maicheng:'麥城',xiangping:'襄平',fancheng:'樊城',shouchun:'壽春',kuaiji:'會稽' };
  const tkPerson = (person) => TK_DATA && TK_DATA.people && TK_DATA.people[TK_PERSON_IDS[person.id]];
  PERSONS.forEach((person) => { const rich = tkPerson(person); if (rich) { person.born = rich.born; person.died = rich.died; person.faction = rich.fac; } });
  // Enrich from imported upstream lore: lifespan, courtesy name (字号), 小传, citations.
  PERSONS.forEach((person) => {
    const lore = PERSON_LORE[person.id]; if (!lore) return;
    if (person.born == null && lore.born != null) person.born = lore.born;
    if (person.died == null && lore.died != null) person.died = lore.died;
    if (!person.courtesy) person.courtesy = lore.courtesy;
    person.bio = lore.bio; person.cite = lore.cite;
  });
  // Idiom / allusion index: 成语 · 典故 -> the figure it comes from (only idioms whose person exists).
  const PERSON_BY_ID = new Map(PERSONS.map((p) => [p.id, p]));
  const IDIOM_INDEX = (window.PERSON_IDIOMS || [])
    .map((entry) => ({ ...entry, personObj: PERSON_BY_ID.get(entry.person) }))
    .filter((entry) => entry.personObj);
  const IDIOMS_BY_PERSON = new Map();
  IDIOM_INDEX.forEach((entry) => {
    if (!IDIOMS_BY_PERSON.has(entry.person)) IDIOMS_BY_PERSON.set(entry.person, []);
    IDIOMS_BY_PERSON.get(entry.person).push(entry);
  });
  // Event storylines (事件脉络) + relics imported from upstream: searchable, rendered as a route.
  const STORYLINES = window.EVENT_STORYLINES || {};
  const STORYLINE_INDEX = Object.values(STORYLINES);
  // A storyline is driven through the person-chronicle machinery as a synthetic "person".
  function storyAsPerson(story) {
    const campColor = new Map((story.camps || []).map((c) => [c.key, c.color]));
    const events = (story.stops || []).map((s) => ({
      year: s.year, headline: s.title || s.site, description: s.desc, site: s.site,
      coord: s.coord, dynasty: dynastyFor(s.year), source: s.quote ? [s.quote.replace(/^《/, '据《').split('》')[0] + '》'] : null,
      campColor: s.camp ? campColor.get(s.camp) : null, act: s.act, quote: s.quote,
    })).filter((e) => e.coord).sort((a, b) => a.year - b.year);
    return {
      id: 'story:' + story.key, name: story.zh, aliases: [story.zh, ...(story.aliases || [])],
      born: story.span ? story.span[0] : (events[0] && events[0].year), died: story.span ? story.span[1] : (events[events.length - 1] && events[events.length - 1].year),
      courtesy: (story.kind === 'relic' ? '国宝 · ' : '事件脉络 · ') + (story.camps || []).map((c) => c.zh).join(' ⇄ '),
      bio: story.bio, cite: null, _story: story, _storyEvents: events,
    };
  }
  const CITY_INDEX = [];
  dynasties.forEach((dynasty) => (dynasty.settlements || []).forEach((city) => {
    if (!city.coord) return;
    CITY_INDEX.push({ city, dynasty, names:[city.ancient, city.modern, ...(city.aliases || [])].filter(Boolean) });
  }));
  const MILESTONE_INDEX = dynasties.flatMap((dynasty) => (dynasty.milestones || []).map((event) => ({ event, dynasty })));
  const eraColors = ['#80583c','#77766e','#b86550','#b96d55','#5f789b','#aa8060','#6f9a85','#81739b','#9a8151','#c69c48','#ad8058','#708e61','#5b907a','#63778f','#b45d5e','#d0a33e','#647c94'];
  ticks.innerHTML = '';
  eraBands.innerHTML = ''; eventDots.innerHTML = '';
  const visibleDynasties = dynasties.filter((d) => d.fromYear <= PRESENT_YEAR && d.toYear >= START_YEAR);
  visibleDynasties.forEach((d, i) => {
    const start = Math.max(START_YEAR, d.fromYear), next = visibleDynasties[i + 1];
    const endPosition = next ? yearPosition(next.fromYear) : 100, left = yearPosition(start), width = endPosition - left;
    const band = document.createElement('div'); band.className = 'era-band' + (width < 3.2 ? ' narrow' : '');
    band.style.left = left + '%'; band.style.width = width + '%'; band.style.background = eraColors[i % eraColors.length];
    band.innerHTML = '<span>' + eraName(d.title) + '</span>'; eraBands.appendChild(band);
    (d.milestones || []).filter((m) => m.year >= START_YEAR && m.year <= PRESENT_YEAR && m.year !== 0).forEach((m) => {
      const mark = document.createElement('i'); mark.style.left = yearPosition(m.year) + '%'; eventDots.appendChild(mark);
    });
  });
  const boundaryYears = visibleDynasties.map((d) => d.fromYear).filter((y) => y >= START_YEAR && y <= PRESENT_YEAR && y !== 0).concat(PRESENT_YEAR);
  let lastTick = -99;
  boundaryYears.forEach((y, i) => {
    const pos = yearPosition(y), isEdge = i === 0 || i === boundaryYears.length - 1;
    if (!isEdge && pos - lastTick < 2.25) return;
    const s = document.createElement('span'); s.textContent = i === boundaryYears.length - 1 ? '今' : yearText(y); s.style.left = pos + '%'; ticks.appendChild(s); lastTick = pos;
  });

  const DEG = Math.PI / 180, RAD = 180 / Math.PI, MIN_ZOOM = .65, MAX_ZOOM = 8, bounds = { west: 66, east: 142, south: 14, north: 55 };
  const mapWidth = 1000, mapHeight = 700, mapLeft = 100, mapTop = 30;
  const latMerc = (lat) => Math.log(Math.tan(Math.PI * .25 + Math.max(-85, Math.min(85, lat)) * DEG * .5));
  const northMerc = latMerc(bounds.north), spanLat = (northMerc - latMerc(bounds.south)) * RAD;
  const mapScale = Math.min(mapWidth / (bounds.east - bounds.west), mapHeight / spanLat);
  const padX = (mapWidth - (bounds.east - bounds.west) * mapScale) * .5, padY = (mapHeight - spanLat * mapScale) * .5;
  const projection = ([lon, lat]) => [mapLeft + (lon - bounds.west) * mapScale + padX, mapTop + (northMerc - latMerc(lat)) * RAD * mapScale + padY];
  const palette = ['#9d4b3e','#5f8175','#b18443','#8c6b54','#5b8187','#947750','#728d59','#6d8097','#80688a','#a06d55','#a34f6b','#3f7566'];
  const earthCountries = window.topojson && window.__WORLD110M
    ? topojson.feature(window.__WORLD110M, window.__WORLD110M.objects.countries).features.filter((f) => {
      const b = d3.geoBounds(f); return b[1][0] >= 60 && b[0][0] <= 150 && b[1][1] >= 5 && b[0][1] <= 62;
    }) : [];
  let yearIndex = 0, currentNames = [], regionEls = [], timer = null, resetTimer = null, scale = 1, tx = 0, ty = 0, drag = null, currentChronicleKey = '', selectedCountry = null, selectedPerson = null, searchMatches = [], searchActiveIndex = -1, activeIdiom = null, activeEventIndex = -1;

  ['earth','land','world','regions','adminRegions','prefectures','labels','cities','lakes','rivers','hydroLabels','personRoute'].forEach((id) => { document.getElementById(id).innerHTML = ''; });

  function yearText(y) { return y < 0 ? '前' + -y : String(y); }
  function dynastyFor(y) {
    let out = dynasties[0];
    for (const d of dynasties) { if (y >= d.fromYear) out = d; else break; }
    return out;
  }
  function phaseFor(d, y) {
    const ps = d.phases && d.phases.length ? d.phases : [{ until: d.toYear + 1, snap: 's_' + d.key }];
    return ps.find((p) => y < p.until) || ps[ps.length - 1];
  }
  function shapeFeature(x) { return { type: 'Feature', properties: x, geometry: x.shape }; }
  function orientRing(ring, hole) {
    let area = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) area += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
    return area && ((area > 0) === !hole) ? ring : ring.slice().reverse();
  }
  function smoothRing(ring) {
    if (!ring || ring.length < 3) return '';
    let n = ring.length;
    if (n > 3 && Math.abs(ring[0][0] - ring[n - 1][0]) < 1e-6 && Math.abs(ring[0][1] - ring[n - 1][1]) < 1e-6) n--;
    const pts = Array.from({ length: n }, (_, i) => projection(ring[i])), start = [], end = [], curved = [];
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), t = len >= 2.2 ? Math.min(.1, 1.3 / len) : 0;
      start[i] = [a[0] + dx * t, a[1] + dy * t]; end[i] = [b[0] - dx * t, b[1] - dy * t]; curved[i] = !!t;
    }
    let out = 'M' + start[0][0].toFixed(1) + ' ' + start[0][1].toFixed(1);
    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n;
      if (curved[i]) out += 'L' + end[i][0].toFixed(1) + ' ' + end[i][1].toFixed(1);
      const v = pts[next];
      out += curved[i] && curved[next]
        ? 'Q' + v[0].toFixed(1) + ' ' + v[1].toFixed(1) + ' ' + start[next][0].toFixed(1) + ' ' + start[next][1].toFixed(1)
        : 'L' + start[next][0].toFixed(1) + ' ' + start[next][1].toFixed(1);
    }
    return out + 'Z';
  }
  function shapePath(shape) {
    if (!shape) return '';
    const polys = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
    return polys.map((poly) => poly.map((ring, i) => smoothRing(orientRing(ring, i > 0))).join('')).join('');
  }
  function shapeArea(shape) {
    if (!shape) return 0;
    const polys = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
    return d3.sum(polys, (poly) => Math.abs(d3.polygonArea(poly[0].map(projection))));
  }
  function ringContains(ring, pt) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
      if (((yi > pt[1]) !== (yj > pt[1])) && (pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }
  function shapeContains(shape, pt) {
    if (!shape) return false;
    const polys = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
    return polys.some((poly) => ringContains(poly[0], pt) && !poly.slice(1).some((hole) => ringContains(hole, pt)));
  }
  const riverLine = d3.line().curve(d3.curveCatmullRom.alpha(.5)).x((p) => projection(p)[0]).y((p) => projection(p)[1]);
  function colorFor(name, tint) {
    let base = tint && tint !== '#3d3934' && tint !== '#5a554f' ? tint : null;
    let n = 0; for (const c of name) n = (n * 31 + c.charCodeAt(0)) >>> 0;
    if (!base) base = palette[n % palette.length];
    const muted = d3.hsl(base); muted.s *= .62; muted.l = Math.min(.68, muted.l + .075);
    return muted.formatHex();
  }
  function isPresent(x, y) { return (x.appear == null || y >= x.appear) && (x.vanish == null || y <= x.vanish); }
  function isCapitalAt(city, y) { return !!city.isCapital && (!city.capitalPeriods || city.capitalPeriods.some((period) => y >= period[0] && y <= period[1])); }
  function isMilitarySite(city) {
    const name = city.ancient || '', note = city.remark || '';
    return /(關|关|塞|壁|堡|寨|隘|軍鎮|军镇)$/.test(name) || /(軍事重鎮|军事重镇|水軍重鎮|水军重镇|軍鎮|军镇|要塞|校尉駐|校尉驻)/.test(note);
  }

  function findPerson(query) {
    const normalized = query.trim().toLowerCase();
    return PERSONS.find((person) => person.id === normalized || person.aliases.some((alias) => alias.toLowerCase() === normalized));
  }
  function personEvents(person) {
    if (person._storyEvents) return person._storyEvents;
    const rich = tkPerson(person);
    if (rich) {
      const steps = new Map((TK_DATA.steps || []).map((step) => [String(step.id), step]));
      return Object.entries(rich.life).map(([stepId, life]) => {
        const step = steps.get(String(stepId)), year = step ? +step.y : +stepId, placeKey = life[0];
        return { year, headline:(step && step.zh && step.zh.t) || (yearText(year) + '年'), description:life[1], source:step && step.q && step.q.s, site:TK_PLACE_NAMES[placeKey] || placeKey, coord:TK_PLACE_COORDS[placeKey], dynasty:dynastyFor(year), rich:true };
      }).filter((event) => event.coord && Number.isFinite(event.year)).sort((a,b) => a.year - b.year);
    }
    const seen = new Set(), events = [];
    dynasties.forEach((dynasty) => (dynasty.milestones || []).forEach((milestone) => {
      const withinLife = (person.born == null || milestone.year >= person.born) && (person.died == null || milestone.year <= person.died);
      const explicitlyLinked = (milestone.persons || []).includes(person.id);
      const mentioned = withinLife && person.aliases.some((alias) => milestone.headline.includes(alias));
      const key = milestone.year + ':' + milestone.headline;
      if ((explicitlyLinked || mentioned) && !seen.has(key) && milestone.coord) {
        seen.add(key); events.push(Object.assign({ dynasty }, milestone));
      }
    }));
    // Merge curated lore route stops imported from upstream (e.g. 刘禅 234 罢相亲政).
    const lore = PERSON_LORE[person.id];
    if (lore && lore.stops) lore.stops.forEach((stop) => {
      if (!stop.coord) return;
      const near = events.some((e) => e.year === stop.year && e.coord && Math.abs(e.coord[0] - stop.coord[0]) < 0.5 && Math.abs(e.coord[1] - stop.coord[1]) < 0.5);
      if (near) return;
      events.push({ dynasty: dynastyFor(stop.year), year: stop.year, headline: stop.title || stop.site, description: stop.desc, site: stop.site, coord: stop.coord });
    });
    // Attach idioms (成语/典故) to the life event they stem from, matched by year.
    const personIdioms = IDIOMS_BY_PERSON.get(person.id) || [];
    if (personIdioms.length && events.length) {
      const bare = (s) => String(s).replace(/[，,、·]/g, '');
      const attach = (target, entry) => {
        if (!target) return;
        if (!target.idioms) target.idioms = [];
        if (!target.idioms.some((i) => bare(i.idiom) === bare(entry.idiom))) target.idioms.push({ idiom: entry.idiom, note: entry.note });
      };
      personIdioms.forEach((entry) => {
        if (entry.year != null) {
          // dated idiom: attach to the nearest event (snap to the right one; up to a few years)
          const target = events.reduce((best, e) => Math.abs(e.year - entry.year) < Math.abs(best.year - entry.year) ? e : best, events[0]);
          attach(Math.abs(target.year - entry.year) <= 5 ? target : events[0], entry);
        } else {
          // undated idiom (e.g. 胯下之辱, 多多益善): anchor to the person's first event so it
          // still shows *within* the chronicle rather than only in the top banner.
          attach(events[0], entry);
        }
      });
    }
    return events.sort((a, b) => a.year - b.year || (a.month || 0) - (b.month || 0));
  }

  // Active-year span of a person: explicit lifespan when known, else the range of their events.
  function personRange(person) {
    const events = personEvents(person);
    if (!events.length && person.born == null) return null;
    const years = events.map((event) => event.year);
    const start = person.born != null ? person.born : Math.min(...years);
    const end = person.died != null ? person.died : (years.length ? Math.max(...years) : start);
    return { start, end, hasEvents: events.length > 0 };
  }
  // People whose active years overlap the given person's, each selectable (so each era yields its own contemporaries).
  function contemporaryPeople(person, limit = 10) {
    const range = personRange(person);
    if (!range) return [];
    return PERSONS
      .map((candidate) => ({ candidate, range: personRange(candidate) }))
      .filter(({ candidate, range: other }) =>
        other && other.hasEvents &&
        candidate.id !== person.id &&
        other.start <= range.end && other.end >= range.start)
      .sort((a, b) => a.range.start - b.range.start)
      .slice(0, limit)
      .map(({ candidate }) => candidate);
  }

  function intervalTouches(a, b) {
    const nextYear = a.end === -1 ? 1 : a.end + 1;
    return b.start <= nextYear;
  }
  function countryPhaseEntries(name) {
    const entries = [];
    const addControlPeriod = (start, end, text) => entries.push({ start, end, dynasty:dynastyFor(start), phase:{ overview:text }, text });
    if (name === '中華民國（臺灣）') addControlPeriod(1949, PRESENT_YEAR, '1949 至今 · 中華民國政府遷臺後持續實際管轄臺灣、澎湖、金門與馬祖');
    if (name === '英屬香港') {
      addControlPeriod(1842, 1911, '1842—1911 · 香港島割讓英國，其後英國取得九龍並租借新界');
      addControlPeriod(1912, 1948, '1912—1948 · 香港由英國管治，日佔時期除外');
      addControlPeriod(1949, 1996, '1949—1996 · 香港維持英國管治，至 1997 年主權移交');
    }
    if (name === '葡屬澳門') {
      addControlPeriod(1887, 1911, '1887—1911 · 清政府承認葡萄牙永久居住及管理澳門');
      addControlPeriod(1912, 1948, '1912—1948 · 澳門延續葡萄牙管治');
      addControlPeriod(1949, 1998, '1949—1998 · 澳門由葡萄牙管治，至 1999 年政權移交');
    }
    dynasties.forEach((d) => {
      const phases = d.phases && d.phases.length ? d.phases : [{ until: d.toYear + 1, snap: 's_' + d.key, overview: d.summary }];
      phases.forEach((phase, phaseIndex) => {
        const start = phaseIndex ? phases[phaseIndex - 1].until : d.fromYear;
        let end = Math.min(d.toYear, phase.until - 1, PRESENT_YEAR); if (end === 0) end = -1;
        const snap = snapshots[phase.snap] || snapshots['s_' + d.key];
        const countryExists = snap && (snap.polities || []).some((polity) => polity.title === name);
        const modernCountry = d.key === 'prc' && name === eraName(d.title);
        if (start <= PRESENT_YEAR && snap && (countryExists || modernCountry)) {
          entries.push({ start, end, dynasty: d, phase, text: phase.overview || snap.caption || d.summary || '' });
        }
      });
    });
    return entries.sort((a, b) => a.start - b.start);
  }
  function countryRun(name, y) {
    const entries = countryPhaseEntries(name);
    if (!entries.length) return [];
    let index = entries.findIndex((entry) => y >= entry.start && y <= entry.end);
    if (index < 0) index = entries.reduce((best, entry, i) => {
      const distance = y < entry.start ? entry.start - y : y - entry.end;
      const bestEntry = entries[best], bestDistance = y < bestEntry.start ? bestEntry.start - y : y - bestEntry.end;
      return distance < bestDistance ? i : best;
    }, 0);
    let first = index, last = index;
    while (first > 0 && intervalTouches(entries[first - 1], entries[first])) first--;
    while (last < entries.length - 1 && intervalTouches(entries[last], entries[last + 1])) last++;
    return entries.slice(first, last + 1);
  }
  function openChronicle() {
    const panel = $('#chronicle'), toggle = $('#chronicleToggle');
    if (!panel.classList.contains('closed')) return;
    panel.classList.remove('closed'); $('#layers').classList.remove('panel-closed');
    toggle.textContent = '›'; toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', '收起大事記');
  }
  // Milestones that are specifically about a given state (by name mention in headline/citation),
  // within the chunqiu era. Gives each state its own event list.
  // Lifespan of each tracked state [firstYear, lastYear] — bounds the event scan so a single
  // char like 秦/齐/楚 doesn't wrongly match later dynasties' place/regime names.
  const STATE_SPAN = {
    '晋': [-1033, -376], '齐': [-1046, -221], '楚': [-1030, -223], '秦': [-770, -221],
    '鲁': [-1043, -256], '郑': [-806, -375], '宋': [-1040, -286], '卫': [-1040, -209],
    '吴': [-585, -473], '越': [-510, -334], '燕': [-1044, -222], '陈': [-1046, -478],
    '蔡': [-1046, -447], '曹': [-1046, -487], '莒': [-1046, -431], '纪': [-1046, -690],
    '莱': [-1046, -567], '邢': [-1046, -635], '许': [-1046, -375], '徐': [-1046, -512],
    '中山': [-414, -296], '魏': [-403, -225], '赵': [-403, -222], '韩': [-403, -230],
  };
  function stateMilestones(name) {
    if (!(window.STATE_LORE || {})[name]) return [];
    const alt = { '晋': ['晉'], '齐': ['齊'], '郑': ['鄭'], '卫': ['衛'], '陈': ['陳'], '吴': ['吳'], '鲁': ['魯'], '赵': ['趙'], '韩': ['韓'], '燕': [] };
    const needles = [name, ...(alt[name] || [])];
    const span = STATE_SPAN[name] || [-1046, PRESENT_YEAR];
    // Scan ALL eras within the state's lifespan so a state spanning 春秋→战国 shows its full arc.
    const seen = new Set(), out = [];
    dynasties.forEach((d) => (d.milestones || []).forEach((m) => {
      if (!m.coord || m.year < span[0] || m.year > span[1]) return;
      const hit = needles.some((n) => m.headline.includes(n)) || (m.cite || []).some((c) => needles.some((n) => c.includes(n)));
      const k = m.year + ':' + m.headline;
      if (hit && !seen.has(k)) { seen.add(k); out.push(m); }
    }));
    return out.sort((a, b) => a.year - b.year);
  }
  function updateStateChronicle(name, y, lore, events) {
    $('#personProfile').hidden = true;
    $('#chronicleBack').classList.add('show');
    const years = events.length ? [events[0].year, events[events.length - 1].year] : [-770, -403];
    $('#chronicleEra').textContent = name;
    $('#chronicleRange').textContent = yearText(years[0]) + ' — ' + yearText(years[1]);
    $('#chronicleBadge').textContent = '国别'; $('#chronicleSeat').textContent = name + '国 · 春秋列国';
    $('#chronicleLink').textContent = '国史'; $('#chronicleSectionTitle').textContent = name + '国大事';
    $('#chronicleSummary').textContent = lore || ('按《左传》《史记》所载' + name + '国相关史事编年。');
    const key = 'state:' + name;
    const eventList = $('#eventList');
    if (currentChronicleKey !== key) {
      currentChronicleKey = key; eventList.innerHTML = '';
      if (!events.length) { const empty = document.createElement('div'); empty.className = 'search-empty'; empty.textContent = '暂无该国编年史事（仅存小传）'; eventList.appendChild(empty); }
      events.forEach((m) => {
        const button = document.createElement('button'); button.className = 'event-item'; button.dataset.year = m.year;
        const eventYear = document.createElement('span'); eventYear.className = 'event-year'; eventYear.textContent = yearText(m.year) + ' 年';
        const eventCopy = document.createElement('span'); eventCopy.className = 'event-copy'; eventCopy.textContent = m.headline;
        if (m.site) { const site = document.createElement('small'); site.className = 'event-site'; site.textContent = m.site; eventCopy.appendChild(site); }
        appendCitation(eventCopy, m.cite);
        button.append(eventYear, eventCopy);
        button.onclick = () => { render(yearIndexFor(m.year)); if (m.coord) focusCoordinate(m.coord, 2); };
        eventList.appendChild(button);
      });
    }
    const items = [...eventList.querySelectorAll('.event-item')];
    let active = items[0] || null;
    items.forEach((it) => { if (+it.dataset.year <= y) active = it; });
    items.forEach((it) => it.classList.toggle('active', it === active));
    if (active && !$('#chronicle').classList.contains('closed')) active.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }
  function updateKoreaChronicle(name, y, lore, events, region) {
    const r = region || { badge: '朝鲜半岛', fallback: '按《三国史记》《高丽史》《朝鲜王朝实录》等所载', keyPrefix: 'korea' };
    $('#personProfile').hidden = true;
    $('#chronicleBack').classList.add('show');
    const years = events.length ? [events[0].year, events[events.length - 1].year] : [-2333, PRESENT_YEAR];
    $('#chronicleEra').textContent = name;
    $('#chronicleRange').textContent = yearText(years[0]) + ' — ' + yearText(years[1]);
    $('#chronicleBadge').textContent = r.badge; $('#chronicleSeat').textContent = name + ' · 历代政权';
    $('#chronicleLink').textContent = '国史'; $('#chronicleSectionTitle').textContent = name + '大事';
    $('#chronicleSummary').textContent = lore || (r.fallback + name + '史事编年。');
    const key = r.keyPrefix + ':' + name;
    const eventList = $('#eventList');
    if (currentChronicleKey !== key) {
      currentChronicleKey = key; eventList.innerHTML = '';
      if (!events.length) { const empty = document.createElement('div'); empty.className = 'search-empty'; empty.textContent = '暂无该政权编年史事（仅存小传）'; eventList.appendChild(empty); }
      events.forEach((m) => {
        const button = document.createElement('button'); button.className = 'event-item'; button.dataset.year = m.year;
        const eventYear = document.createElement('span'); eventYear.className = 'event-year'; eventYear.textContent = yearText(m.year) + ' 年';
        const eventCopy = document.createElement('span'); eventCopy.className = 'event-copy'; eventCopy.textContent = m.headline;
        if (m.site) { const site = document.createElement('small'); site.className = 'event-site'; site.textContent = m.site; eventCopy.appendChild(site); }
        appendCitation(eventCopy, m.cite);
        button.append(eventYear, eventCopy);
        button.onclick = () => { render(yearIndexFor(m.year)); if (m.coord) focusCoordinate(m.coord, 2); };
        eventList.appendChild(button);
      });
    }
    const items = [...eventList.querySelectorAll('.event-item')];
    let active = items[0] || null;
    items.forEach((it) => { if (+it.dataset.year <= y) active = it; });
    items.forEach((it) => it.classList.toggle('active', it === active));
    if (active && !$('#chronicle').classList.contains('closed')) active.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }
  function updateCountryChronicle(name, y) {
    $('#personProfile').hidden = true;
    // Korean kingdoms carry their own lore + chronology (三国史记/高丽史/朝鲜王朝实录).
    const koreaLore = (window.KOREA_LORE || {})[name];
    const koreaEvents = ((window.KOREA_EVENTS || {})[name] || []).slice().sort((a, b) => a.year - b.year);
    if (koreaLore || koreaEvents.length) { updateKoreaChronicle(name, y, koreaLore, koreaEvents); return; }
    // Japanese periods carry their own lore + chronology (日本书纪/吾妻镜/信长公记等).
    const japanLore = (window.JAPAN_LORE || {})[name];
    const japanEvents = ((window.JAPAN_EVENTS || {})[name] || []).slice().sort((a, b) => a.year - b.year);
    if (japanLore || japanEvents.length) { updateKoreaChronicle(name, y, japanLore, japanEvents, { badge: '日本列島', fallback: '按《日本书纪》《吾妻镜》《太平记》《信长公记》等所载', keyPrefix: 'japan' }); return; }
    // Edo daimyo domains: no per-domain chronology, show a summary keyed off the domain name.
    if ((window.JAPAN_DOMAINS || []).some((f) => f.title === name)) {
      const lore = name + '是江户时代的大名领地（藩）之一。疆域为据《幕末期近世村领域数据》（CC BY-SA）村落坐标计算之泰森多边形近似，反映庆应四年（1868）旧高旧领之领分。';
      updateKoreaChronicle(name, y, lore, [], { badge: '江戶諸藩', fallback: '', keyPrefix: 'han' }); return;
    }
    // If this state has its OWN recorded history (a 国别小传 and/or name-matched milestones),
    // show that instead of the shared era phase text — so each 春秋 state reads differently.
    const stateLore = (window.STATE_LORE || {})[name];
    const stateEvents = stateMilestones(name);
    if (stateLore || stateEvents.length) { updateStateChronicle(name, y, stateLore, stateEvents); return; }
    const run = countryRun(name, y);
    if (!run.length) { selectedCountry = null; updateChronicle(dynastyFor(y), y); return; }
    const first = run[0], last = run[run.length - 1], key = 'country:' + name + ':' + first.start + ':' + last.end;
    $('#chronicleBack').classList.add('show');
    $('#chronicleEra').textContent = name;
    $('#chronicleRange').textContent = yearText(first.start) + ' — ' + yearText(last.end);
    $('#chronicleBadge').textContent = '沿革'; $('#chronicleSeat').textContent = name + ' · 疆域與政權';
    $('#chronicleLink').textContent = '國史'; $('#chronicleSectionTitle').textContent = '歷史階段';
    $('#chronicleSummary').textContent = '按年份整理' + name + '在這一段連續歷史時期的疆域變化。拖動下方時間軸，右側會同步定位到當時階段。';
    const eventList = $('#eventList');
    if (currentChronicleKey !== key) {
      currentChronicleKey = key; eventList.innerHTML = '';
      run.forEach((entry) => {
        const button = document.createElement('button'); button.className = 'event-item country-phase';
        button.dataset.year = entry.start; button.dataset.end = entry.end;
        const eventYear = document.createElement('span'); eventYear.className = 'event-year';
        eventYear.textContent = yearText(entry.start) + '—' + yearText(entry.end);
        const eventCopy = document.createElement('span'); eventCopy.className = 'event-copy';
        const description = entry.text.includes('·') ? entry.text.split('·').slice(1).join('·').replace(/[（）()]/g, '').trim() : entry.text;
        eventCopy.textContent = description;
        const era = document.createElement('small'); era.className = 'event-site'; era.textContent = eraName(entry.dynasty.title); eventCopy.appendChild(era);
        button.append(eventYear, eventCopy); button.onclick = () => render(yearIndexFor(entry.start)); eventList.appendChild(button);
      });
    }
    const eventItems = [...eventList.querySelectorAll('.event-item')];
    let activeItem = eventItems[0] || null;
    eventItems.forEach((item) => { if (y >= +item.dataset.year && y <= +item.dataset.end) activeItem = item; });
    eventItems.forEach((item) => item.classList.toggle('active', item === activeItem));
    if (activeItem && !$('#chronicle').classList.contains('closed')) activeItem.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }
  function selectCountry(name, y = years[yearIndex]) {
    if (selectedCountry === name && !selectedPerson) {
      selectedCountry = null; currentChronicleKey = ''; updateChronicle(dynastyFor(y), y); highlight(); return;
    }
    selectedPerson = null; activeIdiom = null; d3.select('#personRoute').selectAll('*').remove();
    selectedCountry = name; currentChronicleKey = ''; openChronicle();
    const onMap = currentNames.includes(name) || regionEls.some((el) => el.dataset.power === name);
    updateCountryChronicle(name, y); highlight(onMap ? name : null);
  }

  // Build a "据《X》卷N 《Y》卷M" citation line; renders nothing when there is no real source.
  function appendCitation(container, source) {
    const list = (Array.isArray(source) ? source : [source]).map((s) => String(s || '').trim()).filter(Boolean);
    if (!list.length) return;
    const cite = document.createElement('small'); cite.className = 'event-cite';
    cite.appendChild(document.createTextNode('据'));
    list.forEach((src) => { const span = document.createElement('span'); span.className = 'cite-src'; span.textContent = src; cite.appendChild(span); });
    container.appendChild(cite);
  }
  function updatePersonChronicle(person, y) {
    const events = personEvents(person), eventList = $('#eventList');
    if (!events.length) return;
    const first = events[0], last = events[events.length - 1], lifeRange = person.born != null
      ? yearText(person.born) + ' — ' + yearText(person.died) : yearText(first.year) + ' — ' + yearText(last.year);
    $('#chronicleBack').classList.add('show'); $('#chronicleEra').textContent = person.name; $('#chronicleRange').textContent = lifeRange;
    const isStory = !!person._story;
    $('#chronicleBadge').textContent = isStory ? (person._story.kind === 'relic' ? '国宝' : '事件') : '人物';
    $('#chronicleSeat').textContent = person.courtesy || ('生平足跡 · ' + events.length + ' 項記錄');
    $('#chronicleLink').textContent = '圖志'; $('#chronicleSectionTitle').textContent = isStory ? (person._story.kind === 'relic' ? '流转脉络' : '事件脉络') : '生平大事';
    const citeText = person.cite && person.cite.length ? '　据' + person.cite.join('　') : '';
    const bioText = person.bio
      ? person.bio + citeText
      : (tkPerson(person) ? '按年閱讀人物生平；每一則記錄同時連結當年的疆域與活動地點。點選事件可在地圖上循跡。' : '依據本地歷史資料中的人物標記與姓名記載整理。點選事件可切換到當年疆域，並在地圖上定位其活動地點。');
    const summaryEl = $('#chronicleSummary'); summaryEl.textContent = '';
    if (activeIdiom && activeIdiom.idiom) {
      const banner = document.createElement('span'); banner.className = 'chronicle-idiom';
      const tag = document.createElement('b'); tag.textContent = '典故 · ' + activeIdiom.idiom;
      banner.appendChild(tag);
      if (activeIdiom.note) banner.appendChild(document.createTextNode('　' + activeIdiom.note));
      summaryEl.appendChild(banner);
    }
    summaryEl.appendChild(document.createTextNode(bioText));
    updatePersonProfile(person, events, y);
    const key = 'person:' + person.id;
    if (currentChronicleKey !== key) {
      currentChronicleKey = key; eventList.innerHTML = '';
      events.forEach((event, index) => {
        const button = document.createElement('button'); button.className = 'event-item person-event'; button.dataset.year = event.year; button.dataset.index = index;
        const eventYear = document.createElement('span'); eventYear.className = 'event-year'; eventYear.textContent = yearText(event.year) + ' 年';
        const eventCopy = document.createElement('span'); eventCopy.className = 'event-copy';
        const headline = document.createElement('strong'); headline.textContent = event.headline; eventCopy.appendChild(headline);
        if (event.description) { const detail = document.createElement('span'); detail.className = 'event-detail'; detail.textContent = event.description; eventCopy.appendChild(detail); }
        if (person.born != null && !person._story) { const age = document.createElement('span'); age.className = 'event-age'; age.textContent = '時年 ' + Math.max(1, event.year - person.born + 1) + ' 歲'; eventCopy.appendChild(age); }
        if (event.act) { const act = document.createElement('span'); act.className = 'event-age'; act.textContent = event.act; eventCopy.appendChild(act); }
        const site = document.createElement('small'); site.className = 'event-site'; site.textContent = eraName(event.dynasty.title) + ' · ' + event.site; eventCopy.appendChild(site);
        if (event.idioms && event.idioms.length) {
          const idiomRow = document.createElement('span'); idiomRow.className = 'event-idioms';
          event.idioms.forEach((it) => { const chip = document.createElement('span'); chip.className = 'event-idiom-chip'; chip.textContent = '典故 · ' + it.idiom; if (it.note) { chip.dataset.idiom = it.idiom; chip.dataset.note = it.note; } idiomRow.appendChild(chip); });
          eventCopy.appendChild(idiomRow);
        }
        appendCitation(eventCopy, event.source);
        button.append(eventYear, eventCopy);
        button.onclick = () => { activeEventIndex = index; render(yearIndexFor(event.year)); focusCoordinate(event.coord, 2); };
        eventList.appendChild(button);
      });
    }
    const eventItems = [...eventList.querySelectorAll('.person-event')];
    let activeItem = eventItems[0] || null;
    // Highlight by the year the timeline is at; but if the user explicitly clicked an event
    // (recorded by index), honour that exact one — so same-year events don't steal each other's
    // selection.
    const clicked = activeEventIndex >= 0 ? eventItems.find((it) => +it.dataset.index === activeEventIndex) : null;
    if (clicked && +clicked.dataset.year === y) {
      activeItem = clicked;
    } else {
      eventItems.forEach((item) => { if (+item.dataset.year <= y) activeItem = item; });
    }
    eventItems.forEach((item) => item.classList.toggle('active', item === activeItem));
    if (activeItem && !$('#chronicle').classList.contains('closed')) activeItem.scrollIntoView({ block:'nearest', behavior:'auto' });
  }
  function updatePersonProfile(person, events, y) {
    const profile = $('#personProfile'), rich = tkPerson(person), first = events[0], last = events[events.length - 1];
    const born = person.born != null ? person.born : first.year, died = person.died != null ? person.died : last.year, span = Math.max(1, died - born);
    const color = TK_COLORS[(rich && rich.fac) || person.faction] || '#835437';
    profile.hidden = false; profile.style.setProperty('--person-color', color);
    if (profile.dataset.person !== person.id) {
      profile.dataset.person = person.id;
      $('#personAvatar').textContent = person.name.slice(-1); $('#personAvatar').style.background = color;
      $('#personProfileName').textContent = rich ? rich.zh : person.name;
      $('#personBorn').textContent = yearText(born) + ' 生'; $('#personDied').textContent = yearText(died) + ' 卒';
      const ticksBox = $('#personLifeTicks'); ticksBox.innerHTML = ''; events.forEach((event) => { const tick = document.createElement('i'); tick.style.left = Math.max(0, Math.min(100, (event.year - born) / span * 100)) + '%'; ticksBox.appendChild(tick); });
      const related = $('#personRelated'); related.innerHTML = '';
      contemporaryPeople(person).forEach((candidate) => {
        const button = document.createElement('button'); button.type = 'button'; button.textContent = candidate.name; button.classList.toggle('active', candidate.id === person.id); button.onclick = () => selectPerson(candidate); related.appendChild(button);
      });
    }
    const active = events.reduce((latest, event) => event.year <= y ? event : latest, events[0]);
    const ageText = person.born != null && y >= person.born && y <= died ? ' · ' + Math.max(1, y - person.born + 1) + ' 歲' : '';
    $('#personProfileMeta').textContent = yearText(born) + '—' + yearText(died) + ageText + (active && active.site ? ' · ' + active.site : '');
    $('#personLifeNow').style.left = Math.max(0, Math.min(100, (y - born) / span * 100)) + '%';
  }
  function selectPerson(person) {
    const events = personEvents(person);
    if (!events.length) return;
    // Optional 2nd arg: focus year (number) or an idiom object { idiom, note, year }.
    const extra = arguments.length > 1 ? arguments[1] : null;
    activeIdiom = extra && typeof extra === 'object' ? extra : null;
    const focusYear = activeIdiom ? activeIdiom.year : (typeof extra === 'number' ? extra : null);
    const switching = !selectedPerson || selectedPerson.id !== person.id;
    selectedCountry = null; selectedPerson = person; currentChronicleKey = ''; openChronicle(); highlight();
    if (switching) activeEventIndex = -1; // don't carry a clicked-event highlight across people
    let target = events[0];
    if (focusYear != null) target = events.reduce((best, e) => Math.abs(e.year - focusYear) < Math.abs(best.year - focusYear) ? e : best, events[0]);
    render(yearIndexFor(target.year)); focusCoordinate(target.coord, 1.8);
  }

  function searchIncludes(value, query) { return String(value || '').toLowerCase().includes(query); }
  function buildSearchMatches(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return [];
    const results = [], matchedPeople = PERSONS.filter((person) => person.aliases.some((alias) => searchIncludes(alias, query)) || searchIncludes(person.id, query)).slice(0, 4);
    matchedPeople.forEach((person) => {
      const events = personEvents(person), first = events[0];
      results.push({ kind:'person', label:person.name, sub:(person.born != null ? person.born + '—' + person.died + ' · ' : '') + '共 ' + events.length + ' 處史事', badge:(first ? eraName(first.dynasty.title) + ' · ' : '') + '人物', person });
    });
    // Idioms / 典故: match on the idiom text (substring either way), OR on the source figure's
    // name/alias (so searching 韩信 surfaces 背水一战、胯下之辱… as well).
    const matchedPersonIds = new Set(matchedPeople.map((p) => p.id));
    IDIOM_INDEX.filter((entry) => {
      const idiom = entry.idiom.toLowerCase();
      if (idiom.includes(query) || (query.length >= 2 && query.includes(idiom))) return true;
      return matchedPersonIds.has(entry.person);
    }).slice(0, 8).forEach((entry) => {
      const p = entry.personObj;
      results.push({ kind:'idiom', label:entry.idiom, sub:(entry.note || p.name) + ' · 出自 ' + p.name, badge:'典故 · ' + p.name, person:p, idiom:{ idiom:entry.idiom, note:entry.note, year:entry.year } });
    });
    // Event storylines / relics (事件脉络 · 国宝)
    STORYLINE_INDEX.filter((story) => searchIncludes(story.zh, query) || (story.aliases || []).some((a) => searchIncludes(a, query)) || searchIncludes(story.key, query)).slice(0, 4)
      .forEach((story) => {
        const span = story.span || [(story.stops[0] || {}).year, (story.stops[story.stops.length - 1] || {}).year];
        results.push({ kind:'story', label:story.zh, sub:yearText(span[0]) + '—' + yearText(span[1]) + ' · ' + (story.stops || []).length + ' 幕 · ' + (story.camps || []).map((c) => c.zh).join(' ⇄ '), badge:(story.kind === 'relic' ? '国宝' : '事件脉络'), story });
      });
    dynasties.filter((dynasty) => searchIncludes(dynasty.title, query) || searchIncludes(eraName(dynasty.title), query) || searchIncludes(dynasty.badge, query)).slice(0, 3)
      .forEach((dynasty) => results.push({ kind:'regime', label:eraName(dynasty.title), sub:yearText(dynasty.fromYear) + '—' + yearText(Math.min(dynasty.toYear, PRESENT_YEAR)) + ' · 都城：' + dynasty.seat, badge:'政權', dynasty }));
    currentNames.filter((name) => searchIncludes(name, query)).slice(0, 3)
      .forEach((name) => results.push({ kind:'regime', label:name, sub:yearText(years[yearIndex]) + ' 年當時政權', badge:eraName(dynastyFor(years[yearIndex]).title) + ' · 政權', country:name }));
    const seenCities = new Set();
    CITY_INDEX.filter((entry) => entry.names.some((name) => searchIncludes(name, query))).forEach((entry) => {
      const key = entry.city.ancient + ':' + entry.dynasty.key;
      if (seenCities.has(key) || seenCities.size >= 4) return;
      seenCities.add(key); results.push({ kind:'city', label:entry.city.ancient, sub:(entry.city.remark || entry.city.modern || '歷史城邑'), badge:eraName(entry.dynasty.title) + ' · 古城', cityEntry:entry });
    });
    const linkedEventKeys = new Set(matchedPeople.flatMap((person) => personEvents(person).map((event) => event.year + ':' + event.headline)));
    MILESTONE_INDEX.filter(({ event }) => searchIncludes(event.headline, query) || searchIncludes(event.site, query) || linkedEventKeys.has(event.year + ':' + event.headline)).slice(0, 10)
      .forEach(({ event, dynasty }) => results.push({ kind:'event', label:event.headline, sub:yearText(event.year) + ' 年 · ' + event.site, badge:eraName(dynasty.title) + ' · 史事', event, dynasty }));
    return results.slice(0, 16);
  }
  function appendSearchText(container, value, query) {
    const textValue = String(value || ''), index = textValue.toLowerCase().indexOf(query.toLowerCase());
    if (index < 0) { container.textContent = textValue; return; }
    container.append(document.createTextNode(textValue.slice(0, index)));
    const mark = document.createElement('mark'); mark.textContent = textValue.slice(index, index + query.length); container.append(mark, document.createTextNode(textValue.slice(index + query.length)));
  }
  function closeSearchResults() {
    $('#searchResults').classList.remove('open'); $('#search').setAttribute('aria-expanded', 'false'); searchActiveIndex = -1;
  }
  function renderSearchResults(query) {
    const panel = $('#searchResults'); searchMatches = buildSearchMatches(query); searchActiveIndex = searchMatches.length ? 0 : -1; panel.innerHTML = '';
    $('#searchShell').classList.toggle('has-query', !!query.trim());
    if (!query.trim()) { closeSearchResults(); return; }
    if (!searchMatches.length) { const empty = document.createElement('div'); empty.className = 'search-empty'; empty.textContent = '沒有找到相關人物、地名、政權、史事或典故'; panel.appendChild(empty); }
    searchMatches.forEach((result, index) => {
      const button = document.createElement('button'); button.className = 'search-result ' + result.kind + (index === searchActiveIndex ? ' active' : ''); button.type = 'button'; button.setAttribute('role', 'option');
      const main = document.createElement('span'); main.className = 'search-result-main';
      const title = document.createElement('span'); title.className = 'search-result-title'; appendSearchText(title, result.label, query.trim());
      const sub = document.createElement('span'); sub.className = 'search-result-sub'; sub.textContent = result.sub;
      const badge = document.createElement('span'); badge.className = 'search-result-badge'; badge.textContent = result.badge;
      main.append(title, sub); button.append(main, badge); button.onpointerdown = (event) => event.preventDefault(); button.onclick = () => activateSearchResult(result); panel.appendChild(button);
    });
    panel.classList.add('open'); $('#search').setAttribute('aria-expanded', 'true');
  }
  function activateSearchResult(result) {
    const input = $('#search'); input.value = result.label; $('#searchShell').classList.add('has-query'); closeSearchResults();
    document.querySelectorAll('.city').forEach((city) => city.classList.remove('focus'));
    if (result.story) selectPerson(storyAsPerson(result.story));
    else if (result.person) selectPerson(result.person, result.idiom || null);
    else if (result.country) selectCountry(result.country);
    else if (result.dynasty) render(yearIndexFor(result.dynasty.focusYear || result.dynasty.fromYear));
    else if (result.cityEntry) {
      const entry = result.cityEntry, targetYear = Math.max(entry.dynasty.fromYear, entry.city.appear == null ? entry.dynasty.fromYear : entry.city.appear);
      render(yearIndexFor(targetYear)); focusCoordinate(entry.city.coord, 1.8);
      const city = [...document.querySelectorAll('.city')].find((node) => node.dataset.name === entry.city.ancient); if (city) city.classList.add('focus');
    } else if (result.event) { render(yearIndexFor(result.event.year)); focusCoordinate(result.event.coord, 1.8); }
  }

  function updateChronicle(d, y) {
    if (selectedPerson) { updatePersonChronicle(selectedPerson, y); return; }
    if (selectedCountry) { updateCountryChronicle(selectedCountry, y); return; }
    $('#personProfile').hidden = true;
    $('#chronicleBack').classList.remove('show');
    $('#chronicleBadge').textContent = '都城'; $('#chronicleLink').textContent = '圖志'; $('#chronicleSectionTitle').textContent = '重大事件';
    $('#chronicleEra').textContent = eraName(d.title);
    $('#chronicleRange').textContent = yearText(d.fromYear) + ' — ' + yearText(Math.min(d.toYear, PRESENT_YEAR));
    $('#chronicleSeat').textContent = d.seat || '歷代都城';
    $('#chronicleSummary').textContent = d.summary || '';
    const eventList = $('#eventList');
    if (currentChronicleKey !== d.key) {
      currentChronicleKey = d.key; eventList.innerHTML = '';
      (d.milestones || []).filter((m) => m.year >= START_YEAR && m.year <= PRESENT_YEAR).forEach((m) => {
        const button = document.createElement('button'); button.className = 'event-item'; button.dataset.year = m.year;
        const eventYear = document.createElement('span'); eventYear.className = 'event-year'; eventYear.textContent = yearText(m.year) + ' 年';
        const eventCopy = document.createElement('span'); eventCopy.className = 'event-copy'; eventCopy.textContent = m.headline;
        if (m.site) { const site = document.createElement('small'); site.className = 'event-site'; site.textContent = m.site; eventCopy.appendChild(site); }
        appendCitation(eventCopy, m.cite || m.source);
        button.append(eventYear, eventCopy); button.onclick = () => render(yearIndexFor(m.year)); eventList.appendChild(button);
      });
    }
    const eventItems = [...eventList.querySelectorAll('.event-item')];
    let activeItem = eventItems[0] || null;
    eventItems.forEach((item) => { if (+item.dataset.year <= y) activeItem = item; });
    eventItems.forEach((item) => item.classList.toggle('active', item === activeItem));
    if (activeItem && !$('#chronicle').classList.contains('closed')) activeItem.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }

  function renderMap(d, phase, y) {
    const snap = snapshots[phase.snap] || snapshots['s_' + d.key];
    if (!snap) return [];
    const neighbors = (snap.polities || []).filter((f) => f.role === 'neighbor');
    let polities = (snap.polities || []).filter((f) => f.role !== 'neighbor');
    const provinceOutlines = window.PROVINCE_OUTLINES || [];
    const provinceByCode = (code) => provinceOutlines.find((province) => String(province.code) === String(code));
    const outlineFeature = (code, title, tint, anchor, role = 'rival') => {
      const province = provinceByCode(code); return province && province.rings && province.rings.length
        ? { title, role, tint, anchor, shape:{ type:'MultiPolygon', coordinates:province.rings } } : null;
    };
    if (!polities.length && d.key === 'prc') {
      const mainlandCodes = provinceOutlines.filter((province) => {
        const code = String(province.code);
        if (code === '100000_JD' || code === '710000') return false;
        if (code === '810000' && y < 1997) return false;
        if (code === '820000' && y < 1999) return false;
        return true;
      });
      polities = [{ title:eraName(d.title), role:'main', tint:d.tint, anchor:[104.2,35.3], shape:{ type:'MultiPolygon', coordinates:mainlandCodes.flatMap((province) => province.rings || []) } }];
      const taiwan = outlineFeature(710000, '中華民國（臺灣）', '#4f7098', [120.9, 23.7], 'main'); if (taiwan) { taiwan.displayTitle = '中華民國'; polities.push(taiwan); }
    }
    if (y >= 1842 && y < 1997) {
      const hongKong = outlineFeature(810000, '英屬香港', '#8b6c50', [114.32,22.48], 'main');
      if (hongKong) { hongKong.displayTitle = '香港'; hongKong.compactLabel = true; polities.push(hongKong); }
    }
    if (y >= 1887 && y < 1999) {
      const macau = outlineFeature(820000, '葡屬澳門', '#766884', [113.34,21.98], 'main');
      if (macau) { macau.displayTitle = '澳門'; macau.compactLabel = true; polities.push(macau); }
    }
    polities.forEach((f) => { f._color = colorFor(f.title, f.tint); });

    if (!document.querySelector('#earth .earth-country')) {
      d3.select('#earth').selectAll('path').data(earthCountries, (f) => f.id).join('path')
        .attr('class', 'earth-country').attr('d', (f) => shapePath(f.geometry));
    }

    const landProvinces = provinceOutlines.filter((p) => String(p.code) !== '100000_JD' && p.rings && p.rings.length);
    d3.select('#land').selectAll('path').data(landProvinces, (p) => p.code || p.title).join('path')
      .attr('class', 'land-base').attr('d', (p) => shapePath({ type: 'MultiPolygon', coordinates: p.rings }));

    d3.select('#world').selectAll('path').data(neighbors, (f) => f.title).join('path')
      .attr('class', 'world-context').attr('d', (f) => shapePath(f.shape))
      .on('click', (event, f) => { event.stopPropagation(); selectCountry(f.title, y); });
    const nearbyLabels = neighbors.filter((f) => f.anchor && f.anchor[0] >= bounds.west && f.anchor[0] <= bounds.east && f.anchor[1] >= bounds.south && f.anchor[1] <= bounds.north);
    d3.select('#world').selectAll('text').data(nearbyLabels, (f) => f.title).join('text')
      .attr('class', 'world-label').attr('x', (f) => projection(f.anchor)[0]).attr('y', (f) => projection(f.anchor)[1]).text((f) => f.title);

    // Korean peninsula: a standalone layer drawn by timeline year across every era (CC-BY Cliopatria data).
    // Where the China territory overlay claims land, China wins: the Korea layer is masked out there.
    const koreaStates = (window.KOREA_TERRITORY || []).filter((f) => y >= f.from && y <= f.to);
    const chinaCut = polities.map((f) => shapePath(f.shape)).join(' ');
    d3.select('#koreaClipCut').attr('d', chinaCut || 'M0 0');

    // Base Cliopatria territory fill: one flat tint per state, always shown (no stroke, so no ghost coastline).
    // Clickable + data-power so Korean kingdoms join the same selection/highlight ("pressing country") system.
    const koreaAdmin = (window.KOREA_ADMIN || []).filter((f) => y >= f.from && y <= f.to);
    d3.select('#korea').selectAll('path').data(koreaStates, (f) => f.title).join('path')
      .attr('class', 'korea-region region').attr('d', (f) => shapePath(f.shape)).style('fill', (f) => f.tint).attr('data-power', (f) => f.title)
      .on('click', (event, f) => { event.stopPropagation(); selectCountry(f.title, y); });
    // Clip the province lines to the filled territory so OHM's looser coastline doesn't poke into the sea.
    d3.select('#koreaAdminClipShape').attr('d', koreaStates.map((f) => shapePath(f.shape)).join(' ') || 'M0 0');
    const koreaLabels = koreaStates.filter((f) => f.anchor && f.anchor[0] >= bounds.west && f.anchor[0] <= bounds.east && f.anchor[1] >= bounds.south && f.anchor[1] <= bounds.north
      && !polities.some((c) => shapeContains(c.shape, f.anchor)));
    d3.select('#korea').selectAll('text').data(koreaLabels, (f) => f.title).join('text')
      .attr('class', 'korea-label').attr('x', (f) => projection(f.anchor)[0]).attr('y', (f) => projection(f.anchor)[1]).text((f) => f.title);

    // Korean internal administrative divisions (provinces/commanderies): thin borders only, over the base fill.
    d3.select('#koreaAdmin').selectAll('path').data(koreaAdmin, (f) => f.title + f.from).join('path')
      .attr('class', 'korea-admin').attr('d', (f) => shapePath(f.shape));
    const koreaAdminLabels = koreaAdmin.filter((f) => f.anchor && f.anchor[0] >= bounds.west && f.anchor[0] <= bounds.east && f.anchor[1] >= bounds.south && f.anchor[1] <= bounds.north
      && !polities.some((c) => shapeContains(c.shape, f.anchor)));
    d3.select('#koreaAdmin').selectAll('text').data(koreaAdminLabels, (f) => f.title + f.from).join('text')
      .attr('class', 'korea-admin-label').attr('x', (f) => projection(f.anchor)[0]).attr('y', (f) => projection(f.anchor)[1]).text((f) => f.title);

    // Japanese archipelago: same model as Korea (CC-BY Cliopatria territory + CC0 OHM admin lines).
    // China still wins (shared #koreaClip mask); base fill has no stroke; admin lines clipped to the fill.
    const japanStates = (window.JAPAN_TERRITORY || []).filter((f) => y >= f.from && y <= f.to);
    const japanAdmin = (window.JAPAN_ADMIN || []).filter((f) => y >= f.from && y <= f.to);
    // During the Edo era the domain layer fills Japan; hide the plain 江戶幕府 base fill then to avoid double-color.
    const edoDomains = y >= 1603 && y <= 1868;
    const japanBase = japanStates.filter((f) => !(edoDomains && f.title === '江戶幕府'));
    d3.select('#japan').selectAll('path').data(japanBase, (f) => f.title).join('path')
      .attr('class', 'japan-region region').attr('d', (f) => shapePath(f.shape)).style('fill', (f) => f.tint).attr('data-power', (f) => f.title)
      .on('click', (event, f) => { event.stopPropagation(); selectCountry(f.title, y); });
    d3.select('#japanAdminClipShape').attr('d', japanStates.map((f) => shapePath(f.shape)).join(' ') || 'M0 0');
    const japanLabels = japanStates.filter((f) => f.anchor && f.anchor[0] >= bounds.west && f.anchor[0] <= bounds.east && f.anchor[1] >= bounds.south && f.anchor[1] <= bounds.north
      && !polities.some((c) => shapeContains(c.shape, f.anchor)));
    d3.select('#japan').selectAll('text').data(japanLabels, (f) => f.title).join('text')
      .attr('class', 'japan-label').attr('x', (f) => projection(f.anchor)[0]).attr('y', (f) => projection(f.anchor)[1]).text((f) => f.title);

    d3.select('#japanAdmin').selectAll('path').data(japanAdmin, (f) => f.title + f.from).join('path')
      .attr('class', 'japan-admin').attr('d', (f) => shapePath(f.shape));
    const japanAdminLabels = japanAdmin.filter((f) => f.anchor && f.anchor[0] >= bounds.west && f.anchor[0] <= bounds.east && f.anchor[1] >= bounds.south && f.anchor[1] <= bounds.north
      && !polities.some((c) => shapeContains(c.shape, f.anchor)));
    d3.select('#japanAdmin').selectAll('text').data(japanAdminLabels, (f) => f.title + f.from).join('text')
      .attr('class', 'japan-admin-label').attr('x', (f) => projection(f.anchor)[0]).attr('y', (f) => projection(f.anchor)[1]).text((f) => f.title);

    // Edo-period daimyo domains (藩), computed from Kyudaka village data (CC BY-SA). Shown only during the
    // Edo era (1603-1868) as the internal division of the 江戶幕府 territory; clickable like other polities.
    const edoActive = y >= 1603 && y <= 1868 && japanStates.some((f) => f.title === '江戶幕府');
    const domains = edoActive ? (window.JAPAN_DOMAINS || []) : [];
    d3.select('#japanDomains').selectAll('path').data(domains, (f) => f.title).join('path')
      .attr('class', 'japan-domain region').attr('d', (f) => shapePath(f.shape)).style('fill', (f) => f.tint).attr('data-power', (f) => f.title)
      .on('click', (event, f) => { event.stopPropagation(); selectCountry(f.title, y); });
    const domainLabels = domains.filter((f) => f.anchor && f.anchor[0] >= bounds.west && f.anchor[0] <= bounds.east && f.anchor[1] >= bounds.south && f.anchor[1] <= bounds.north
      && !polities.some((c) => shapeContains(c.shape, f.anchor)));
    d3.select('#japanDomains').selectAll('text').data(domainLabels, (f) => f.title).join('text')
      .attr('class', 'japan-domain-label').attr('x', (f) => projection(f.anchor)[0]).attr('y', (f) => projection(f.anchor)[1]).text((f) => f.title);

    // 春秋 has no surveyed borders; render the major states as faint, borderless influence zones
    // so the state point-markers (capitals + 诸侯国) read as the real actors on top.
    const faintTerritory = d.key === 'chunqiu';
    d3.select('#regions').selectAll('path').data(polities, (f) => f.title).join('path')
      .attr('class', 'region' + (faintTerritory ? ' zone' : '')).attr('d', (f) => shapePath(f.shape)).style('fill', (f) => f._color).attr('data-power', (f) => f.title)
      .on('click', (event, f) => { event.stopPropagation(); selectCountry(f.title, y); });
    regionEls = [...document.querySelectorAll('#regions .region'), ...document.querySelectorAll('#korea .region'), ...document.querySelectorAll('#japan .region'), ...document.querySelectorAll('#japanDomains .region')];

    const administrativeRegions = (snap.regions || []).length ? snap.regions : d.key === 'prc'
      ? landProvinces.filter((province) => String(province.code) !== '100000_JD').map((province) => ({ title: province.title, shape: { type: 'MultiPolygon', coordinates: province.rings } })) : [];
    d3.select('#adminRegions').selectAll('path').data(administrativeRegions, (f) => f.title).join('path')
      .attr('class', 'admin-region').attr('d', (f) => shapePath(f.shape));
    const prefs = snap.prefectures || [];
    d3.select('#prefectures').selectAll('path').data(prefs, (f) => f.title).join('path')
      .attr('class', 'prefecture').attr('d', (f) => shapePath(f.shape));
    const prefLabels = prefs.filter((f) => f.anchor).slice(0, 340);
    d3.select('#prefectures').selectAll('text').data(prefLabels, (f) => f.title).join('text')
      .attr('class', 'prefecture-label').attr('x', (f) => projection(f.anchor)[0]).attr('y', (f) => projection(f.anchor)[1]).text((f) => f.title);

    const shown = polities.filter((f) => f.role === 'main' || shapeArea(f.shape) > 260);
    d3.select('#labels').selectAll('text').data(shown, (f) => f.title).join('text').attr('class', (f) => 'maplabel' + (f.compactLabel ? ' compact' : ''))
      .attr('x', (f) => projection(f.anchor || d3.geoCentroid(shapeFeature(f)))[0])
      .attr('y', (f) => projection(f.anchor || d3.geoCentroid(shapeFeature(f)))[1]).text((f) => f.displayTitle || f.title);

    // 春秋 carries a dense 100+-state point layer (QuinnyXu/chunqiu, MIT); show more of it.
    const settlementCap = d.key === 'chunqiu' ? 120 : 32;
    // Rank by salience: capital/诸侯国 highest (polities), towns next.
    const kindRank = { capital: 6, state: 5, town: 1 };
    const rank = (f) => f._capital ? 6 : (f.kind ? kindRank[f.kind] : (f._fortress ? 3 : f.tier === 1 ? 2 : 0)) || 0;
    const settlements = (d.settlements || []).filter((f) => isPresent(f, y))
      // 春秋: the colored territories already carry each state's NAME label, so the state/town
      // dots are redundant/cluttering. Show only capital seats (都城), and drop even those whose
      // name just repeats the territory label (曹/息/蔡/吴…). Other eras: drop only 会盟/战场 points.
      .filter((f) => {
        if (d.key !== 'chunqiu') return !(f.kind === 'meet' || f.kind === 'battle');
        if (f.kind !== 'capital') return false;
        const st = ((f.remark || '').match(/^([^国]+)国/) || [])[1];
        return f.ancient !== st; // hide capital dot when it duplicates the state-name label
      })
      .map((f) => Object.assign({}, f, { _capital:isCapitalAt(f, y), _fortress:isMilitarySite(f) }))
      .sort((a, b) => rank(b) - rank(a)).slice(0, settlementCap)
      .map((f, i) => Object.assign(f, { _secondary: d.key === 'chunqiu' ? false : i >= 12 }));
    const city = d3.select('#cities').selectAll('g').data(settlements, (f) => f.ancient).join('g')
      .attr('class', (f) => 'city' + (f._capital ? ' capital' : '') + (f._fortress && !f._capital ? ' fortress' : '') + (f.kind ? ' k-' + f.kind : '') + (f._secondary ? ' secondary' : '')).attr('data-name', (f) => f.ancient)
      .attr('transform', (f) => 'translate(' + projection(f.coord).join(' ') + ')');
    city.selectAll('*').remove();
    city.append('circle').attr('class','city-dot').attr('r', 2.1);
    city.append('path').attr('class','city-capital').attr('d','M0-4.1L4.1 0 0 4.1-4.1 0Z M0-1.6A1.6 1.6 0 1 0 0 1.6 1.6 1.6 0 1 0 0-1.6Z').attr('fill-rule','evenodd');
    city.append('path').attr('class','city-fortress').attr('d','M-4 3.5V-2H-2.5V-4H-1V-2H1V-4H2.5V-2H4V3.5Z M-1 3.5V1A1 1 0 0 1 1 1V3.5Z').attr('fill-rule','evenodd');
    city.append('circle').attr('class','city-state').attr('r', 3);
    city.append('text').attr('x', 5.2).attr('y', 2.5).text((f) => f.ancient);
    updateLabelScale();

    const rivers = (hydro.rivers || []).filter((f) => isPresent(f, y)).map((f) => ({
      name: f.name, rank: f.rank, geometry: { type: 'MultiLineString', coordinates: f.lines }
    }));
    const lakes = (hydro.lakes || []).filter((f) => isPresent(f, y));
    d3.select('#lakes').selectAll('path').data(lakes, (f) => f.name).join('path')
      .attr('class', (f) => 'lake rank-' + (f.rank || 3)).attr('d', (f) => shapePath({ type: 'Polygon', coordinates: f.rings }));
    d3.select('#rivers').selectAll('path').data(rivers, (f) => f.name).join('path')
      .attr('class', (f) => 'river' + ((f.rank || 5) > 2 ? ' minor' : '')).attr('d', (f) => f.geometry.coordinates.map(riverLine).join(''));
    const hydroLabels = (hydro.labels || []).filter((f) => f.coord && isPresent(f, y)).slice(0, 55);
    d3.select('#hydroLabels').selectAll('text').data(hydroLabels, (f, i) => (f.zh || f.en) + i).join('text')
      .attr('class', (f) => 'hydro-label' + (f.kind === 'river' ? ' minor' : ''))
      .attr('x', (f) => projection(f.coord)[0]).attr('y', (f) => projection(f.coord)[1])
      .attr('transform', (f) => { const p = projection(f.coord); return 'rotate(' + (f.rot || 0) + ' ' + p[0] + ' ' + p[1] + ')'; })
      .text((f) => f.zh || f.en);

    const previousYear = years[Math.max(0, yearIndex - 1)], previousDynasty = dynastyFor(previousYear), previousPhase = phaseFor(previousDynasty, previousYear);
    const previous = snapshots[previousPhase.snap], ghost = previous ? (previous.polities || []).filter((f) => f.role !== 'neighbor') : [];
    d3.select('#ghost').attr('d', ghost.map((f) => shapePath(f.shape)).join('')).style('opacity', yearIndex ? '.42' : '.12');
    document.querySelector('.terrain').innerHTML = '';
    currentNames = [...new Set(polities.map((f) => f.title))];
    return polities;
  }

  function render(i) {
    yearIndex = Math.max(0, Math.min(years.length - 1, i)); time.value = yearIndex;
    const y = years[yearIndex], d = dynastyFor(y), phase = phaseFor(d, y), exact = (d.milestones || []).find((m) => m.year === y);
    const polities = renderMap(d, phase, y);
    updateChronicle(d, y);
    const phases = d.phases && d.phases.length ? d.phases : [phase], phaseIndex = Math.max(0, phases.indexOf(phase));
    const phaseStart = phaseIndex ? phases[phaseIndex - 1].until : d.fromYear;
    let phaseEnd = Math.min(d.toYear, phase.until - 1); if (phaseEnd === 0) phaseEnd = -1;
    const rangeText = yearText(phaseStart) + '—' + yearText(phaseEnd);
    $('#phaseHeading').textContent = eraName(d.title) + ' · 階段 ' + (phaseIndex + 1) + '/' + phases.length + '（' + rangeText + '）';
    const phaseDots = $('#phaseDots'); phaseDots.innerHTML = '';
    phases.forEach((_, dotIndex) => { const dot = document.createElement('i'); if (dotIndex === phaseIndex) dot.className = 'active'; phaseDots.appendChild(dot); });
    const overview = phase.overview || snapshots[phase.snap].caption || d.summary;
    $('#eventText').textContent = overview.includes('·') ? overview.split('·').slice(1).join('·').trim() : overview;
    $('#eventTitle').textContent = exact && exact.site ? exact.site : (d.seat || eraName(d.title));
    $('#eventPlace').textContent = exact ? exact.headline : '此年沿用本階段疆域';
    $('#yearLabel').textContent = yearText(y);
    $('#phaseLabel').textContent = d.title;
    const timelineProgress = yearIndex / (years.length - 1) * 100;
    const yearBubble = $('#yearBubble');
    yearBubble.textContent = (y < 0 ? '公元前' + -y : '公元' + y) + '年 · ' + eraName(d.title);
    yearBubble.style.transform = timelineProgress < 7 ? 'translateX(0)' : timelineProgress > 93 ? 'translateX(-100%)' : 'translateX(-50%)';
    document.querySelector('.timeline').style.setProperty('--progress', timelineProgress + '%');

    legend.querySelectorAll('button').forEach((b) => b.remove());
    currentNames.forEach((name) => {
      const matches = polities.filter((f) => f.title === name), b = document.createElement('button');
      b.dataset.power = name; b.innerHTML = '<span class="swatch" style="background:' + matches[0]._color + '"></span>' + name + '<em>' + matches.length + ' 地</em>';
      b.onmouseenter = () => highlight(name); b.onmouseleave = () => highlight(selectedCountry && currentNames.includes(selectedCountry) ? selectedCountry : null); b.onclick = () => selectCountry(name); legend.appendChild(b);
    });
    const neighborKey = document.createElement('button'); neighborKey.className = 'neighbor-key'; neighborKey.innerHTML = '<span class="swatch"></span>同期周邊政權'; legend.appendChild(neighborKey);
    const selOnMap = selectedCountry && (currentNames.includes(selectedCountry) || regionEls.some((el) => el.dataset.power === selectedCountry));
    highlight(selOnMap ? selectedCountry : null);
    renderPersonRoute(selectedPerson, y);
  }

  function highlight(name, lock) {
    regionEls.forEach((el) => { el.classList.toggle('dim', !!name && el.dataset.power !== name); el.classList.toggle('hot', !!name && el.dataset.power === name); });
    if (lock && name) setTimeout(() => highlight(), 1600);
  }
  function renderPersonRoute(person, y) {
    const layer = d3.select('#personRoute');
    if (!person) { layer.selectAll('*').remove(); return; }
    const events = personEvents(person).filter((event) => event.coord);
    let activeIndex = 0; events.forEach((event, index) => { if (event.year <= y) activeIndex = index; });
    // If the user clicked a specific event (same year as the timeline), make the route's active
    // stop that exact one — so same-year events select the right stop and the right prev→current leg.
    if (activeEventIndex >= 0 && events[activeEventIndex] && events[activeEventIndex].year === y) activeIndex = activeEventIndex;
    // Show only the current leg: previous stop -> current stop, joined by one solid arrow.
    // Keep each stop's real journey position so labels show the true step number.
    const prevIndex = activeIndex > 0 ? activeIndex - 1 : -1;
    const legStops = (prevIndex >= 0 ? [{ event: events[prevIndex], index: prevIndex }] : [])
      .concat([{ event: events[activeIndex], index: activeIndex }]);
    const legData = prevIndex >= 0 ? [[events[prevIndex], events[activeIndex]]] : [];
    layer.selectAll('path.person-leg').data(legData).join('path').attr('class', 'person-leg')
      .attr('d', (pair) => 'M' + projection(pair[0].coord).join(' ') + ' L' + projection(pair[1].coord).join(' '));
    const stops = layer.selectAll('g.person-stop').data(legStops, (stop) => stop.index).join('g')
      .attr('class', (stop) => 'person-stop' + (stop.index === activeIndex ? ' active' : ' leg'))
      .attr('transform', (stop) => 'translate(' + projection(stop.event.coord).join(' ') + ')')
      .on('click', (pointerEvent, stop) => { pointerEvent.stopPropagation(); render(yearIndexFor(stop.event.year)); focusCoordinate(stop.event.coord, 2); });
    stops.selectAll('*').remove(); stops.append('circle').attr('r', 6.5);
    stops.append('text').text((stop) => stop.index + 1);
    updatePersonMarkerScale();
  }
  function step(delta) { render((yearIndex + delta + years.length) % years.length); }
  function play() {
    if (timer) { clearInterval(timer); timer = null; $('#play').textContent = '▶'; }
    else { timer = setInterval(() => step(1), 120); $('#play').textContent = 'Ⅱ'; }
  }
  time.oninput = (e) => render(+e.target.value);
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1); $('#play').onclick = play;
  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#search').focus(); }
    else if (e.target === $('#search')) return;
    else if (e.key === 'ArrowLeft') step(e.shiftKey ? -10 : -1);
    else if (e.key === 'ArrowRight') step(e.shiftKey ? 10 : 1);
    else if (e.key === ' ' && e.target.tagName !== 'INPUT') { e.preventDefault(); play(); }
  });

  $('#layerBtn').onclick = () => $('#layers').classList.toggle('open');
  document.querySelectorAll('[data-layer]').forEach((x) => { x.onchange = () => document.getElementById(x.dataset.layer).classList.toggle('hide', !x.checked); });
  $('#about').onclick = () => $('#eventCard').classList.toggle('closed');
  $('#chronicleToggle').onclick = () => {
    const panel = $('#chronicle'), closed = panel.classList.toggle('closed'), toggle = $('#chronicleToggle');
    $('#layers').classList.toggle('panel-closed', closed);
    toggle.textContent = closed ? '‹' : '›'; toggle.setAttribute('aria-expanded', String(!closed)); toggle.setAttribute('aria-label', closed ? '展開大事記' : '收起大事記');
  };
  $('#chronicleBack').onclick = () => {
    selectedCountry = null; selectedPerson = null; activeIdiom = null; currentChronicleKey = ''; d3.select('#personRoute').selectAll('*').remove();
    updateChronicle(dynastyFor(years[yearIndex]), years[yearIndex]); highlight();
  };
  $('#search').oninput = (e) => renderSearchResults(e.target.value);
  $('#search').onfocus = (e) => { if (e.target.value.trim()) renderSearchResults(e.target.value); };
  $('#search').onkeydown = (e) => {
    if (!searchMatches.length && !['Escape'].includes(e.key)) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); const direction = e.key === 'ArrowDown' ? 1 : -1;
      searchActiveIndex = (searchActiveIndex + direction + searchMatches.length) % searchMatches.length;
      document.querySelectorAll('.search-result').forEach((item, index) => item.classList.toggle('active', index === searchActiveIndex));
      document.querySelectorAll('.search-result')[searchActiveIndex]?.scrollIntoView({ block:'nearest' });
    } else if (e.key === 'Enter' && searchActiveIndex >= 0) { e.preventDefault(); activateSearchResult(searchMatches[searchActiveIndex]); }
    else if (e.key === 'Escape') { e.preventDefault(); closeSearchResults(); e.target.blur(); }
  };
  $('#searchClear').onclick = (e) => { e.preventDefault(); e.stopPropagation(); $('#search').value = ''; $('#searchShell').classList.remove('has-query'); closeSearchResults(); $('#search').focus(); };
  document.addEventListener('pointerdown', (e) => { if (!$('#searchShell').contains(e.target)) closeSearchResults(); });

  function applyTransform() {
    scale = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, scale)); world.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
    world.classList.toggle('detail', scale >= 1.55);
    updateLabelScale();
  }
  function focusCoordinate(coord, targetScale = 1.8) {
    if (!coord) return;
    cancelResetAnimation();
    const point = projection(coord); scale = Math.max(scale, targetScale); tx = 520 - point[0] * scale; ty = 350 - point[1] * scale;
    // Glide to the target instead of snapping, reusing the eased transform transition.
    world.classList.add('animating');
    requestAnimationFrame(() => applyTransform());
    resetTimer = setTimeout(() => { world.classList.remove('animating'); resetTimer = null; }, 620);
  }
  function updateLabelScale() {
    const factor = 1 / Math.pow(scale, .7);
    document.querySelectorAll('.city').forEach((city) => {
      const capital = city.classList.contains('capital'), fortress = city.classList.contains('fortress'), circle = city.querySelector('.city-dot'), label = city.querySelector('text');
      if (circle) circle.setAttribute('r', ((capital ? 3 : 2.1) * factor).toFixed(2));
      city.querySelectorAll('.city-capital,.city-fortress,.city-state').forEach((icon) => icon.setAttribute('transform','scale(' + factor.toFixed(3) + ')'));
      if (label) { label.style.fontSize = ((capital ? 8.5 : fortress ? 7.8 : 7.4) * factor).toFixed(2) + 'px'; label.style.strokeWidth = (1.65 * factor).toFixed(2) + 'px'; label.setAttribute('x', ((capital || fortress ? 5.8 : 5.2) * factor).toFixed(2)); label.setAttribute('y', (2.5 * factor).toFixed(2)); }
    });
    const polityFactor = 1 / Math.pow(scale, .48), contextFactor = 1 / Math.pow(scale, .78);
    document.querySelectorAll('.maplabel').forEach((label) => {
      const compact = label.classList.contains('compact'), baseSize = compact ? 7.5 : 15.5, baseStroke = compact ? 1.3 : 1.8;
      label.style.fontSize = (baseSize * polityFactor).toFixed(2) + 'px'; label.style.strokeWidth = (baseStroke * polityFactor).toFixed(2) + 'px';
    });
    document.querySelectorAll('.korea-label, .japan-label').forEach((label) => {
      label.style.fontSize = (9 * polityFactor).toFixed(2) + 'px'; label.style.strokeWidth = (1.5 * polityFactor).toFixed(2) + 'px';
    });
    document.querySelectorAll('.world-label').forEach((label) => { label.style.fontSize = (8 * contextFactor).toFixed(2) + 'px'; label.style.strokeWidth = (1.5 * contextFactor).toFixed(2) + 'px'; });
    document.querySelectorAll('.hydro-label').forEach((label) => { label.style.fontSize = (6.7 * contextFactor).toFixed(2) + 'px'; label.style.strokeWidth = (1.25 * contextFactor).toFixed(2) + 'px'; });
    updatePersonMarkerScale();

    const prefectureLabels = [...document.querySelectorAll('.prefecture-label'), ...document.querySelectorAll('.korea-admin-label'), ...document.querySelectorAll('.japan-admin-label'), ...document.querySelectorAll('.japan-domain-label')];
    if (scale < 2.15) { prefectureLabels.forEach((label) => { label.style.display = 'none'; }); return; }
    const prefFactor = 1 / Math.pow(scale, .9), visualFont = 6.4 * prefFactor * scale;
    const accepted = [], maxLabels = Math.min(105, Math.floor(35 + (scale - 2.15) * 28));
    prefectureLabels.forEach((label) => {
      label.style.fontSize = (6.4 * prefFactor).toFixed(2) + 'px'; label.style.strokeWidth = (1.4 * prefFactor).toFixed(2) + 'px';
      const x = +label.getAttribute('x') * scale + tx, y = +label.getAttribute('y') * scale + ty;
      const width = Math.max(18, label.textContent.length * visualFont * .95 + 8), height = visualFont + 6;
      const box = { left: x - width / 2, right: x + width / 2, top: y - height / 2, bottom: y + height / 2 };
      const inView = box.right > 0 && box.left < 1200 && box.bottom > 0 && box.top < 760;
      const collides = accepted.some((other) => !(box.right + 3 < other.left || box.left - 3 > other.right || box.bottom + 2 < other.top || box.top - 2 > other.bottom));
      const show = inView && !collides && accepted.length < maxLabels;
      label.style.display = show ? 'block' : 'none'; if (show) accepted.push(box);
    });
  }
  function updatePersonMarkerScale() {
    const markerFactor = 1 / Math.pow(scale, .82);
    document.querySelectorAll('.person-stop').forEach((stop) => {
      const circle = stop.querySelector('circle'), label = stop.querySelector('text');
      if (circle) circle.setAttribute('r', (6.5 * markerFactor).toFixed(2));
      if (label) label.style.fontSize = (6 * markerFactor).toFixed(2) + 'px';
    });
  }
  function cancelResetAnimation() { if (resetTimer) clearTimeout(resetTimer); resetTimer = null; world.classList.remove('resetting'); world.classList.remove('animating'); }
  function reset() {
    cancelResetAnimation(); world.classList.add('resetting');
    requestAnimationFrame(() => { scale = 1; tx = 0; ty = 0; applyTransform(); });
    resetTimer = setTimeout(() => { world.classList.remove('resetting'); resetTimer = null; }, 620);
    document.querySelectorAll('.city').forEach((c) => c.classList.remove('focus'));
  }
  function zoom(f, cx = 600, cy = 380) { cancelResetAnimation(); const old = scale; scale *= f; scale = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, scale)); tx = cx - (cx - tx) * scale / old; ty = cy - (cy - ty) * scale / old; applyTransform(); }
  $('#zoomIn').onclick = () => zoom(1.25); $('#zoomOut').onclick = () => zoom(.8); $('#reset').onclick = reset;
  stage.addEventListener('wheel', (e) => { e.preventDefault(); const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 1200, y = (e.clientY - r.top) / r.height * 760; zoom(e.deltaY < 0 ? 1.12 : .89, x, y); }, { passive: false });
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.topbar,.card,.legend,.timeline,.zoom,.layers')) return;
    cancelResetAnimation();
    // Do not capture immediately: immediate capture retargets an ordinary click
    // from the country path to the map stage. Capture only after a real drag.
    drag = { x: e.clientX, y: e.clientY, tx, ty, pointerId: e.pointerId, captured: false };
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.captured && Math.hypot(dx, dy) < 4) return;
    if (!drag.captured) { stage.setPointerCapture(e.pointerId); drag.captured = true; }
    const r = stage.getBoundingClientRect(); tx = drag.tx + dx * 1200 / r.width; ty = drag.ty + dy * 760 / r.height; applyTransform();
  });
  stage.addEventListener('pointerup', () => { drag = null; }); stage.addEventListener('pointercancel', () => { drag = null; });

  // Floating tooltip for idiom chips (a single body-level node, so it is never clipped by
  // the scrolling chronicle panel). Shows the idiom's note on hover.
  const idiomTip = document.createElement('div'); idiomTip.className = 'idiom-tip'; idiomTip.hidden = true; document.body.appendChild(idiomTip);
  function positionTip(x, y) {
    const pad = 12, w = idiomTip.offsetWidth, h = idiomTip.offsetHeight;
    let left = x + 14, top = y + 14;
    if (left + w > innerWidth - pad) left = x - w - 14;
    if (top + h > innerHeight - pad) top = y - h - 14;
    idiomTip.style.left = Math.max(pad, left) + 'px'; idiomTip.style.top = Math.max(pad, top) + 'px';
  }
  document.addEventListener('mouseover', (e) => {
    const chip = e.target.closest && e.target.closest('.event-idiom-chip');
    if (!chip || !chip.dataset.note) return;
    idiomTip.innerHTML = '';
    const h = document.createElement('b'); h.textContent = chip.dataset.idiom || ''; idiomTip.appendChild(h);
    idiomTip.appendChild(document.createTextNode(chip.dataset.note));
    idiomTip.hidden = false; positionTip(e.clientX, e.clientY);
  });
  document.addEventListener('mousemove', (e) => { if (!idiomTip.hidden) positionTip(e.clientX, e.clientY); });
  document.addEventListener('mouseout', (e) => {
    const chip = e.target.closest && e.target.closest('.event-idiom-chip');
    if (chip) idiomTip.hidden = true;
  });

  render(0);
})();
