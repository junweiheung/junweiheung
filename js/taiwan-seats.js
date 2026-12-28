/* 臺灣選區誌 (Taiwan, seat by seat). One map element serves both the national view and the three full stories.
   Share links: #/<level>/<year>[/<seat>[/<event>]]   e.g. #/ly/2024/taichung-city-2/recall-2021 */
(function () {
  'use strict';
  var R = window.TS_RESULTS, RC = (window.TS_RESULTS.recall = window.TS_RECALL), G = window.TS_GEO, STORIES = window.TS_STORIES, SRC = window.TS_SOURCES, REASONS = window.TS_REASONS, PLANS = window.TS_PLATFORMS;
  var $ = function (id) { return document.getElementById(id); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var small = matchMedia('(max-width:900px)');
  var COL = { KMT: '#2b59b0', DPP: '#4da673', IND: '#8d8980', OTH: '#c7701c' }, TIE = '#d9cfb8';
  var NONE = '#e8e5dd';

  // The official files write a few rare characters as codes, such as @2F97F@
  Object.keys(R).forEach(function (l) {
    if (l !== 'seats') Object.keys(R[l]).forEach(function (y) { Object.values(R[l][y].areas || {}).forEach(function (a) { (a.c || []).forEach(function (c) { c[0] = c[0].replace(/@([0-9A-F]+)@/g, function (m, x) { return String.fromCodePoint(parseInt(x, 16)).normalize('NFC'); }); }); }); });
  });

  // ---------- Words ----------
  var TITLE = '臺灣選區誌';
  var SIDES = { W: '勝因', L: '敗因', X: '其他候選人' };
  var LEVELS = { ly: '立法委員', recall: '罷免', head: '縣市長', pres: '總統', council: '縣市議會', town: '鄉鎮市長' };
  var PARTY = { KMT: '國民黨', DPP: '民進黨', TPP: '民眾黨', PFP: '親民黨', NP: '新黨', TSU: '台聯', NPP: '時代力量', TSP: '台灣基進', NPSU: '無黨團結聯盟', IND: '無黨籍' };
  var T = {
    hatch: '選區已重劃，無法對照', nov: '無此項選舉', prov: '法院正在重新計票，結果可能變動。中選會已於2026年12月4日依原計票結果公告當選人。', cec: '中央選舉委員會',
    fact: '已查證', calc: '計算', note: '說明', plat: '競選政見', record: '政績與規劃', r09: '政績（2009年報導）', party: '所屬政黨的全國主張',
    why: '勝負原因', plan: '當選人的主張', planPres: '領先者的主張', nums: '票數變化',
    planNote: '以下是當選人向選民提出的主張或任內政績，不是當選原因的證據。',
    none: '本站尚未查得可靠資料說明勝負原因。', noneRead: '已查閱相關報導，沒有來源說明勝負原因。', alone: '只有一名候選人，沒有競爭對手。',
    numsNote: '以下只說明選票如何移動，不說明選民為何這樣投票。', nation: '這些說法解釋全國勝負，每個縣市都顯示同樣內容，不代表本縣市的選民也是如此。', local: '針對本縣市的說法', nationHead: '針對全國結果的說法',
    noLocal: '沒有找到來源專門說明本縣市為何這樣投票。',
    noImpact: '沒有找到來源評估此事對雙方支持度的影響。', impactNote: '以下是來源對此事影響的評估。民調只顯示當時的支持度，不能單獨證明變化是此事造成的。'
  };
  var GRADES = { data: '有數據支持', view: '分析者或媒體的看法', self: '候選人或政黨自己的說法' };
  var KINDS = { election: '選舉', by: '補選', recall: '罷免投票', boundary: '選區變更', court: '司法案件', recount: '驗票與訴訟', office: '職務異動', party: '政黨動態', event: '事件', china: '中國因素', policy: '市政', poll: '民調', debate: '辯論' };
  var DIRS = { up: ['▲', '有利'], down: ['▼', '不利'], mixed: ['◆', '有利有弊'], unclear: ['?', '影響不明'] };
  function pname(p) { return PARTY[p] || p.replace('OTH:', ''); }
  function num(n) { return Number(n).toLocaleString('en-GB'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function day(d) { var a = d.split('-'); return a.length < 2 ? d + '年' : a.length < 3 ? a[0] + '年' + +a[1] + '月' : a[0] + '年' + +a[1] + '月' + +a[2] + '日'; }
  function cecLink(s) {
    var a = s.split('/');
    return 'https://db.cec.gov.tw/ElecTable/Election/ElecTickets?dataType=tickets&typeId=' + a[0] + '&subjectId=' + a[1] + '&legisId=' + a[2] + '&themeId=' + a[3] + '&dataLevel=' + a[4] + '&prvCode=00&cityCode=000&areaCode=00&deptCode=000&liCode=0000';
  }
  function link(url, text) { return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text) + '</a>'; }

  // ---------- Shapes ----------
  var norm = function (s) { return s.replace(/台/g, '臺'); };
  var base = function (s) { s = norm(s); return s.length > 2 ? s.slice(0, -1) : s; };
  var slug = function (s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  var dist = G.districts, twn = G.towns;
  // One village (Ziqiang, Zhongli) has no seat in the boundary file; the Commission's 2020 village results put it in Taoyuan 6.
  dist.objects.districts.geometries.forEach(function (g) { if (!g.properties.DISTRICTCODE) g.properties.DISTRICTCODE = '68000-6'; });
  var TOWNS = topojson.feature(twn, twn.objects.towns).features.map(function (f) {
    var p = f.properties, c = norm(p.COUNTYNAME);
    f.r = { id: slug(p.COUNTYENG + ' ' + p.TOWNENG), key: c + base(p.TOWNNAME), county: c, town: p.TOWNNAME, name: c + p.TOWNNAME };
    return f;
  });
  var OLD = { '臺中市': '中 西 東區 南區 北區 西區 中區 西屯 南屯 北屯', '臺南市': '東區 南區 北區 安南 安平 中西', '高雄市': '鹽埕 鼓山 左營 楠梓 三民 新興 前金 苓雅 前鎮 旗津 小港' };
  Object.keys(OLD).forEach(function (k) { OLD[k] = new Set(OLD[k].split(' ')); });
  function merged(geoms) { return { type: 'Feature', properties: {}, geometry: topojson.merge(twn, geoms) }; }
  var COUNTIES = topojson.feature(twn, twn.objects.counties).features.map(function (f) {
    var p = f.properties, c = norm(p.COUNTYNAME);
    f.r = { id: slug(p.COUNTYENG), key: c, county: c, name: c };
    return f;
  });
  var OLDCOUNTIES = [];
  COUNTIES.forEach(function (f) {
    var set = OLD[f.r.key];
    if (!set) { OLDCOUNTIES.push(f); return; }
    var gs = twn.objects.towns.geometries.filter(function (g) { return norm(g.properties.COUNTYNAME) === f.r.key; });
    var inner = function (g) { return set.has(base(g.properties.TOWNNAME)); };
    var a = merged(gs.filter(inner)), b = merged(gs.filter(function (g) { return !inner(g); }));
    a.r = { id: f.r.id + '-pre2010', key: f.r.key + '#', county: f.r.key, name: f.r.key + '（2010年以前）' };
    b.r = { id: f.r.id.replace('-city', '-county'), key: f.r.key.replace('市', '縣'), county: f.r.key, name: f.r.key.replace('市', '縣') };
    OLDCOUNTIES.push(a, b);
  });
  var byCode = d3.group(dist.objects.districts.geometries, function (g) { return g.properties.DISTRICTCODE; });
  var LYS = Array.from(byCode, function (e) {
    var p = e[1][0].properties, n = e[0].split('-')[1], c = norm(p.COUNTYNAME);
    var f = { type: 'Feature', properties: {}, geometry: topojson.merge(dist, e[1]) };
    f.r = { id: slug(p.COUNTYENG + ' ' + n), key: e[0], county: c, name: c + '第' + n + '選舉區' };
    return f;
  });
  // The legislature opens on counties, coloured by who won most of their seats; a county opens on its districts
  // Township heads work the same way: counties coloured by the party holding most township heads, then the townships
  var AGG = { ly: true, town: true };
  var CTY = COUNTIES.map(function (f) { return { type: 'Feature', properties: {}, geometry: f.geometry, r: { id: f.r.id, key: f.r.key, county: f.r.key, name: f.r.key, agg: true } }; });
  function aggCounty(id) { return CTY.find(function (f) { return f.r.id === id; }); }
  function inCounty(level, key) { // the seats a county opens on; for township heads only places that elect one
    return (level === 'ly' ? LYS : TOWNS).filter(function (f) { return f.r.county === key && (level === 'ly' || years('town').some(function (y) { return townIndex[y][f.r.key]; })); });
  }

  // ---------- Projection: Taiwan and Penghu together, Kinmen and Lienchiang in boxes ----------
  var ISLES = { '金門縣': [0, 150, 120, 110], '連江縣': [0, 0, 120, 110] };
  var byCounty = {}; COUNTIES.forEach(function (f) { byCounty[f.r.key] = f; });
  var main = d3.geoPath(d3.geoMercator().fitExtent([[0, 0], [900, 1000]], { type: 'FeatureCollection', features: COUNTIES.filter(function (f) { return !ISLES[f.r.key]; }) }));
  var pathBy = {};
  Object.keys(ISLES).forEach(function (k) {
    var b = ISLES[k];
    var near = { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: byCounty[k].geometry.coordinates.filter(function (q) { var c = d3.geoCentroid({ type: 'Polygon', coordinates: q }); return k === '金門縣' ? c[0] < 118.6 : c[0] < 120.15; }) } };
    pathBy[k] = d3.geoPath(d3.geoMercator().fitExtent([[b[0] + 10, b[1] + 10], [b[0] + b[2] - 10, b[1] + b[3] - 28]], near).clipExtent([[b[0], b[1]], [b[0] + b[2], b[1] + b[3]]]));
  });
  function P(f) { return (pathBy[f.r.county] || main); }
  function draw(f) { return f.dd || (f.dd = P(f)(f)); }
  function box(f) { return f.bb || (f.bb = P(f).bounds(f)); }
  var mainBox = main.bounds({ type: 'FeatureCollection', features: COUNTIES.filter(function (f) { return !ISLES[f.r.key]; }) });
  var WORLD = [[Math.min(0, mainBox[0][0]), 0], mainBox[1]];

  // ---------- Results ----------
  function years(level) { return Object.keys(R[level]).sort(); }
  function shapes(level, y) { return level === 'ly' || level === 'recall' ? LYS : level === 'town' ? TOWNS : R[level][y].old ? OLDCOUNTIES : COUNTIES; }
  var townIndex = {};
  var townSeats = {}; // township heads won, by party, by county
  Object.keys(R.town).forEach(function (y) {
    var o = townIndex[y] = {}, t = townSeats[y] = {};
    Object.keys(R.town[y].areas).forEach(function (k) {
      var a = R.town[y].areas[k], w = a.c.find(function (c) { return c[4]; }) || a.c[0], c = t[k.slice(0, 3)] = t[k.slice(0, 3)] || {};
      o[k.slice(0, 3) + base(k.slice(3))] = a;
      if (w) c[w[1]] = (c[w[1]] || 0) + 1;
    });
  });
  function result(level, y, r) {
    if (!R[level][y]) return null;
    if (r.agg) { var t = level === 'ly' ? R.ly[y].seats : townSeats[y]; return t ? t[r.key] || null : null; }
    var a = level === 'town' ? townIndex[y][r.key] : R[level][y].areas[r.key];
    return a || null;
  }
  function lead(level, a) { // {p: party, close: bool} for colouring
    if (!a || level === 'recall') return null;
    if (level === 'council' || !a.c) {
      var e = Object.entries(a).sort(function (x, y) { return y[1] - x[1]; }), sum = d3.sum(e, function (x) { return x[1]; });
      return { p: e[0][0], close: e[0][1] * 2 <= sum, tie: !!e[1] && e[1][1] === e[0][1], seats: e, sum: sum };
    }
    var c = a.c[0], d = a.c[1];
    return { p: c[1], close: !!d && c[3] - d[3] < 5 };
  }
  function redrawn(level, a) { return level === 'ly' && a && a.match < 0.9; }
  function colour(p, close) { var c = COL[p] || (p === 'NPSU' ? COL.IND : COL.OTH); return close ? d3.interpolateRgb('#fff', c)(p === 'IND' || p === 'NPSU' ? 0.65 : 0.5) : c; }
  function sourceOf(level, y, a, r) {
    if (level === 'head') return a.src;
    if (level === 'council') return R.council[y].src[/^(臺北|新北|桃園|臺中|臺南|高雄)市/.test(r.key) ? 'T1' : 'T2'];
    if (level === 'town') return R.town[y].src[/^(臺北|新北|桃園|臺中|臺南|高雄)市/.test(r.key) ? 'D1' : 'D2'];
    return R[level][y].src;
  }

  // ---------- The 2025 recall votes ----------
  Object.values(RC['2025'].areas).forEach(function (a) { if (a.mayor) a.mayor.isMayor = true; });
  function passed(x) { return x.ag > x.dis && x.ag * 4 >= x.e; } // more for than against, and for reaches a quarter of electors
  function share(v, x) { return (100 * v / (x.ag + x.dis)).toFixed(1); }
  var BANDS = [[65, 1, '65%以上'], [60, 0.75, '60%–65%'], [55, 0.52, '55%–60%'], [50, 0.32, '50%–55%']];
  function recallFill(a) {
    if (passed(a)) return COL.OTH;
    var d = 100 * a.dis / (a.ag + a.dis), b = BANDS.find(function (x) { return d >= x[0]; }) || BANDS[3];
    return d3.interpolateRgb('#fff', COL[a.p] || COL.IND)(b[1]);
  }
  function recallKey() {
    var as = RC['2025'].areas, ks = Object.keys(as), xs = ks.map(function (k) { return as[k]; }), fs = LYS.filter(function (f) { return as[f.r.key]; });
    var over = xs.filter(function (x) { return !passed(x) && x.ag * 4 >= x.e; });
    var li = function (c, s) { return '<li><span class="sw" style="background:' + c + '"></span>' + s + '</li>'; };
    var h = '<h2>2025年罷免投票</h2><p class="long">2025年7月26日與8月23日，' + xs.length + '名國民黨區域立委面臨罷免投票，' + (xs.some(passed) ? '' : '全部未通過') + '。新竹市長高虹安的罷免案7月26日同日投票，也未通過。</p>';
    h += '<p class="long">罷免要通過，同意票須多於不同意票，且達選舉人總數四分之一。顏色越深，不同意罷免的比例越高。</p><ul>';
    BANDS.forEach(function (b) { h += li(d3.interpolateRgb('#fff', COL.KMT)(b[1]), '不同意罷免' + b[2]); });
    h += li(NONE, '沒有罷免投票') + '</ul>';
    h += '<p class="long">合計同意罷免' + num(d3.sum(xs, function (x) { return x.ag; })) + '票，不同意' + num(d3.sum(xs, function (x) { return x.dis; })) + '票。' + (over.length ? '同意票過了四分之一門檻、但不同意票較多：' + over.map(function (x) { return x.n; }).join('、') + '。' : '') + '</p>';
    h += '<select id="find" aria-label="尋找選區"><option value="">尋找罷免選區</option>' + fs.sort(function (a, b) { return a.r.name.localeCompare(b.r.name, 'zh-Hant', { numeric: true }); })
      .map(function (f) { return '<option value="' + f.r.id + '">' + esc(f.r.name + '（' + as[f.r.key].n + '）') + '</option>'; }).join('') + '</select>';
    var S = RC['2025'].src;
    h += '<p class="long credit">資料來源：中央選舉委員會公告（' + link(S['2025-07-26'], '7月26日') + '、' + link(S['2025-08-23'], '8月23日') + '、' + link(S.mayor, '新竹市長') + '）；界線：' + link('https://github.com/dkaoster/taiwan-atlas', '內政部，taiwan-atlas') + '。</p>';
    $('keybox').innerHTML = h;
  }
  SRC['cec-726'] = ['中央選舉委員會，2025年7月26日罷免投票結果', RC['2025'].src['2025-07-26']];
  SRC['cec-hc'] = ['中央選舉委員會，新竹市長罷免投票結果', RC['2025'].src.mayor];
  SRC['cec-ly2024'] = ['中央選舉委員會，2024年立委選舉', cecLink(R.ly['2024'].src)];
  // One recall vote as a timeline step, the way the Kaohsiung story shows Han Kuo-yu's recall. The Commission has no
  // township figures for 2025, so the map shades the whole seat (as the Taichung 2 story does).
  function recallStep(x, key, inSeat) {
    var won = R.ly['2024'].areas[key], c = !x.isMayor && won && won.c.find(function (c) { return c[0].replace(/\s/g, '') === x.n; });
    var cec = [x.isMayor ? 'cec-hc' : x.d === '2025-07-26' ? 'cec-726' : 'cec-823'], bl = [], nums = [];
    if (inSeat) bl.push(['fact', x.n + (passed(x) ? '遭罷免。' : '保住席次。') + '2025年7月與8月，全臺共31名國民黨立委面臨罷免投票，無一通過。', cec.concat('reporter-823')]);
    bl.push(['calc', x.ag * 4 >= x.e ? '同意票已達選舉人總數四分之一的門檻，但不同意票較多，因此' + (passed(x) ? '通過' : '否決') + '。'
      : '同意票未達選舉人總數四分之一的門檻（' + num(Math.ceil(x.e / 4)) + '票）' + (x.ag > x.dis ? '' : '，不同意票也較多') + '，因此否決。', cec]);
    if (c) nums.push(['calc', x.n + '在2024年當選時得' + num(c[2]) + '票；這次不同意罷免' + num(x.dis) + '票，' + (x.dis >= c[2] ? '多於' : '少於') + '當年得票；同意罷免' + num(x.ag) + '票。', cec.concat('cec-ly2024')]);
    return { id: (x.isMayor ? 'mayor-' : '') + 'recall-2025', y: '2025', date: x.d, type: 'recall', national: true, skip: true, isRecall: true, recall: SRC[cec[0]][1],
      title: inSeat ? '罷免案' + (passed(x) ? '通過' : '未通過') : (x.isMayor ? '新竹市長' : '立委') + x.n + '（' + pname(x.p) + '）罷免案' + (passed(x) ? '通過' : '未通過'),
      auto: { agree: x.ag, against: x.dis, e: x.e, t: (100 * x.tot / x.e).toFixed(2) }, blocks: bl, nums: nums };
  }
  function recallStory(f) {
    var a = RC['2025'].areas[f.r.key], xs = a ? [a].concat(a.mayor || []) : [];
    return { auto: true, recall: true, title: f.r.name, region: f,
      dek: (a ? '' : '此選區2025年沒有罷免投票。') + '<a href="#/ly/2024/' + f.r.id + '">看此選區的完整選舉歷史 →</a>',
      steps: xs.map(function (x) { return recallStep(x, f.r.key, false); }) };
  }

  // ---------- Map drawing ----------
  var svg = d3.select('#map'), root = svg.append('g');
  var defs = svg.append('defs');
  var pat = defs.append('pattern').attr('id', 'hatch').attr('patternUnits', 'userSpaceOnUse').attr('width', 6).attr('height', 6).attr('patternTransform', 'rotate(45)');
  pat.append('rect').attr('width', 6).attr('height', 6).attr('fill', '#efece5'); pat.append('rect').attr('width', 2).attr('height', 6).attr('fill', '#bdb9ae');
  var gIn = root.append('g'), gMap = root.append('g'), gMesh = root.append('g'), gDet = root.append('g'), gLab = root.append('g').attr('class', 'cty-labs').attr('aria-hidden', 'true'), gTxt = root.append('g');
  var tf = d3.zoomIdentity;
  var zoom = d3.zoom().scaleExtent([0.2, 60])
    .filter(function (e) { // the wheel zooms the map; on touch screens one finger still scrolls the page and two fingers zoom
      return e.type === 'wheel' ? true : e.touches ? e.touches.length > 1 : !e.button;
    }).on('zoom', function (e) {
    tf = e.transform; root.attr('transform', tf); pat.attr('patternTransform', 'rotate(45) scale(' + 1 / tf.k + ')'); texts(); labSize();
  });
  svg.call(zoom).on('dblclick.zoom', null);
  function texts() {
    gTxt.selectAll('text').attr('font-size', 12 / tf.k).attr('stroke-width', 3 / tf.k)
      .attr('display', function (d) { return !d || !d.w || (d.w * tf.k > d.need && d.h * tf.k > 20) ? null : 'none'; });
    gTxt.selectAll('circle').attr('r', 5 / tf.k).attr('stroke-width', 1.5 / tf.k);
  }
  // County and city names, placed on each one's largest piece of land; Kinmen and Lienchiang are named on their boxes
  var NUDGE = { '新竹市': [-14, 0], '新竹縣': [8, 6], '嘉義市': [0, -10], '嘉義縣': [-6, 10], '基隆市': [10, -4], '臺北市': [0, 4], '新北市': [16, 18] };
  function labPoint(f) {
    var g = f.geometry, polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
    var big = polys.map(function (q) { return { type: 'Feature', geometry: { type: 'Polygon', coordinates: q } }; })
      .sort(function (a, b) { return main.area(b) - main.area(a); })[0];
    return main.centroid(big);
  }
  function labels() {
    var set = state.seat ? [] : (shapes(state.level, state.year) === OLDCOUNTIES ? OLDCOUNTIES : COUNTIES).filter(function (f) { return !ISLES[f.r.county]; });
    var ys = state.year.split('–'), yr = ys[1] ? parseInt(ys[0].slice(0, 4 - ys[1].length) + ys[1], 10) : parseInt(ys[0], 10), then = function (n) { return n === '新北市' && yr < 2010 ? '臺北縣' : n === '桃園市' && yr < 2014 ? '桃園縣' : n; }; // names of the time: Xinbei from Dec 2010, Taoyuan City from Dec 2014
    var d = set.map(function (f) { var name = then(f.r.key.replace('#', '')), p = labPoint(f), n = NUDGE[f.r.key.replace('#', '')] || [0, 0]; return { name: name, x: p[0], y: p[1], dx: n[0], dy: n[1] }; });
    gLab.selectAll('text').data(d, function (x) { return x.name; }).join('text').attr('text-anchor', 'middle').text(function (x) { return x.name; });
    labSize();
  }
  function labSize() {
    var k = tf.k;
    gLab.selectAll('text').attr('x', function (x) { return x.x + x.dx / k; }).attr('y', function (x) { return x.y + x.dy / k; })
      .attr('dy', '.35em').attr('font-size', (small.matches ? 10.5 : 12) / k).attr('stroke-width', 3 / k);
  }
  function free() { // the part of the map not covered by the story or the controls, in pixels
    var w = $('mapwrap').clientWidth, h = $('mapwrap').clientHeight;
    if (state.seat) return small.matches ? [70, 64, w - 10, h * 0.4 - 10] : [60, 100, w - $('panel').offsetWidth - 40, h - 40];
    return small.matches ? [8, 100, w - 8, h - 66] : [Math.min(300, w * 0.25), 24, w - 60, h - 84];
  }
  function fit(b, quick) {
    var f = free(), W = f[2] - f[0], H = f[3] - f[1], k = Math.min(W / (b[1][0] - b[0][0]), H / (b[1][1] - b[0][1]), 60);
    var to = d3.zoomIdentity.translate(f[0] + W / 2 - k * (b[0][0] + b[1][0]) / 2, f[1] + H / 2 - k * (b[0][1] + b[1][1]) / 2).scale(k);
    if (quick || calm.matches || document.hidden) svg.interrupt().call(zoom.transform, to);
    else svg.transition().duration(900).ease(d3.easeCubicInOut).call(zoom.transform, to);
  }
  var looking = '';
  function look(b, m, quick) { // move only when the target changes
    var w = b[1][0] - b[0][0], h = b[1][1] - b[0][1], k = [b, state.seat, innerWidth].join();
    if (k === looking && !quick) return;
    looking = k; fit([[b[0][0] - w * m, b[0][1] - h * m], [b[1][0] + w * m, b[1][1] + h * m]], quick);
  }
  var meshCounty = { type: 'Feature', geometry: topojson.mesh(twn, twn.objects.counties, function (a, b) { return a !== b; }) };

  function drawInsets() {
    gIn.selectAll('rect').data(Object.keys(ISLES)).join('rect').attr('class', 'inset').attr('vector-effect', 'non-scaling-stroke')
      .attr('x', function (k) { return ISLES[k][0]; }).attr('y', function (k) { return ISLES[k][1]; }).attr('width', 120).attr('height', 110)
      .on('click', function (e, k) { var f = view(state.level, state.year).find(function (x) { return x.r.county === k; }); if (f && state.level !== 'town') open(f); });
    gIn.selectAll('text').data(Object.keys(ISLES)).join('text').attr('x', function (k) { return ISLES[k][0] + 7; }).attr('y', function (k) { return ISLES[k][1] + 102; }).attr('font-size', 14)
      .text(function (k) { return k; });
  }
  function drawLevel(level, y, o) { // o: {sel: region id, blank: true, flip: true}
    o = o || {};
    var prev = years(level)[years(level).indexOf(y) - 1], flips = 0;
    var fs = view(level, y).slice(), ck = AGG[level] && state.county && !o.sel && aggCounty(state.county).r.key;
    var sf = o.sel && fs.find(function (f) { return f.r.id === o.sel; }), sc = AGG[level] && sf && sf.r.county; // a seat's own county stays in view, in full colour
    var sel = gMap.selectAll('path').data(fs, function (f) { return level + f.r.id; });
    sel.exit().remove();
    sel.enter().append('path').attr('d', draw).attr('fill', NONE)
      .on('pointermove', function (e, f) { if (e.pointerType === 'mouse') tip(e, f); }).on('pointerleave', hideTip)
      .on('click', function (e, f) { hideTip(); if (!e.defaultPrevented) open(f); })
      .merge(sel).each(function (f) {
        var a = result(level, y, f.r), l = lead(level, a), b = prev && result(level, prev, f.r), flip = false;
        if (o.flip && l && b && !redrawn(level, a) && !redrawn(level, b)) flip = lead(level, b).p !== l.p;
        if (flip) flips++;
        var dark = sc && o.sel !== f.r.id && f.r.county === sc, fill = o.blank ? NONE : level === 'recall' ? (a ? recallFill(a) : NONE) : redrawn(level, a) || (level === 'ly' && !a) ? 'url(#hatch)' : l ? (l.tie ? TIE : colour(l.p, l.close)) : NONE;
        d3.select(this).attr('class', 'rg' + (flip ? ' flip' : '') + (o.sel === f.r.id ? ' sel' : dark ? ' dark' : o.sel || (ck && f.r.county !== ck) ? ' dim' : ''))
          .attr('fill', fill);
      });
    gMap.selectAll('path.flip,path.sel').raise();
    gMesh.selectAll('path').data(level === 'ly' || level === 'town' || level === 'recall' ? [meshCounty] : []).join('path').attr('class', 'mesh').attr('d', main);
    return flips;
  }
  function pins() {
    gTxt.selectAll('*').remove();
    texts();
  }
  function clearDetail() { gDet.selectAll('*').remove(); }

  function joinTowns(xs) { // one township's result from the old districts it was made of
    var by = {}, val = d3.sum(xs, function (x) { return x.val; });
    xs.forEach(function (x) { x.c.forEach(function (c) { (by[c[0]] = by[c[0]] || [c[0], c[1], 0, 0, c[4]])[2] += c[2]; }); });
    return { c: Object.values(by).map(function (c) { c[3] = +(100 * c[2] / val).toFixed(2); return c; }).sort(function (a, b) { return b[2] - a[2]; }) };
  }
  // What the map shows beside one step of a researched story
  function drawScene(st, step) {
    var s = step.scene || {}, votes = R.seats[st.seat], v = s.vote && votes[s.vote];
    var all = TOWNS.filter(function (f) { return f.r.county === st.county; });
    var alias = function (k) { k = base(k); return st.county === '臺南市' && (k === '中區' || k === '西區') ? '中西' : k; }; // merged into 中西區 in 2004
    var setOf = function (k) { return new Set(Object.keys(votes[k].towns).map(alias)); };
    var now = setOf(st.seat === 'taichung-2' ? '2024' : '2026'), then = MERGEDV[st.seat] ? setOf(MERGEDV[st.seat]) : null;
    var inSeat = v ? setOf(s.vote) : s.outline === 'old' ? then : now;
    var rec = step.manual && step.manual.towns, msg = [];
    gMap.selectAll('path').attr('class', 'rg dim').attr('fill', NONE);
    clearDetail(); gTxt.selectAll('*').remove();
    gDet.selectAll('path.tw').data(all).join('path').attr('class', 'tw').attr('d', draw).attr('fill', function (f) {
      var b = base(f.r.town), full = norm(f.r.town);
      if (s.part && b === s.part) return 'url(#hatch)';
      if (!inSeat.has(b)) return then && (s.vote || s.outline === 'old') ? 'url(#hatch)' : '#e9e6de';
      if (s.towns) return s.towns.indexOf(b) >= 0 ? COL.OTH : '#cfcbc1';
      if (s.flat) return colour(s.flat);
      if (rec) return rec[full].agree > rec[full].against ? COL.OTH : COL.IND;
      if (!v) return '#cfcbc1';
      var ks = Object.keys(v.towns).filter(function (k) { return alias(k) === b; }), x = v.towns[ks[0]];
      if (ks.length > 1) x = joinTowns(ks.map(function (k) { return v.towns[k]; }));
      if (x.agree != null) return x.agree > x.against ? COL.OTH : COL.IND;
      return colour(x.c[0][1], x.c[1] && x.c[0][3] - x.c[1][3] < 5);
    });
    var geo = function (set) { return twn.objects.towns.geometries.filter(function (g) { return norm(g.properties.COUNTYNAME) === st.county && set.has(base(g.properties.TOWNNAME)); }); };
    if (s.part) inSeat = new Set(Array.from(inSeat).filter(function (b) { return b !== s.part; }));
    gDet.append('path').attr('class', 'seatline').attr('d', main(topojson.merge(twn, geo(inSeat))));
    if (s.outline === 'both') gDet.append('path').attr('class', 'oldline').attr('d', main(topojson.merge(twn, geo(then))));
    all.forEach(function (f) {
      var b = box(f), c = main.centroid(f);
      if (inSeat.has(base(f.r.town)) || base(f.r.town) === s.part)
        gTxt.append('text').datum({ w: b[1][0] - b[0][0], h: b[1][1] - b[0][1], need: f.r.town.length * 13 }).attr('x', c[0]).attr('y', c[1]).attr('text-anchor', 'middle').text(f.r.town);
    });
    if (rec || (v && v.agree != null)) msg.push('橘色：同意票較多。灰色：不同意票較多。'); else if (v) msg.push('顏色代表各區領先者。');
    if (s.flat) msg.push('官方資料庫未收錄各區結果，故全選區以單一顏色顯示。');
    if (v && v.towns['中區'] && st.county === '臺南市') msg.push('中區與西區於2004年合併為中西區，此處合計兩區票數。');
    if (s.towns && s.label) msg.push(s.label);
    if (s.part) msg.push('斜線：大里區僅兩個里屬於本選區。');
    if (then && inSeat.size < 20 && (v || s.outline === 'old')) msg.push('斜線：當時的' + st.county.replace('市', '縣') + '，另有縣長。');
    texts();
    var close = then && (inSeat.size < 20 || s.towns) ? topojson.merge(twn, geo(then)) : st.seat === 'taichung-2' ? topojson.merge(twn, geo(new Set(Array.from(setOf('2016'))))) : null;
    look(close ? main.bounds(close) : box(byCounty[st.county]), close ? 0.08 : 0.04);
    return msg.join('');
  }

  // ---------- Tooltip ----------
  function headline(level, y, r) {
    var a = result(level, y, r), l = lead(level, a);
    if (level === 'recall') return a ? [a].concat(a.mayor || []).map(function (x) { return (x.isMayor ? '市長' : '') + x.n + '：不同意' + share(x.dis, x) + '%，' + (passed(x) ? '通過' : '否決'); }).join('；') : '2025年沒有罷免投票';
    if (!a) return T.nov;
    if (redrawn(level, a)) return T.hatch;
    if (level === 'council' || !a.c) return l.seats.slice(0, 4).map(function (e) { return pname(e[0]) + ' ' + e[1]; }).join('、') + '（共' + l.sum + '席）';
    return a.c[0][0] + '（' + pname(l.p) + '）' + a.c[0][3] + '%';
  }
  function tip(e, f) {
    if (state.seat) return;
    var el = $('tip'), b = $('mapwrap').getBoundingClientRect();
    el.innerHTML = '<b>' + esc(f.r.name) + '</b>' + esc(headline(state.level, state.year, f.r));
    el.hidden = false;
    el.style.left = Math.min(e.clientX - b.left + 14, b.width - el.offsetWidth - 8) + 'px';
    el.style.top = Math.min(e.clientY - b.top + 14, b.height - el.offsetHeight - 8) + 'px';
  }
  function hideTip() { $('tip').hidden = true; }

  // ---------- Stories ----------
  // Full stories of cities that merged with their county in 2010: the last vote held in the old, smaller city
  var MERGEDV = { 'kaohsiung-mayor': '2006', 'taichung-mayor': '2005', 'tainan-mayor': '2005' };
  function storyFor(level, id) { return STORIES[level + '/' + id.replace('-pre2010', '')]; }
  function regionOf(level, id) { // look in both the current and the pre-2010 shapes
    var pools = level === 'ly' || level === 'recall' ? [LYS] : level === 'town' ? [TOWNS] : [shapes(level, state.year), COUNTIES, OLDCOUNTIES];
    for (var i = 0; i < pools.length; i++) { var f = pools[i].find(function (x) { return x.r.id === id; }); if (f) return f; }
    return null;
  }
  // ---------- Reasons worked out from the official results ----------
  // Only the leading candidates are stored, so "did not stand" is said only when their votes add up to every valid vote.
  var person = function (n) { return n.replace(/(.)[\s]*[A-Za-z].*$/, '$1').replace(/啓/g, '啟').replace(/温/g, '溫').replace(/黄/g, '黃').replace(/\s/g, ''); };
  var complete = function (a) { return a.val && d3.sum(a.c, function (c) { return c[2]; }) === a.val; };
  function sumOf(a, p) { // [votes, share] of one party, or null if it is not among the leaders
    var cs = a.c.filter(function (c) { return c[1] === p; });
    return cs.length ? [d3.sum(cs, function (c) { return c[2]; }), d3.sum(cs, function (c) { return c[3]; })] : null;
  }
  function swing(a, b) { // points moved from the DPP towards the KMT between b and a
    var k = sumOf(a, 'KMT'), d = sumOf(a, 'DPP'), k0 = sumOf(b, 'KMT'), d0 = sumOf(b, 'DPP');
    return k && d && k0 && d0 ? k[1] - d[1] - k0[1] + d0[1] : null;
  }
  var typical = {};
  function typicalSwing(level, y, y0) {
    var id = level + y;
    if (!(id in typical)) {
      var xs = [];
      shapes(level, y).forEach(function (f) { var a = result(level, y, f.r), b = result(level, y0, f.r); if (a && b && !redrawn(level, a) && !redrawn(level, b)) { var s = swing(a, b); if (s != null) xs.push(s); } });
      typical[id] = xs.length >= 10 ? d3.median(xs) : null;
    }
    return typical[id];
  }
  function leanOf(a) { var k = sumOf(a, 'KMT'), d = sumOf(a, 'DPP'); return k && d ? k[1] - d[1] : null; }
  function typicalLean(level, y) {
    var id = 'lean' + level + y;
    if (!(id in typical)) { var xs = shapes(level, y).map(function (f) { var a = result(level, y, f.r); return a && !redrawn(level, a) ? leanOf(a) : null; }).filter(function (x) { return x != null; }); typical[id] = xs.length >= 10 ? d3.median(xs) : null; }
    return typical[id];
  }
  // ---------- What the winner stood for: shown apart from the causes, because it is not evidence of one ----------
  var townPlans = {};
  Object.keys(window.TS_TOWN_PLANS).forEach(function (k) { townPlans[k.slice(0, 8) + base(k.slice(8))] = window.TS_TOWN_PLANS[k]; });
  function policies(level, yr, keys, c) { // c = the winner's row
    var p, kind = '';
    keys.forEach(function (k) { p = p || PLANS.own[level + '/' + yr + '/' + k]; });
    if (level === 'town' && townPlans[yr + '/' + keys[0]]) p = [['p-atlas']].concat(townPlans[yr + '/' + keys[0]], 'plat');
    if (!p && level === 'pres') p = PLANS.own['pres/' + yr + '/' + c[0]];
    if (!p && (level === 'ly' || level === 'pres')) { p = PLANS.party[yr + '/' + c[1]]; kind = level === 'ly' ? 'party' : ''; }
    if (!p) return [['note', esc(c[0]) + '此次選舉的主張尚待查證。', []]];
    var li = [['經濟主張', p[1]], ['政治主張', p[2]]].filter(function (x) { return x[1]; }).map(function (x) { return '<b>' + x[0] + '：</b>' + x[1]; });
    return (kind ? [['note', '查無' + esc(c[0]) + '個人政見，以下為所屬政黨的全國主張。', []]] : []).concat([[kind || p[3], li, p[0]]]);
  }

  // ---------- What happened, and how the votes moved. Neither says why. ----------
  function explain(level, r, ys, i) {
    var y = ys[i], y0 = ys[i - 1], a = result(level, y, r), b = y0 && result(level, y0, r), li = [], text = '', src = ['@cec'];
    var add = function (s) { li.push(s); }, pt = function (n) { return Math.abs(n).toFixed(1); };
    var out = function (alone) {
      var own = REASONS[level + '/' + y.slice(0, 4) + '/' + r.key], all = REASONS[level + '/' + y.slice(0, 4) + '/*'], e = own || all;
      if (level === 'pres' && (own || all)) // a county's own causes first, then the national ones, kept apart on screen
        e = { facts: own && own.facts, why: (own && own.why || []).concat(all && all.why || []), local: own && own.why ? own.why.length : 0 };
      return { blocks: text ? [['fact', text, ['@cec']]] : [], nums: li.length ? [['calc', li, src]] : [], reason: e, alone: alone,
        plans: level === 'council' ? null : policies(level, y.slice(0, 4), [r.key], a.c[0]) };
    };
    if (redrawn(level, a)) return { blocks: [], nums: [], skip: true };
    var fresh = !b || redrawn(level, b);

    if (level === 'council') {
      var l = lead(level, a);
      text = pname(l.p) + '在' + l.sum + '席中取得' + l.seats[0][1] + '席，' + (l.close ? '沒有政黨過半。' : '單獨過半。');
      if (b) {
        var m = lead(level, b), ps = Array.from(new Set(Object.keys(a).concat(Object.keys(b))));
        var ch = ps.map(function (p) { return [p, (a[p] || 0) - (b[p] || 0)]; }).filter(function (x) { return x[1]; }).sort(function (x, z) { return z[1] - x[1]; });
        var list = function (sign) { return ch.filter(function (x) { return x[1] * sign > 0; }).map(function (x) { return pname(x[0]) + Math.abs(x[1]) + '席'; }).join('、'); };
        if (list(1)) add('較' + y0 + '年增加的席次：' + list(1) + '。');
        if (list(-1)) add('減少的席次：' + list(-1) + '。');
        if (l.sum !== m.sum) add('議會總席次由' + m.sum + '席變為' + l.sum + '席。');
      }
      var hd = R.head[y] && R.head[y].areas[r.key];
      if (hd) add((l.p === hd.c[0][1] ? '同屆縣市長由同一政黨勝出：' : '同屆縣市長由不同陣營勝出：') + esc(hd.c[0][0]) + '（' + pname(hd.c[0][1]) + '）。');
      return out();
    }

    var A = a.c[0], A2 = a.c[1], B = b && b.c[0], n1 = esc(A[0]), same = B && person(A[0]) === person(B[0]), flip = B && A[1] !== B[1];
    var yr = y0 && (b.d || (R[level][y0].date || y0)).slice(0, 4);

    if (level === 'pres') {
      var tot = 0, got = 0;
      Object.values(R.pres[y].areas).forEach(function (x) { tot += x.val; x.c.forEach(function (c) { if (c[0] === A[0]) got += c[2]; }); });
      text = n1 + '在此得票率' + A[3].toFixed(1) + '%，全國為' + (100 * got / tot).toFixed(1) + '%。';
      if (B) text += flip ? yr + '年在此領先的是' + pname(B[1]) + '。' : pname(A[1]) + '在' + yr + '年也領先。';
    } else if (fresh) {
      text = level === 'ly' && y === '2008' ? n1 + '贏得單一選區制首次選舉，沒有可對照的前次結果。'
        : b ? n1 + '當選。前次選舉的選區範圍不同，兩次結果無法對照。' : n1 + '當選。這是本站收錄的首筆結果，沒有更早的資料可對照。';
    } else {
      var run = 1; // wins in a row for one party on comparable boundaries
      for (var k = i - 1; k >= 0; k--) { var q = result(level, ys[k], r); if (redrawn(level, q) || q.c[0][1] !== A[1]) break; run++; }
      if (same && flip) text = n1 + '再度當選，但黨籍不同：' + yr + '年為' + pname(B[1]) + '，這次為' + pname(A[1]) + '。換的是黨籍，不是人。';
      else if (same) text = n1 + '（' + pname(A[1]) + '）連任。';
      else if (flip) text = '此席由' + pname(B[1]) + '轉為' + pname(A[1]) + '：' + n1 + '當選，' + yr + '年的當選人是' + esc(B[0]) + '。';
      else text = (A[1] === 'IND' ? '仍由無黨籍人士當選，但換了人：' : pname(A[1]) + '再度勝出，但換了人選：') + n1 + '當選，' + yr + '年的當選人是' + esc(B[0]) + '。';
      if (run > 2 && A[1] !== 'IND') text += pname(A[1]) + '已連續' + run + '次在此勝選。';
    }

    var alone = a.c.length === 1 && complete(a);
    if (alone && fresh) return out(true);
    if (!fresh && level !== 'pres') {
      var old = esc(B[0]), b2 = ys[i - 2] && result(level, ys[i - 2], r), twice = level !== 'ly' && b2 && !redrawn(level, b2) && person(b2.c[0][0]) === person(B[0]);
      var rank = a.c.findIndex(function (c) { return person(c[0]) === person(B[0]); });
      if (same) add(n1 + '在' + yr + '年已當選，這次再度參選。');
      else if (rank > 0) add(yr + '年的當選人' + old + '再度參選，但落敗。');
      else if (twice) { add(yr + '年的當選人' + old + '已連任一次，依法不得再選。'); src.push('lga'); }
      else if (complete(a)) add(yr + '年的當選人' + old + '沒有參選。');
      else add(yr + '年的當選人' + old + '不在領先的候選人之列。');
    }
    var s = fresh ? null : swing(a, b), ty = s == null ? null : typicalSwing(level, y, y0);
    var unit = level === 'pres' || level === 'head' ? '縣市' : level === 'town' ? '鄉鎮市' : '選區';
    if (s != null && Math.abs(s) >= 1) add('國、民兩黨的得票率差距在此往' + (s > 0 ? '國民黨' : '民進黨') + '移動' + pt(s) + '個百分點' +
      (ty == null ? '。' : '；' + unit + '的中位數為' + (s * ty < 0 ? '反向' : '同向') + '移動' + pt(ty) + '個百分點。'));
    if (!fresh && s == null && A2 && level !== 'pres') {
      var r0 = b.c.slice(1).find(function (c) { return c[1] !== A[1]; }), pv = A[1] !== 'IND' && sumOf(b, A[1]), pn = sumOf(a, A[1]);
      if (pv) add(pname(A[1]) + '得票率由' + yr + '年的' + pv[1].toFixed(1) + '%變為' + pn[1].toFixed(1) + '%。');
      if (r0 && A2[1] !== r0[1] && B[1] === A[1]) add('主要對手不同：這次是' + esc(A2[0]) + '（' + pname(A2[1]) + '），' + yr + '年是' + esc(r0[0]) + '（' + pname(r0[1]) + '）。');
    }
    var lean = fresh ? leanOf(a) : null, tl = lean == null ? null : typicalLean(level, y);
    if (tl != null) {
      var ahead = function (n) { return (n > 0 ? '國民黨領先民進黨' : '民進黨領先國民黨') + pt(n) + '個百分點'; };
      add('在此，' + ahead(lean) + '；' + unit + '的中位數為' + ahead(tl) + '。');
    }
    if (!fresh && A2) {
      var g1 = sumOf(b, A[1]), g2 = sumOf(b, A2[1]), v1 = sumOf(a, A[1]), v2 = sumOf(a, A2[1]);
      if (g1 && g2 && A[1] !== 'IND' && A2[1] !== 'IND' && A[1] !== A2[1]) {
        var say = function (x) { return (x < 0 ? '減少' : '增加') + num(Math.abs(x)) + '票'; };
        add('與' + yr + '年相比，' + pname(A[1]) + say(v1[0] - g1[0]) + '，' + pname(A2[1]) + say(v2[0] - g2[0]) + '。');
      }
    }
    if (a.c[2] && a.c[2][2] > A[2] - A2[2]) {
      var C = a.c[2];
      add(esc(C[0]) + '（' + pname(C[1]) + '）以' + num(C[2]) + '票居第三，多於勝負差距' + num(A[2] - A2[2]) + '票。開票結果無法顯示這些選民原本會投給誰。');
    }
    if (!fresh && complete(a)) b.c.forEach(function (c) {
      if (c[1] !== 'IND' && c[1].indexOf('OTH') && c[3] >= 3 && !sumOf(a, c[1])) add(pname(c[1]) + '這次沒有推派候選人；' + yr + '年得票率為' + c[3] + '%。');
    });
    if (!fresh && a.t && b.t && Math.abs(a.t - b.t) >= 5) add('投票率由' + b.t + '%' + (a.t > b.t ? '升' : '降') + '至' + a.t + '%。' + (level === 'ly' && y === '2012' ? '這次與總統選舉同日投票。' : ''));
    return out(alone);
  }

  // Every other seat gets a timeline made from its results, plus any sourced reasons
  function autoStory(level, f) {
    var ys = years(level).filter(function (y) { return result(level, y, f.r); });
    var steps = ys.map(function (y, i) {
      var a = result(level, y, f.r);
      return Object.assign(explain(level, f.r, ys, i), { id: y.replace('–', '-'), y: y, date: a.d || R[level][y].date || y, type: 'election', auto: a, provisional: y === '2026' && level === 'head' && /^(雲林縣|花蓮縣)$/.test(f.r.name), title: headlineTitle(level, a) });
    });
    var rc = level === 'ly' && RC['2025'].areas[f.r.key];
    if (rc) steps.push(recallStep(rc, f.r.key, true)); // the 2025 recall vote takes its place in the seat's timeline
    return { auto: true, title: f.r.name + (level === 'ly' || level === 'town' ? '' : '：' + { head: '縣市長', pres: '總統選舉', council: '議會' }[level]), steps: steps, region: f };
  }
  function headlineTitle(level, a) {
    if (redrawn(level, a)) return T.hatch;
    return level === 'council' ? pname(lead(level, a).p) + '為最大黨' : a.c[0][0] + (level === 'pres' ? '在此領先' : '當選');
  }
  // The full stories keep their reasons and the winner's policies in the same files as every other seat
  Object.keys(STORIES).forEach(function (id) {
    var st = STORIES[id], level = id.split('/')[0], ly = level === 'ly';
    st.steps.forEach(function (s) {
      if (!voteOf(st, s)) return;
      s.reason = REASONS[st.seat + '/' + s.id] || { why: [] };
      if (s.type !== 'election') return;
      var y = s.date.slice(0, 4), term = { '2002': '2001', '2006': '2005', '2010': '2009' }[y] || y;
      s.plans = policies(level, ly ? y : term, ly ? ['66000-2'] : MERGEDV[st.seat] && s.date < '2010' ? [st.county + '#'] : [st.county], voteOf(st, s).c[0]);
    });
  });
  function voteOf(st, step) { // the votes behind a step, in one form
    if (step.auto) return step.auto;
    if (step.manual) {
      var m = step.manual;
      if (m.c && m.c[0][3] == null) { // only votes were reported: shares are of the votes listed, so leave them out
        return Object.assign({}, m, { noShare: true });
      }
      return m;
    }
    return step.vote ? R.seats[st.seat][step.vote] : null;
  }
  function gap(v) { // [votes, points] between first and second
    if (v.agree != null) { var s = v.agree + v.against; return [Math.abs(v.agree - v.against), 100 * Math.abs(v.agree - v.against) / s]; }
    if (!v.c || !v.c[1]) return null;
    var n = v.c[0][2] - v.c[1][2];
    return [n, v.noShare ? 100 * n / (v.c[0][2] + v.c[1][2]) : v.c[0][3] - v.c[1][3]];
  }
  function was(p) { return '當時選區範圍不同：選舉人與現今選區約' + p + '%重疊。'; }
  function resultHTML(st, step) {
    var v = voteOf(st, step); if (!v) return '';
    var level = state.level, h = '<div class="res">', src, g;
    if (step.auto && redrawn(level, v)) return '<p class="warn">' + was(Math.round(v.match * 100)) + '</p>';
    if (step.auto && level === 'council') {
      var l = lead('council', v);
      l.seats.forEach(function (e, i) { h += row(pname(e[0]), '', e[1] + '席', 100 * e[1] / l.sum, colour(e[0]), i === 0); });
    } else if (v.agree != null) {
      var s = v.agree + v.against;
      h += row('同意罷免', '', num(v.agree) + ' · ' + (100 * v.agree / s).toFixed(2) + '%', 100 * v.agree / s, COL.OTH, v.agree > v.against);
      h += row('不同意罷免', '', num(v.against) + ' · ' + (100 * v.against / s).toFixed(2) + '%', 100 * v.against / s, COL.IND, v.against > v.agree);
    } else {
      var top = d3.max(v.c, function (c) { return c[2]; });
      v.c.slice(0, 4).forEach(function (c) { h += row(c[0], pname(c[1]), num(c[2]) + (c[3] == null ? '' : ' · ' + c[3] + '%'), c[3] == null ? 60 * c[2] / top : c[3], colour(c[1]), c[4]); });
    }
    h += '</div>';
    src = step.recall ? link(step.recall, '中央選舉委員會公告') : step.auto ? link(cecLink(sourceOf(level, step.y, v, st.region.r)), T.cec) : step.manual ? step.manual.src.map(srcLink(st, step)).join('；') : link(cecLink(v.src), T.cec);
    h += '<div class="blk"><small>' + (v.t ? '<b>投票率</b> ' + v.t + '%' + (v.e ? '，選舉人' + num(v.e) + '人' : '') + '。' : '') + '資料來源：' + src + '</small></div>';
    if ((g = level === 'council' && step.auto ? null : gap(v))) {
      h += '<div class="blk calc"><p>差距' + num(g[0]) + '票' + (v.noShare ? '' : '（' + g[1].toFixed(2) + '個百分點）') + (v.agree != null && v.e ? '。同意票占選舉人' + (100 * v.agree / v.e).toFixed(2) + '%' : '') + '。</p><small><b>' + T.calc + '</b></small></div>';
    }
    if (step.auto && level === 'ly' && v.match <= 0.995) h += '<p class="warn">' + was((100 * v.match).toFixed(1)) + '</p>';
    if (step.provisional) h += '<p class="warn">' + T.prov + '</p>';
    return h;
  }
  function row(a, p, v, w, c, win) {
    return '<div class="row' + (win ? ' win' : '') + '"><span class="who">' + esc(a) + (p ? '<em>' + esc(p) + '</em>' : '') + '</span><span class="v">' + v + '</span><span class="track"><i style="width:' + w.toFixed(1) + '%;background:' + c + '"></i></span></div>';
  }
  function srcLink(st, step) {
    return function (id) {
      if (id === '@cec') return link(cecLink(sourceOf(state.level, step.y, step.auto, st.region.r)), T.cec);
      if (id[0] === '@') {
        var v = id === '@vote' ? R.seats[st.seat][step.vote] : R.seats[st.seat][id.slice(1)];
        return link(cecLink(v.src), T.cec + '，' + v.date.slice(0, 4) + '年');
      }
      return link(SRC[id][1], SRC[id][0]);
    };
  }
  function breakAfter(st, i) { // does a boundary change fall between this vote and the next one?
    for (var k = i + 1; k < st.steps.length; k++) { if (st.steps[k].type === 'boundary' && st.steps[k].id !== 'merger-2010') return true; if (voteOf(st, st.steps[k])) return isMerge(st, i, k); }
    return false;
  }
  function isMerge(st, i, k) { return !!MERGEDV[st.seat] && st.steps[i].date < '2010' && st.steps[k].date >= '2010'; }

  function srcs(st, s, ids) { return ids.length ? '來源：' + ids.map(srcLink(st, s)).join('；') : ''; }
  function blk(st, s) { // [kind, text or list, source ids]
    return function (b) {
      var x = Array.isArray(b[1]) ? '<ul>' + b[1].map(function (q) { return '<li>' + q + '</li>'; }).join('') + '</ul>' : '<p>' + b[1] + '</p>';
      return '<div class="blk ' + b[0] + '">' + x + (b[2].length ? '<small><b>' + T[b[0]] + '</b> · ' + srcs(st, s, b[2]) + '</small>' : '') + '</div>';
    };
  }
  function whyHTML(st, s) { // causes a source gives for this contest, each with its grade; or a plain statement that there are none
    var e = s.reason, h = '<h4>' + T.why + '</h4>';
    if (!e || !e.why.length) return h + '<p class="none">' + (s.alone ? T.alone : e && e.facts ? T.noneRead : T.none) + '</p>';
    var one = function (w) {
      return '<div class="cause ' + w[1] + '"><span class="grade">' + GRADES[w[1]] + '</span><p><b>' + SIDES[w[0]] + '：</b>' + w[4] + '</p><small>說法出自' + w[2] + '（' + w[3] + '）。' + srcs(st, s, w[5]) + '</small></div>';
    };
    if (state.level !== 'pres') return h + e.why.map(one).join('');
    var mine = e.why.slice(0, e.local), all = e.why.slice(e.local);
    h += '<h5 class="whysub">' + T.local + '</h5>' + (mine.length ? mine.map(one).join('') : '<p class="none">' + T.noLocal + '</p>');
    if (all.length) h += '<h5 class="whysub">' + T.nationHead + '</h5><p class="lead">' + T.nation + '</p>' + all.map(one).join('');
    return h;
  }

  // What sources say an event did to each side, graded like the causes. No source, no claim.
  function impactHTML(st, s) {
    var h = '<h4>對雙方的影響</h4>';
    if (!s.impact || !s.impact.length) return h + '<p class="none">' + T.noImpact + '</p>';
    return h + '<p class="lead">' + T.impactNote + '</p>' + s.impact.map(function (m) { // [who, party, direction, grade, who says, basis, text, sources]
      var d = DIRS[m[2]];
      return '<div class="cause impact ' + m[3] + '"><span class="grade">' + GRADES[m[3]] + '</span><p><b class="dir ' + m[2] + '" style="--c:' + colour(m[1]) + '"><i aria-hidden="true">' + d[0] + '</i>對' + esc(m[0]) + d[1] + '：</b>' + m[6] + '</p><small>說法出自' + m[4] + '（' + m[5] + '）。' + srcs(st, s, m[7]) + '</small></div>';
    }).join('');
  }
  // Each 2026 poll as the first-named candidate's lead over the second, against the result. Pollsters differ, so only TVBS's own series is joined up.
  function pollsHTML(st) {
    var A = st.pollNames ? st.pollNames[0] : '蔣萬安', Bn = st.pollNames ? st.pollNames[1] : '沈伯洋';
    var W = 360, H = 190, L = 34, R = 40, T0 = 12, B = 26, ps = st.polls, ev = st.steps.filter(function (s) { return s.date >= '2026-05' && s.date < '2026-11-28' && /party|china|debate/.test(s.type); });
    var t = function (d) { return +new Date(d.length < 8 ? d + '-15' : d); }, x0 = t('2026-05-01'), x1 = t('2026-11-30');
    var res = voteOf(st, st.steps[st.steps.length - 1]), who = function (n) { return res.c.find(function (c) { return person(c[0]) === n; }); };
    var ca = who(A), cb = who(Bn);
    if (!ca || !cb) return '';
    var real = ca[3] - cb[3], g = '', lead = function (p) { return p[2] - p[3]; };
    var fmt = function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)); };
    var hi = 10 * Math.ceil(Math.max(d3.max(ps, lead), real, 0) / 10), lo = 10 * Math.floor(Math.min(d3.min(ps, lead), real, 0) / 10);
    var X = function (d) { return L + (W - L - R) * (t(d) - x0) / (x1 - x0); }, Y = function (v) { return T0 + (H - T0 - B) * (hi - v) / (hi - lo); };
    d3.range(lo, hi + 1, 10).forEach(function (v) { g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" class="' + (v ? 'gl' : 'zero') + '"/><text x="' + (L - 5) + '" y="' + (Y(v) + 3.5) + '" text-anchor="end">' + (v > 0 ? '+' : '') + v + '</text>'; });
    ['2026-05-01', '2026-07-01', '2026-09-01', '2026-11-01'].forEach(function (d) { g += '<text x="' + X(d) + '" y="' + (H - 8) + '" text-anchor="middle">' + +d.slice(5, 7) + '月</text>'; });
    ev.forEach(function (s) { g += '<line class="ev" x1="' + X(s.date) + '" x2="' + X(s.date) + '" y1="' + T0 + '" y2="' + (H - B) + '"><title>' + esc(day(s.date) + ' ' + s.title) + '</title></line>'; });
    var tvp = ps.filter(function (p) { return p[0] === 'TVBS'; }), tv = tvp.map(function (p) { return X(p[1]).toFixed(1) + ',' + Y(lead(p)).toFixed(1); });
    if (tv.length > 1) g += '<polyline class="tvbs" points="' + tv.join(' ') + '"/><text class="tvl" x="' + (X(tvp[0][1]) + 4) + '" y="' + (Y(lead(tvp[0])) + 15) + '">TVBS</text>';
    ps.forEach(function (p) { var d = p[2] - p[3]; g += '<circle cx="' + X(p[1]).toFixed(1) + '" cy="' + Y(d).toFixed(1) + '" r="' + (p[0] === 'TVBS' ? 4 : 3.2) + '" fill="' + colour(d > 0 ? ca[1] : cb[1]) + '"><title>' + esc(p[0] + '，' + day(p[1]) + '：' + A + p[2] + '%、' + Bn + p[3] + '%') + '</title></circle>'; });
    var rx = X('2026-11-28'), ry = Y(real);
    g += '<path class="res" d="M' + rx + ' ' + (ry - 6) + 'l6 6-6 6-6-6z"><title>' + esc('實際結果：' + A + (real >= 0 ? '領先' + real.toFixed(2) : '落後' + (-real).toFixed(2)) + '個百分點') + '</title></path><text class="resl" x="' + (rx + 9) + '" y="' + (ry - 2) + '">結果</text><text class="resl" x="' + (rx + 9) + '" y="' + (ry + 10) + '">' + (real > 0 ? '+' : real < 0 ? '−' : '') + Math.abs(real).toFixed(1) + '</text>';
    g += '<text class="side" x="' + (W - R) + '" y="' + (T0 + 9) + '" text-anchor="end">↑ ' + A + '領先</text><text class="side" x="' + (L + 4) + '" y="' + (H - B - 5) + '">↓ ' + Bn + '領先</text>';
    var rows = ps.map(function (p) { return '<tr><td>' + day(p[1]) + '</td><td>' + esc(p[0]) + '</td><td class="n">' + p[2] + '</td><td class="n">' + p[3] + '</td><td>' + link(SRC[p[4]][1], SRC[p[4]][0]) + '</td></tr>'; }).join('');
    return '<h3 class="sec">2026年選前民調：' + A + '領先幾個百分點</h3><svg class="polls" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + ps.length + '份民調，' + A + '領先幅度從' + fmt(d3.max(ps, lead)) + '到' + fmt(d3.min(ps, lead)) + '不等；實際結果' + A + (real >= 0 ? '領先' : '落後') + Math.abs(real).toFixed(1) + '個百分點">' + g + '</svg>'
      + '<p class="hint">每點是一份民調（游標移上可看機構與數字），' + '圓點顏色為領先者的政黨色' + '；只有同一家TVBS的調查連成線，因為各家方法不同，不宜互相連接。灰色直線是下方提到的事件，菱形是實際結果。</p>'
      + '<details class="nums"><summary>民調明細（' + ps.length + '份）</summary><div class="tblwrap" tabindex="0"><table><thead><tr><th>調查結束</th><th>機構</th><th class="n">' + A + '</th><th class="n">' + Bn + '</th><th>來源</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="lead">各家數字取自維基百科整理的民調表，部分已對照原報導。</p></details>';
  }

  function panelHTML(st) {
    var h = '<div class="ptop"><button type="button" data-act="back">← ' + (backTo() ? esc(backTo().r.name) : '臺灣地圖') + '</button><button type="button" data-act="copy">複製連結</button></div>';
    h += '<div class="intro"><h2>' + esc(st.title) + '</h2>' + (st.dek ? '<p class="dek">' + st.dek + '</p>' : !st.steps.length ? '<p class="warn">此處無此項選舉。六都的區長為官派，僅六個山地原住民區長由民選產生。</p>'
      : OLD[st.region.r.county] && state.level !== 'ly' && state.level !== 'town' && state.level !== 'council' ? '<p class="warn">2010年12月25日縣市合併。合併前後的結果分開呈現，並保留當時名稱。來源：' + link(SRC['cna-merger'][1], SRC['cna-merger'][0]) + '</p>' : '');
    if (st.eras) h += '<h3 class="sec">選區範圍沿革</h3><ul class="eras">' + st.eras.map(function (e) {
      return '<li><b>' + e[0] + '</b><span>' + e[1] + '<br><small>' + srcs(st, {}, e[2]) + '</small></span></li>'; }).join('') + '</ul>';
    var votes = st.steps.map(function (s, i) { return [s, voteOf(st, s), i]; }).filter(function (x) { return x[1]; });
    if (votes.length > 1 && state.level !== 'council' && !st.recall) {
      var gs = votes.map(function (x) { return (gap(x[1]) || [0, 100])[1]; }), mx = d3.max(gs), bars = '', labs = '';
      votes.forEach(function (x, j) {
        var v = x[1], c = redrawn(state.level, v) && x[0].auto ? '#c9c5bb' : v.agree != null ? (v.agree > v.against ? COL.OTH : COL.IND) : colour(v.c[0][1]);
        var lab = day(x[0].date) + '，' + x[0].title + '，' + gs[j].toFixed(1);
        bars += '<button type="button" data-go="' + x[2] + '" aria-label="' + esc(lab) + '" title="' + esc(lab) + '"><span class="num">' + gs[j].toFixed(gs[j] < 10 ? 1 : 0) + '</span><i style="height:' + Math.max(2, 70 * gs[j] / mx) + 'px;background:' + c + '"></i></button>';
        labs += '<span>' + (votes.length > 9 ? '’' + x[0].date.slice(2, 4) : x[0].date.slice(0, 4)) + '</span>';
        if (!st.auto && breakAfter(st, x[2])) { bars += '<span class="brk"></span>'; labs += '<span class="brk"></span>'; }
      });
      h += '<h3 class="sec">歷次投票勝負差距（百分點）</h3><div class="strip">' + bars + '</div><div class="striplab" aria-hidden="true">' + labs + '</div>' + (st.auto ? '' : '<p class="hint">罷免投票顯示同意與不同意的差距。虛線代表選區範圍變更，前後不宜直接比較。</p>');
    }
    if (st.polls) h += pollsHTML(st);
    h += '</div>';
    st.steps.forEach(function (s, i) {
      var b = blk(st, s);
      h += '<article class="step" data-i="' + i + '" id="ev-' + s.id + '"><div class="when"><b>' + day(s.date) + '</b> · ' + KINDS[s.type] + (s.national ? ' · 同時影響其他選區' : '') + '</div><h3>' + esc(s.title) + '</h3>' + resultHTML(st, s);
      h += s.blocks.map(b).join('') + (s.reason && s.reason.facts || []).map(function (f) { return b(['fact', f[0], f[1]]); }).join('');
      if (voteOf(st, s) && !s.skip) h += whyHTML(st, s);
      if (st.impact && !voteOf(st, s)) h += impactHTML(st, s);
      if (s.plans) h += '<h4>' + (state.level === 'pres' ? T.planPres : T.plan) + '</h4><p class="lead">' + T.planNote + '</p>' + s.plans.map(b).join('');
      if (s.nums && s.nums.length) h += '<details class="nums"><summary>' + T.nums + '</summary><p class="lead">' + T.numsNote + '</p>' + s.nums.map(b).join('') + '</details>';
      h += '</article>';
    });
    h += '<div class="end">';
    if (votes.length && state.level !== 'council' && !st.recall) {
      h += '<h3 class="sec">歷次投票比較</h3><div class="tblwrap" tabindex="0"><table><thead><tr><th>日期</th><th>勝方</th><th class="n">得票率</th><th class="n">票差</th><th class="n">投票率</th></tr></thead><tbody>' + votes.map(function (x) {
        var v = x[1], g = gap(v), re = v.agree != null;
        var w = re ? '罷免：' + (v.e && v.agree > v.against && v.agree >= v.e / 4 ? '通過' : '未通過') : esc(v.c[0][0]) + '<br><em>' + esc(pname(v.c[0][1])) + '</em>';
        var sh = re ? (100 * Math.max(v.agree, v.against) / (v.agree + v.against)).toFixed(2) + '%' : v.c[0][3] == null ? '–' : v.c[0][3] + '%';
        return '<tr' + (!st.auto && breakAfter(st, x[2]) ? ' class="brk"' : '') + '><td>' + day(x[0].date) + '</td><td>' + w + '</td><td class="n">' + sh + '</td><td class="n">' + (g ? num(g[0]) : '–') + '</td><td class="n">' + (v.t ? v.t + '%' : '–') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    }
    return h + '</div>';
  }

  // ---------- State and routing ----------
  var state = { level: 'ly', year: '2024', seat: null, step: null, flip: false, county: null }, story = null, active = -1, jump = false;
  function hash() {
    return '#/' + state.level + '/' + state.year.replace('–', '-') + (state.seat ? '/' + state.seat + (state.step ? '/' + state.step : '') : state.county ? '/' + state.county : '');
  }
  function view(level, y) { return AGG[level] && !state.county && !state.seat ? CTY : shapes(level, y); } // what the map draws
  function countyOf(f) { return CTY.find(function (c) { return c.r.key === f.r.county; }).r.id; }
  function open(f) { // a county opens on its districts, unless it has only one
    if (!f.r.agg) return go({ seat: f.r.id, step: null, county: AGG[state.level] ? countyOf(f) : null });
    var ds = inCounty(state.level, f.r.key);
    go(ds.length === 1 ? { seat: ds[0].r.id, step: null, county: f.r.id } : { county: f.r.id });
  }
  function mine() { return !location.hash || location.hash.indexOf('#/') === 0; } // other hashes are not map links
  function read() {
    var a = mine() ? location.hash.split('/').slice(1) : [];
    state.level = LEVELS[a[0]] ? a[0] : 'ly';
    var ys = years(state.level), y = (a[1] || '').replace(/^(\d{4})-(\d\d)$/, '$1–$2');
    state.year = ys.indexOf(y) >= 0 ? y : ys[ys.length - 1];
    state.seat = a[2] && regionOf(state.level, a[2]) ? a[2] : null;
    state.step = state.seat && a[3] || null;
    state.county = !AGG[state.level] ? null : state.seat ? countyOf(regionOf(state.level, state.seat)) : a[2] && aggCounty(a[2]) ? a[2] : null;
  }
  function go(o, preserveView) {
    var opening = (o.seat && !state.seat) || (o.county && !state.county && !state.seat);
    Object.assign(state, o);
    history[opening || o.seat === null || o.county === null ? 'pushState' : 'replaceState'](null, '', hash());
    render(false, preserveView);
    if (opening) $('ts').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); // bring the whole map and story into view
  }
  addEventListener('popstate', function () { if (mine()) { read(); render(); } });

  // ---------- Screen ----------
  function render(quick, preserveView) {
    $('ts').classList.toggle('story', !!state.seat);
    var tab = state.level === 'recall' ? 'ly' : state.level; // the recall lives inside the legislature tab, as one more button beside its years
    $('levels').innerHTML = Object.keys(LEVELS).filter(function (k) { return k !== 'recall'; }).map(function (k) { return '<button type="button" role="tab" aria-controls="mapwrap" data-k="' + k + '" aria-selected="' + (k === tab) + '" tabindex="' + (k === tab ? 0 : -1) + '">' + LEVELS[k] + '</button>'; }).join('');
    var yb = years(tab).map(function (y) { return [y, y, tab === state.level && y === state.year]; });
    if (tab === 'ly') years('recall').forEach(function (y) { yb.push(['recall:' + y, y + '罷免', state.level === 'recall']); });
    yb.sort(function (a, b) { return a[1].localeCompare(b[1]); });
    $('years').innerHTML = yb.map(function (b) { return '<button type="button" role="radio" data-y="' + b[0] + '"' + (b[0].indexOf('recall') === 0 ? ' class="rcl"' : '') + ' aria-checked="' + b[2] + '" tabindex="' + (b[2] ? 0 : -1) + '">' + b[1] + '</button>'; }).join('');
    var on = $('years').querySelector('[aria-checked=true]'); if (on) $('years').scrollLeft = on.offsetLeft - 120;
    svg.attr('aria-label', TITLE + '，' + LEVELS[state.level] + '，' + state.year);
    hideTip(); drawInsets();
    if (state.seat) openStory(quick, preserveView); else showMap(quick, preserveView);
    labels();
  }
  function showMap(quick, preserveView) {
    story = null; active = -1; $('panel').hidden = true; $('panel').innerHTML = '';
    clearDetail(); looking = '';
    var flips = drawLevel(state.level, state.year, { flip: state.flip });
    pins(); keybox(flips);
    if (!preserveView) {
      if (AGG[state.level] && state.county) look(box(aggCounty(state.county)), 0.06, quick); else fit(WORLD, quick);
    }
  }
  function keybox(flips) {
    var lv = state.level, n = {}, hatched = 0, empty = 0, ties = 0, cty = AGG[lv] && state.county && aggCounty(state.county), top = AGG[lv] && !cty;
    if (lv === 'recall') return recallKey();
    var fs = cty ? inCounty(lv, cty.r.key) : view(lv, state.year), seats = {}, unit = lv === 'town' ? '個鄉鎮市' : '個選區', what = lv === 'town' ? '鄉鎮市' : '選區';
    fs.forEach(function (f) {
      var a = result(lv, state.year, f.r), l = lead(lv, a);
      if (!a) { empty++; return; }
      if (top) l.seats.forEach(function (e) { var k = COL[e[0]] ? e[0] : e[0] === 'NPSU' ? 'IND' : 'OTH'; seats[k] = (seats[k] || 0) + e[1]; });
      if (redrawn(lv, a)) { hatched++; return; }
      if (l.tie) { ties++; return; }
      var k = COL[l.p] ? l.p : l.p === 'NPSU' ? 'IND' : 'OTH'; n[k] = (n[k] || 0) + 1;
    });
    if (top) n = seats;
    var tc = lv === 'ly' && cty && result(lv, state.year, cty.r), then = tc ? d3.sum(Object.values(tc)) : 0;

    var li = function (c, s, cls) { return '<li><span class="sw ' + (cls || '') + '"' + (c ? ' style="background:' + c + '"' : '') + '></span>' + s + '</li>'; };
    var h = cty ? '<button type="button" class="up" data-act="up">← 返回全國縣市</button><h2>' + esc(cty.r.name) + LEVELS[lv] + '，' + state.year + '</h2><p class="long">' + (then && then !== fs.length ? '當年有' + then + '席，選區範圍與今日不同；地圖以今日的' + fs.length + '個選區對照。' : '共' + fs.length + unit + '。') + '點選' + what + '，看它的選舉歷史。</p><ul>'
      : '<h2>' + LEVELS[lv] + '，' + state.year + '</h2><p class="long">' + (top ? (lv === 'town' ? '顏色代表各縣市多數鄉鎮市長所屬的政黨。點選縣市，看它的各個鄉鎮市。' : '顏色代表各縣市多數席次所屬的政黨。點選縣市，看它的各個選區。') : '點選選區，看它的選舉歷史。' + (lv === 'council' ? '顏色代表各議會最大黨。' : '')) + '</p><ul>';
    ['DPP', 'KMT', 'OTH', 'IND'].forEach(function (k) { if (n[k]) h += li(COL[k], (k === 'OTH' ? '其他政黨' : pname(k)) + ' ' + n[k] + (top ? '席' : '')); });
    if (ties) h += li(TIE, '席次相同的縣市：' + ties + '個');
    if (hatched || (lv === 'ly' && empty)) h += li('', T.hatch, 'hatch');
    else if (empty) h += li(NONE, T.nov);
    h += '</ul><p class="long">' + (lv === 'council' || top ? '淺色：沒有政黨過半' : '淺色：差距小於5個百分點') + (top ? (lv === 'town' ? '。鄉鎮市長共' + d3.sum(Object.values(n)) + '席，含直轄市的山地原住民區長；六都其他區長為官派。' : '。區域立委共' + d3.sum(Object.values(n)) + '席，不含不分區與原住民立委。') : '') + '</p>';
    if (state.year === '2026') h += '<p class="long">' + (lv === 'town' ? '鄉鎮市長由各縣選舉委員會公告，本頁未逐一核對。' : link('https://www.cna.com.tw/news/aipl/202612040238.aspx', '中選會已於2026年12月4日審定公告當選人') + '。' + (lv === 'head' ? '<span class="prov">雲林、花蓮縣長選舉正由法院重新計票。</span>' : '')) + '</p>';
    if (years(lv).indexOf(state.year) > 0) h += '<label><input type="checkbox" id="flip"' + (state.flip ? ' checked' : '') + '>' + (top ? '標示多數政黨改變的縣市' : '標示政黨輪替的選區') + (state.flip ? '：' + flips : '') + '</label>';
    var list = top ? shapes(lv, state.year) : fs;
    h += '<select id="find" aria-label="尋找選區"><option value="">尋找選區</option>' + list.slice().sort(function (a, b) { return a.r.name.localeCompare(b.r.name, 'zh-Hant', { numeric: true }); })
      .map(function (f) { return '<option value="' + f.r.id + '">' + esc(f.r.name) + '</option>'; }).join('') + '</select>';
    var R0 = R[lv][state.year], first = Object.values(R0.areas)[0], one = typeof R0.src === 'string' ? R0.src : R0.src ? R0.src.T1 || R0.src.D2 : first.src;
    h += '<p class="long credit">資料來源：' + link(cecLink(one), T.cec) + '；界線：' + link('https://github.com/dkaoster/taiwan-atlas', '內政部，taiwan-atlas') + '。</p>';
    $('keybox').innerHTML = h;
  }
  function openStory(quick, preserveView) {
    var f = regionOf(state.level, state.seat), st = storyFor(state.level, state.seat) || (state.level === 'recall' ? recallStory(f) : autoStory(state.level, f));
    story = st; active = -1;
    var p = $('panel'); p.hidden = false; p.innerHTML = panelHTML(st); p.setAttribute('aria-label', st.title);
    drawLevel(state.level, state.year, { sel: f.r.id });
    locator(f);
    var i = st.steps.findIndex(function (s) { return s.id === state.step; });
    if (i < 0 && st.auto) i = st.steps.findIndex(function (s) { return s.y === state.year; });
    looking = '';
    if (st.auto && !preserveView) look(state.county ? box(aggCounty(state.county)) : box(f), state.county ? 0.06 : 0.9, quick);
    if (state.step && i >= 0) scrollToStep(i, true); else { p.scrollTop = 0; setStep(st.auto && i >= 0 ? i : 0, true); }
    if (!quick) p.focus({ preventScroll: true });
  }
  function scrollToStep(i, quick) {
    var p = $('panel'), el = p.querySelector('[data-i="' + i + '"]');
    p.scrollTo({ top: el.offsetTop - 60, behavior: quick || calm.matches ? 'auto' : 'smooth' });
    if (quick) setStep(i);
  }
  function setStep(i, still) {
    if (i === active || !story || !story.steps[i]) return;
    active = i;
    var s = story.steps[i], msg = '';
    document.querySelectorAll('.step').forEach(function (e) { e.classList.toggle('on', +e.dataset.i === i); });
    if (s.isRecall) { drawLevel('recall', '2025', { sel: state.seat }); clearDetail(); gTxt.selectAll('*').remove(); msg = '官方資料庫未收錄各鄉鎮市區的罷免結果，故整個選區以單一顏色顯示：顏色越深，不同意罷免的比例越高。'; }
    else if (story.auto) { drawLevel(state.level, s.y, { sel: regionFor(s.y) }); clearDetail(); gTxt.selectAll('*').remove(); } else msg = drawScene(story, s);
    $('sceneCap').innerHTML = '<b>' + esc(story.title) + '</b>' + esc(day(s.date)) + (msg ? '。' + msg : '');
    if (!still) { state.step = s.id; history.replaceState(null, '', hash()); }
  }
  function regionFor(y) { // a county seat can have a different outline before 2010
    var fs = shapes(state.level, y), id = state.seat;
    return fs.some(function (f) { return f.r.id === id; }) ? id : id + '-pre2010';
  }
  function locator(f) {
    var b = box(f), x = (b[0][0] + b[1][0]) / 2, y = (b[0][1] + b[1][1]) / 2, r = Math.max(b[1][0] - b[0][0], b[1][1] - b[0][1], 90) / 2 + 12;
    $('locator').innerHTML = '<svg viewBox="' + [WORLD[0][0] - 20, -20, WORLD[1][0] - WORLD[0][0] + 40, WORLD[1][1] + 40].join(' ') + '" aria-hidden="true"><path d="' + COUNTIES.map(draw).join('') + '" fill="#c9c5bb"/><rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="none" stroke="#111" stroke-width="22"/></svg><span>返回' + (backTo() ? esc(backTo().r.name) : '臺灣地圖') + '</span>';
  }

  // ---------- Events ----------
  function setLevel(k) { var ys = years(k); go({ level: k, year: ys.indexOf(state.year) >= 0 ? state.year : ys[ys.length - 1], seat: null, step: null, county: null }); }
  $('levels').onclick = function (e) { var b = e.target.closest('button'); if (b) setLevel(b.dataset.k); };
  function setYear(y) { // a recall button switches to the recall map; a year button there goes back to the legislature
    if (y.indexOf('recall:') === 0) go({ level: 'recall', year: y.slice(7), seat: null, step: null, county: null }, true);
    else if (state.level === 'recall') go({ level: 'ly', year: y, seat: null, step: null, county: null }, true);
    else go({ year: y }, true);
  }
  $('years').onclick = function (e) { var b = e.target.closest('button'); if (b) setYear(b.dataset.y); };
  [['levels', 'k', setLevel], ['years', 'y', setYear]].forEach(function (c) {
    $(c[0]).onkeydown = function (e) {
      var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      var bs = Array.from(this.querySelectorAll('button')), n = bs[(bs.indexOf(document.activeElement) + d + bs.length) % bs.length];
      e.preventDefault(); c[2](n.dataset[c[1]]);
      this.querySelector('[tabindex="0"]').focus();
    };
  });
  $('keybox').onchange = function (e) {
    if (e.target.id === 'flip') { state.flip = e.target.checked; keybox(drawLevel(state.level, state.year, { flip: state.flip })); $('flip').focus(); }
    if (e.target.id === 'find' && e.target.value) open(regionOf(state.level, e.target.value));
  };
  $('keybox').onclick = function (e) { var b = e.target.closest('[data-act=up]'); if (b) go({ county: null }); };
  $('zoomBtns').onclick = function (e) { var b = e.target.closest('button'); if (b) svg.transition().duration(calm.matches ? 0 : 250).call(zoom.scaleBy, +b.dataset.z); };
  function backTo() { var c = state.county && aggCounty(state.county); return c && inCounty(state.level, c.r.key).length > 1 ? c : null; } // a one-seat county goes straight back to Taiwan
  function home() { go({ seat: null, step: null, county: backTo() ? state.county : null }); $('find').focus({ preventScroll: true }); }
  $('locator').onclick = home;
  addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || document.querySelector('.menu[open]')) return;
    if (state.seat) home(); else if (state.county) go({ county: null });
  });
  $('panel').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act === 'back') home();
    if (b.dataset.act === 'copy') navigator.clipboard.writeText(location.href).then(function () { b.textContent = '已複製'; setTimeout(function () { b.textContent = '複製連結'; }, 1600); });
    if (b.dataset.go) scrollToStep(+b.dataset.go);
  };
  var tick = false;
  $('panel').addEventListener('scroll', function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      tick = false; if (!story) return;
      var p = $('panel'), line = p.scrollTop + p.clientHeight * 0.45, i = -1;
      p.querySelectorAll('.step').forEach(function (e) { if (e.offsetTop <= line) i = +e.dataset.i; });
      if (p.scrollTop + p.clientHeight > p.scrollHeight - 4) i = story.steps.length - 1;
      if (i >= 0) setStep(i);
    });
  });
  var rz, wide = innerWidth; addEventListener('resize', function () { // a phone's address bar changes only the height: leave the reader where they are
    if (innerWidth === wide) return; wide = innerWidth; clearTimeout(rz); rz = setTimeout(function () { render(true); }, 180);
  });

  read(); render(true);
  if (state.seat) $('ts').scrollIntoView(); // a shared link opens on the story
})();
