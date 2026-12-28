/* 臺灣選區誌: the other mayors' seats told in full, in the same form as the Taipei story in js/taiwan-seats-stories.js.
   Each block adds its sources, its story and its reasons (see the headers of js/taiwan-seats-stories.js and -reasons.js).
   Vote counts, dates of elections and the 'how the votes moved' lines come from js/taiwan-seats-results.js. */
(function () {
  'use strict';
  // ---------- 新北市長 ----------
  Object.assign(window.TS_SOURCES, {
    'nt-en97': ['English Wikipedia「1997–98 Taiwanese local elections」', 'https://en.wikipedia.org/wiki/1997–98_Taiwanese_local_elections'],
    'nt-en01': ['English Wikipedia「2001 Taiwanese local elections」', 'https://en.wikipedia.org/wiki/2001_Taiwanese_local_elections'],
    'nt-bt-2001': ['今周刊，2001年9月27日', 'https://www.businesstoday.com.tw/article/category/183027/post/200109270027/'],
    'nt-wiki-lin': ['中文維基百科「林錫耀」條目', 'https://zh.wikipedia.org/wiki/林錫耀'],
    'nt-wiki-su': ['中文維基百科「蘇貞昌」條目', 'https://zh.wikipedia.org/wiki/蘇貞昌'],
    'nt-wiki-chou': ['中文維基百科「周錫瑋」條目', 'https://zh.wikipedia.org/wiki/周錫瑋'],
    'nt-en05': ['English Wikipedia「2005 Taiwanese local elections」', 'https://en.wikipedia.org/wiki/2005_Taiwanese_local_elections'],
    'nt-tt-2005': ['Taipei Times，2005年12月4日', 'https://www.taipeitimes.com/News/taiwan/archives/2005/12/04/2003282913'],
    'nt-newtalk-2010-05': ['新頭殼，2010年5月7日', 'https://newtalk.tw/news/view/2010-05-07/5199'],
    'nt-newtalk-2010-poll': ['新頭殼，2010年10月13日', 'https://newtalk.tw/news/view/2010-10-13/8877'],
    'nt-newtalk-2010-11': ['新頭殼，2010年11月28日', 'https://newtalk.tw/news/view/2010-11-28/10178'],
    'nt-tt-2010': ['Taipei Times，2010年11月28日', 'https://www.taipeitimes.com/News/front/archives/2010/11/28/2003489649'],
    'nt-tt-2010b': ['Taipei Times，2010年11月29日', 'https://www.taipeitimes.com/News/taiwan/archives/2010/11/29/2003489706'],
    'nt-wiki-list': ['中文維基百科「新北市市長」條目', 'https://zh.wikipedia.org/wiki/新北市市長'],
    'nt-pts-yu13': ['公視新聞網，2013年12月4日', 'https://news.pts.org.tw/article/256566'],
    'nt-storm-chu14': ['風傳媒，2014年6月24日', 'https://www.storm.mg/article/32631'],
    'nt-ntu-2014': ['蘇昱安，《朱立倫的危機與轉機—103年新北市長選舉空間分析》，臺灣大學碩士論文，2016年', 'https://tdr.lib.ntu.edu.tw/handle/123456789/51239'],
    'nt-ltn-chuleave': ['自由時報，2015年10月21日', 'https://news.ltn.com.tw/news/politics/breakingnews/1483105'],
    'nt-tvbs-2017': ['TVBS民調中心，2017年12月25日', 'https://news.tvbs.com.tw/politics/841628'],
    'nt-nownews-hou18': ['NOWnews，2018年3月6日', 'https://www.nownews.com/news/2711435'],
    'nt-storm-su18': ['風傳媒，2018年4月16日', 'https://www.storm.mg/article/424975'],
    'nt-pts-2018': ['公視新聞網，2018年11月', 'https://news.pts.org.tw/article/414088'],
    'nt-ltn-2018': ['自由時報，2018年11月', 'https://news.ltn.com.tw/news/politics/breakingnews/2623550'],
    'nt-tvbs-2021': ['TVBS民調中心，2021年8月27日', 'https://news.tvbs.com.tw/politics/1573551'],
    'nt-wiki-2022': ['中文維基百科「2022年中華民國直轄市長及縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2022年中華民國直轄市長及縣市長選舉'],
    'nt-bt-2022': ['今周刊，2022年11月26日', 'https://www.businesstoday.com.tw/article/category/231734/post/202211260025/'],
    'nt-tt-2022': ['Taipei Times，2022年11月27日', 'https://taipeitimes.com/News/taiwan/archives/2022/11/27/2003789685'],
    'nt-storm-hou23': ['風傳媒，2023年9月23日', 'https://www.storm.mg/article/4873579'],
    'nt-mirror-dpp26': ['鏡週刊，2025年11月5日', 'https://www.mirrormedia.mg/story/20251105edi057'],
    'nt-tvbs-kmt26': ['TVBS新聞網，2026年1月13日', 'https://news.tvbs.com.tw/politics/3098830'],
    'nt-newtalk-formosa26': ['新頭殼，2026年1月23日', 'https://newtalk.tw/news/view/2026-01-23/1016408'],
    'nt-tvbs-bw26': ['TVBS新聞網，2026年4月28日', 'https://news.tvbs.com.tw/politics/3189928'],
    'nt-udn-bw26': ['聯合報，2026年4月29日', 'https://udn.com/news/story/124652/9470424'],
    'nt-pts-2026': ['公視新聞網，2026年11月29日', 'https://news.pts.org.tw/article/837818'],
    'nt-udn-tvbs-jul': ['聯合報（TVBS民調），2026年7月', 'https://udn.com/news/story/7323/9657617'],
    'nt-ctwant-era': ['财訊（年代民調），2026年8月28日', 'https://www.ctwant.com/article/495507/'],
    'nt-udn-tvbs-aug': ['聯合報（TVBS民調），2026年9月', 'https://udn.com/news/story/6656/9729229'],
    'nt-ltn-xinmin': ['自由時報，2026年10月13日', 'https://news.ltn.com.tw/news/politics/breakingnews/5604370'],
    'nt-nextapple-dadi': ['壹蘋新聞網，2026年11月5日', 'https://news.nextapple.com/politics/20261105/7340CF3749A79CB106263AAE02C3110C'],
    'nt-nextapple-trs': ['壹蘋新聞網，2026年11月13日', 'https://news.nextapple.com/politics/20261113/8FCE5A5936B2973371CE4208413A24E5']
  });
  window.TS_STORIES['head/new-taipei-city'] = {
    seat: 'newtaipei-mayor',
    county: '新北市',
    title: '新北市長',
    dek: '從民進黨執政16年的臺北縣，到2010年升格後由國民黨連續執政的新北市，這個席位的差距在2026年縮到最小。',
    impact: true,
    eras: [
      ['1997–2010年', '臺北縣縣長（臺北縣為縣，縣長為民選）', ['nt-wiki-list', 'nt-wiki-chou']],
      ['2010年12月25日起', '臺北縣升格為直轄市新北市，縣長改稱市長', ['nt-wiki-list', 'nt-wiki-chou']]],
    pollNames: ['李四川', '蘇巧慧'],
    polls: [
      ['TVBS民調中心（國民黨新北市議會黨團委託）', '2026-07-23', 43.7, 36.8, 'nt-udn-tvbs-jul'],
      ['年代民調中心（問「希望誰當市長」）', '2026-08-26', 32.2, 37.8, 'nt-ctwant-era'],
      ['TVBS民調中心（國民黨新北市議會黨團委託）', '2026-08-30', 39.8, 33.1, 'nt-udn-tvbs-aug'],
      ['畢肯市場研究（信民協會委託）', '2026-10-08', 30, 43.1, 'nt-ltn-xinmin'],
      ['大地民意（鏡新聞委託）', '2026-11-02', 32.8, 47.7, 'nt-nextapple-dadi'],
      ['關鍵調查（台灣研究學會公布）', '2026-11-10', 43.1, 38.4, 'nt-nextapple-trs']],
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '蘇貞昌當選臺北縣長', scene: { vote: '1997' }, blocks: [
        ['fact', '民進黨的蘇貞昌勝出，國民黨提名謝深山。同一天民進黨在25個縣市長席次中拿下13席，據英文維基百科條目，這是民進黨總得票首度超過國民黨。', ['@vote', 'nt-en97']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '蘇貞昌連任', scene: { vote: '2001' }, blocks: [
        ['fact', '蘇貞昌擊敗新黨的王建煊，連任臺北縣長。', ['@vote', 'nt-en01']],
        ['note', '今周刊在選前（9月27日）的專訪式報導中說，蘇貞昌四年任內滿意度居高不下，並提到泛藍陣營整合、對手挑戰態勢明朗；該文以蘇貞昌自述為主，未附民調數字。', ['nt-bt-2001']]], nums: [
        ['calc', '與1997年相比，民進黨多302,837票；投票率由63.51%升至68.07%。', ['@1997', '@vote']]] },
      { id: 'acting-2004', date: '2004-05-20', type: 'office', title: '蘇貞昌離任，林錫耀代理縣長', scene: { outline: true }, blocks: [
        ['fact', '林錫耀自1999年3月起任副縣長，2004年5月20日起代理臺北縣長，至2005年12月20日止。蘇貞昌的維基百科條目列他2004至2005年任總統府秘書長。', ['nt-wiki-lin', 'nt-wiki-su']],
        ['note', '林錫耀條目未說明交接原因，此處不作因果推斷。', ['nt-wiki-lin']]], impact: [] },
      { id: 'party-2005-04', date: '2005-04', type: 'party', title: '周錫瑋由親民黨轉入國民黨', scene: { outline: true }, blocks: [
        ['fact', '周錫瑋原為親民黨籍立委，2005年4月重回國民黨。台北時報指民進黨已在臺北縣執政16年。', ['nt-tt-2005', 'nt-en05']]], impact: [
        ['周錫瑋', 'KMT', 'up', 'view', '台北時報報導的觀察人士', '選後（2005年12月）', '泛藍陣營在這次選舉中整合支持周錫瑋；過去民進黨的勝利來自泛藍分裂。', ['nt-tt-2005']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '周錫瑋當選，國民黨奪回', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨的周錫瑋擊敗民進黨的羅文嘉，12月20日就任。', ['@vote', 'nt-wiki-chou', 'nt-tt-2005']],
        ['note', '時任民進黨主席蘇貞昌曾表示，若民進黨丟掉臺北縣或縣市長席次少於10席，他將下台；選後他辭職。', ['nt-en05']]], nums: [
        ['calc', '與2001年相比，民進黨少76,262票；投票率由68.07%降至66.35%。', ['@2001', '@vote']]] },
      { id: 'chu-primary-2009', date: '2009-11', type: 'party', title: '國民黨內朱立倫與周錫瑋競爭新北提名', scene: { outline: true }, blocks: [
        ['fact', '周錫瑋進入國民黨2010年新北市長初選。維基百科條目說，民調中朱立倫領先，黨內人士勸周退出；周在2009年11月表示不論民調都會參選。', ['nt-wiki-chou']],
        ['note', '同一條目列出他任內的爭議：2008年樂生療養院拆除（他2006年曾說不會強拆）、淡北道路，以及2009年警察樂隊遊行與「陶瓷墓碑」獎座批評。這是維基百科條目的整理，非各事件的民調評估。', ['nt-wiki-chou']]], impact: [] },
      { id: 'nomination-2010', date: '2010-05-07', type: 'party', title: '朱立倫將獲提名，周錫瑋退選', scene: { outline: true }, blocks: [
        ['fact', '5月7日，行政院副院長朱立倫在受訪時說，預期國民黨在5月19日提名他，並承諾若當選會做滿任期、2012年「絕對沒可能」參選。新頭殼報導稱，縣長周錫瑋已宣布退選並表態支持朱立倫；民進黨當時尚未公布人選。', ['nt-newtalk-2010-05']],
        ['note', '維基百科的周錫瑋條目則記載他於2010年7月30日在記者會宣布退出，兩處日期不一致，此處未能查證何者為準。', ['nt-wiki-chou']]], impact: [] },
      { id: 'poll-2010-10', date: '2010-10-08', type: 'poll', title: '十月民調：朱立倫與蔡英文接近', scene: { outline: true }, blocks: [
        ['fact', '台灣公民社委託決策調查公司，於10月7至8日訪問1,075名成人：朱立倫37.9%、蔡英文35.3%，未表態26.8%；報導稱差距在誤差範圍內。', ['nt-newtalk-2010-poll']]], impact: [
        ['朱立倫', 'KMT', 'unclear', 'data', '台灣公民社民調', '10月7至8日', '領先2.6個百分點，在誤差範圍內，未檢驗特定原因。', ['nt-newtalk-2010-poll']]] },
      { id: 'shooting-2010', date: '2010-11-26', type: 'event', title: '選前之夜連勝文遭槍擊', scene: { outline: true }, blocks: [
        ['fact', '投票前一晚，國民黨籍的連勝文在造勢場合遭槍擊。', ['nt-tt-2010', 'nt-newtalk-2010-11']]], impact: [
        ['朱立倫', 'KMT', 'up', 'view', 'Taipei Times報導的觀察人士', '選後（11月28日）', '槍擊案可能使同情選民轉向朱立倫。', ['nt-tt-2010']],
        ['朱立倫', 'KMT', 'up', 'view', '新頭殼記者李加奈', '選後（11月28日）', '報導認為槍擊動員了藍營選民，並舉中和、永和、新店的差距為例（此為記者的推論）。', ['nt-newtalk-2010-11']]] },
      { id: 'election-2010', date: '2010-11-27', type: 'election', vote: '2010', title: '朱立倫當選首任新北市長', scene: { vote: '2010' }, blocks: [
        ['fact', '國民黨的朱立倫擊敗民進黨主席蔡英文，這是蔡英文首次參選公職。', ['@vote', 'nt-tt-2010']]], nums: [
        ['calc', '與2005年相比，國民黨多126,797票，民進黨多206,667票；投票率由66.35%升至71.25%。', ['@2005', '@vote']]] },
      { id: 'upgrade-2010', date: '2010-12-25', type: 'boundary', title: '臺北縣升格為新北市', scene: { outline: true }, blocks: [
        ['fact', '依五都改制，臺北縣於2010年12月25日升格為新北市，朱立倫成為首任市長，周錫瑋任期於前一日結束。', ['nt-wiki-chou', 'nt-wiki-list']]], impact: [] },
      { id: 'primary-2013', date: '2013-12-02', type: 'party', title: '民進黨初選：游錫堃勝出', scene: { outline: true }, blocks: [
        ['fact', '民進黨新北市長初選民調中，游錫堃勝過莊碩漢；莊碩漢說差距不到10%，並承諾輔選。游錫堃說「沒有個人英雄，只有團隊奮戰的力量」。台聯表示另推候選人，國民黨人選當時未定，因朱立倫尚未表態連任。', ['nt-pts-yu13']]], impact: [] },
      { id: 'chu-run-2014', date: '2014-06-24', type: 'party', title: '朱立倫宣布尋求連任', scene: { outline: true }, blocks: [
        ['fact', '6月24日朱立倫在臉書宣布參選連任。民進黨原訂當天與游錫堃的輔選午餐被取消；台聯推林志嘉，主張聯合民調改為各自對上朱立倫，民進黨主張照原協議互比。', ['nt-storm-chu14']],
        ['note', '風傳媒說，分析者認為此舉可能使朱立倫放棄2016年國民黨總統提名。', ['nt-storm-chu14']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '朱立倫連任', scene: { vote: '2014' }, blocks: [
        ['fact', '國民黨的朱立倫擊敗民進黨的游錫堃。', ['@vote', 'nt-storm-chu14', 'nt-pts-yu13']]], nums: [
        ['calc', '與2010年相比，國民黨少156,234票，民進黨少70,126票；投票率由71.25%降至61.65%。', ['@2010', '@vote']]] },
      { id: 'leave-2015', date: '2015-10', type: 'office', title: '朱立倫請假參選總統，侯友宜代理', scene: { outline: true }, blocks: [
        ['fact', '朱立倫在議會總質詢前請假參選總統，由副市長侯友宜代理。', ['nt-ltn-chuleave']]], impact: [
        ['朱立倫', 'KMT', 'down', 'self', '民進黨新北市議會黨團', '10月21日', '指他請假參選是怠忽職守，無心處理八仙塵爆、蘇迪勒風災；黨團揚言送監察院彈劾，並質疑侯友宜代理無權答覆預算與人事。', ['nt-ltn-chuleave']]] },
      { id: 'poll-2017', date: '2017-12-25', type: 'poll', title: '就任三年：朱立倫滿意度45%', scene: { outline: true }, blocks: [
        ['fact', 'TVBS於2017年10月16日至12月21日訪問五都，朱立倫施政滿意度45%、居五位市長第四，與前一年46%相近，不滿意20%。', ['nt-tvbs-2017']]], impact: [] },
      { id: 'hou-resign-2018', date: '2018-02-28', type: 'office', title: '侯友宜辭副市長爭取提名', scene: { outline: true }, blocks: [
        ['fact', '侯友宜於2月28日宣布辭去副市長，爭取國民黨新北市長提名；3月6日出席最後一次市政會議。被問到是否由朱立倫請他出馬，他未表示是。', ['nt-nownews-hou18']]], impact: [] },
      { id: 'su-draft-2018', date: '2018-04', type: 'party', title: '民進黨徵召蘇貞昌回鍋', scene: { outline: true }, blocks: [
        ['fact', '民進黨勸退蘇系立委吳秉叡，徵召前縣長蘇貞昌參選。風傳媒說，黨內認為他熟悉新北、有知名度，是對抗侯友宜的最強人選。', ['nt-storm-su18']],
        ['note', '同篇報導指出，游錫堃系統的議員候選人在黨內初選民調中表現較佳，黨內有人擔心蘇的光環褪色、游系不滿。這些是匿名黨內人士與議員參選人的看法。', ['nt-storm-su18']]], impact: [
        ['蘇貞昌', 'DPP', 'mixed', 'view', '風傳媒報導的民進黨人士', '2018年4月16日', '一方面被視為最強人選、令黨內鬆一口氣；另一方面游系不滿，議員參選人擔心他的光環已淡。', ['nt-storm-su18']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '侯友宜當選', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨的侯友宜擊敗民進黨的蘇貞昌，接任任滿的朱立倫。', ['@vote', 'nt-pts-2018']]], nums: [
        ['calc', '與2014年相比，國民黨多205,828票，民進黨少61,082票；投票率由61.65%升至64%。', ['@2014', '@vote']]] },
      { id: 'poll-2021', date: '2021-08-27', type: 'poll', title: '疫情期間侯友宜滿意度居六都之首', scene: { outline: true }, blocks: [
        ['fact', 'TVBS於2021年8月2至25日調查，侯友宜施政滿意度79%、不滿意5%，居六都市長第一。', ['nt-tvbs-2021']]], impact: [] },
      { id: 'nominations-2022', date: '2022-07-10', type: 'party', title: '2022年兩黨提名', scene: { outline: true }, blocks: [
        ['fact', '民進黨於7月10日提名前交通部長林佳龍；國民黨於7月22日提名現任市長侯友宜。維基百科條目稱新北選民結構藍大於綠，中間選民約兩成五。', ['nt-wiki-2022']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '侯友宜連任', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨的侯友宜擊敗民進黨的林佳龍，連任市長。', ['@vote', 'nt-tt-2022', 'nt-bt-2022']]], nums: [
        ['calc', '與2018年相比，國民黨少12,575票，民進黨少179,716票；投票率由64%降至56.6%。', ['@2018', '@vote']]] },
      { id: 'hou-leave-2023', date: '2023-09-23', type: 'office', title: '侯友宜請假參選總統，劉和然代理', scene: { outline: true }, blocks: [
        ['fact', '侯友宜自9月23日起請假至年底，投入2024年總統選舉，由副市長劉和然代理，並報行政院核備。市議會施政報告與總質詢改由代理市長進行。', ['nt-storm-hou23']]], impact: [] },
      { id: 'dpp-2026', date: '2025-11-05', type: 'party', title: '民進黨徵召蘇巧慧', scene: { outline: true }, blocks: [
        ['fact', '民進黨選對會於2025年11月5日決議由立委蘇巧慧代表參選，之後送中執會確認。報導提到她的學歷、三屆立委資歷，以及首次參選時在藍營有利的選區擊敗國民黨現任立委。', ['nt-mirror-dpp26']]], impact: [] },
      { id: 'kmt-2026', date: '2026-01-13', type: 'party', title: '國民黨在李四川與劉和然之間協調', scene: { outline: true }, blocks: [
        ['fact', '1月13日國民黨主席鄭麗文說，新北提名協調「非常順利」，希望農曆年前定案。報導指國民黨最看好台北市副市長李四川，新北副市長劉和然也想爭取。', ['nt-tvbs-kmt26']],
        ['fact', '美麗島電子報於1月19至21日訪問1,070人：若藍白整合，李四川45.8%、蘇巧慧36.0%；若民眾黨黃國昌也參選的三方競爭，則李四川34.2%、蘇巧慧32.7%、黃國昌15.4%。民調主席吳子嘉指出，41.1%受訪者支持「換黨做做看」，34.0%支持國民黨繼續執政，侯友宜施政評價為68.7%。', ['nt-newtalk-formosa26']]], impact: [
        ['李四川', 'KMT', 'up', 'data', '美麗島電子報民調', '1月19至21日調查1,070人', '藍白整合時領先約10個百分點，三方競爭時只領先1.5個百分點。', ['nt-newtalk-formosa26']]] },
      { id: 'blue-white-2026', date: '2026-04-28', type: 'party', title: '藍白合民調：李四川勝出', scene: { outline: true }, blocks: [
        ['fact', '4月28日國民黨與民眾黨公布共推民調，雙方各委託一家公司、以手機市話七比三、五天電話訪問，各約1,200份。A民調：李四川34.0%對蘇巧慧28.5%，黃國昌28.1%對蘇巧慧31.3%；B民調：李四川36.3%對蘇巧慧24.5%，黃國昌28.3%對蘇巧慧26.7%。', ['nt-tvbs-bw26', 'nt-udn-bw26']],
        ['fact', '黃國昌落敗後表示會全力輔選；李四川承諾納入黃國昌政策、協助民眾黨議員參選人，並以「人才共治」延攬民眾黨人才。', ['nt-udn-bw26']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '李四川當選，國民黨續守新北', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨提名的前台北市副市長李四川擊敗民進黨立委蘇巧慧，接替任滿的侯友宜；公視報導稱這是國民黨在新北超過20年的執政。', ['@vote', 'nt-pts-2026']]], nums: [
        ['calc', '與2022年相比，國民黨少32,000票，民進黨多361,654票；投票率由56.6%升至64.31%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'newtaipei-mayor/election-1997': { facts: [
      ['英文維基百科條目稱，這次選舉被視為對李登輝總統的「信任投票」，民進黨在25個縣市長席次中拿下13席。這是對選舉意義的描述，不是對勝負的解釋。', ['nt-en97']]], why: [] },
    'newtaipei-mayor/election-2001': { why: [
      ['W', 'view', '今周刊', '選前專訪式報導（2001年9月27日）', '記者描述蘇貞昌任內滿意度居高不下；該文以蘇貞昌自述為主，未附民調。', ['nt-bt-2001']]] },
    'newtaipei-mayor/election-2005': { facts: [
      ['英文維基百科條目指出，民進黨在臺北縣與宜蘭縣的候選人被捲入買票指控，羅文嘉受相關指控困擾。', ['nt-en05']]], why: [
      ['W', 'view', 'Taipei Times報導的觀察人士', '選後報導（2005年12月4日）', '周錫瑋在投票前兩天指控羅文嘉付錢找人參加造勢，被視為爭取中間選民的轉折點；報導同時說這項指控可能完全是捏造。', ['nt-tt-2005']],
      ['W', 'view', 'Taipei Times', '選後報導', '泛藍陣營整合支持周錫瑋，過去民進黨的勝利來自泛藍分裂；周的勝利也與馬英九主席聲望上升有關，馬曾表示若國民黨未贏過半席次將辭職。', ['nt-tt-2005']]] },
    'newtaipei-mayor/election-2010': { facts: [
      ['朱立倫曾任行政院副院長，Taipei Times稱他需克服前任周錫瑋的低聲望。', ['nt-tt-2010']]], why: [
      ['W', 'view', 'Taipei Times', '選後報導（11月28日）', '朱立倫以大量施政承諾和中央與地方經歷參選；選民似乎認同他升級該地區交通系統的政策；選前最後一個月他的領先縮小，他批評蔡英文以此役作為2012年總統選舉跳板。', ['nt-tt-2010']],
      ['W', 'view', '新頭殼記者李加奈', '選後報導（11月28日）', '朱立倫遷戶籍至三重並跑市場巷弄、以積木與網路貼近年輕人、主打「三環三線」捷運；報導也認為連勝文遭槍擊動員了藍營選民。', ['nt-newtalk-2010-11']],
      ['L', 'view', '台灣智庫研究員賴怡忠', '選後評論（11月29日）', '民進黨候選人比不上國民黨的整體陣容；報導引述的分析也說民進黨需重新評估其在無黨派選民中的聲望，他們多數沒有支持蔡英文。這是對北臺灣（新北、臺北、臺中）選情的說法。', ['nt-tt-2010b']]] },
    'newtaipei-mayor/election-2014': { facts: [
      ['蘇昱安的碩士論文以1,032個里分析，發現與2010年相比，首投族較多、所得與教育程度較高的里，朱立倫得票較低；藍營選民投票率下降也使其得票退步，作者推測是對選情過於自信。', ['nt-ntu-2014']]], why: [
      ['W', 'data', '蘇昱安（臺灣大學碩士論文）', '2014年新北市1,032個里的空間迴歸分析', '公部門就業者較多的里，朱立倫的支持沒有動搖；他首任任內的施政表現對得票沒有顯著影響。', ['nt-ntu-2014']]] },
    'newtaipei-mayor/election-2018': { facts: [
      ['公視報導稱侯友宜任副市長七年多。', ['nt-pts-2018']]], why: [
      ['W', 'self', '侯友宜、朱立倫', '勝選當晚談話', '侯友宜說他延續朱立倫留下的建設，並稱正向競選方式贏得勝利；朱立倫說結果反映選民認同八年市府團隊。', ['nt-ltn-2018']],
      ['W', 'view', '公視新聞網報導', '選後報導（2018年11月）', '報導將勝選歸因於侯友宜擔任副市長期間的基層經營，並提到托育等民生政策。', ['nt-pts-2018']],
      ['L', 'self', '蘇貞昌', '敗選談話', '承認敗選，說民進黨在這次地方選舉遭受嚴重挫折，應好好檢討。', ['nt-pts-2018']]] },
    'newtaipei-mayor/election-2022': { why: [
      ['W', 'view', '今周刊', '選後分析（2022年11月26日）', '侯友宜任副市長八年、市長四年，身段柔軟、藍綠通吃，長期基層經營；民進黨遲遲提不出人選，林佳龍與新北淵源淺。', ['nt-bt-2022']],
      ['L', 'self', '林佳龍', '敗選談話', '他說民進黨未鼓勵支持者出門投票，投票率創新北新低，是對民進黨的警訊。', ['nt-tt-2022']]] },
    'newtaipei-mayor/election-2026': { facts: [
      ['公視報導指民進黨提名的蘇巧慧為立委、前縣長蘇貞昌之女。', ['nt-pts-2026']]], why: [
      ['W', 'view', '公視新聞網報導', '選後報導（2026年11月29日）', '國民黨在新北執政超過20年；李四川靠組織動員穩住，蘇巧慧未能在最後縮小差距。', ['nt-pts-2026']]] }
  });
  // ---------- 桃園市長 ----------
  Object.assign(window.TS_SOURCES, {
    'ty-wiki-mayor': ['維基百科條目「Mayor of Taoyuan」', 'https://en.wikipedia.org/wiki/Mayor_of_Taoyuan'],
    'ty-wiki-lu': ['維基百科條目「Annette Lu」', 'https://en.wikipedia.org/wiki/Annette_Lu'],
    'ty-wiki-lu-zh': ['維基百科條目「呂秀蓮」', 'https://zh.wikipedia.org/wiki/呂秀蓮'],
    'ty-wiki-liu': ['維基百科條目「劉邦友」', 'https://zh.wikipedia.org/wiki/劉邦友'],
    'ty-wiki-hsu': ['維基百科條目「許應深」', 'https://zh.wikipedia.org/wiki/許應深'],
    'ty-wiki-1997': ['維基百科條目「1997年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'ty-wiki-2009': ['維基百科條目「2009年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2009年中華民國縣市長選舉'],
    'ty-tdc-9703': ['Taiwan Documents Project（taiwandc.org）轉載新聞，1997年3月', 'https://taiwandc.org/nws-9703.htm'],
    'ty-nccu-liu': ['政治大學圖書館館藏：劉義周〈回顧型投票：1997年桃園縣長補選的回顧〉，2007年5月', 'https://ah.lib.nccu.edu.tw/handle/140.119/45451?mode=full'],
    'ty-tdc-9728': ['Taiwan Documents Project（taiwandc.org），1997年11月29日', 'https://www.taiwandc.org/nws-9728.htm'],
    'ty-tdc-comm78': ['Taiwan Communiqué第78期，1997年12月', 'https://taiwandc.org/twcom/78-no1.htm'],
    'ty-tt-2001-pre': ['臺北時報，2001年11月13日', 'https://www.taipeitimes.com/News/local/archives/2001/11/13/0000111312'],
    'ty-tt-2001-post': ['臺北時報，2001年12月2日', 'https://www.taipeitimes.com/News/special/archives/2001/12/02/0000114126'],
    'ty-tt-2001-inaug': ['臺北時報，2001年12月21日', 'https://www.taipeitimes.com/News/local/archives/2001/12/21/0000116704'],
    'ty-tt-2005-vcd': ['臺北時報，2005年12月1日', 'https://www.taipeitimes.com/News/taiwan/archives/2005/12/01/2003282464'],
    'ty-tt-2005-post': ['臺北時報，2005年12月4日', 'https://www.taipeitimes.com/News/front/archives/2005/12/04/2003282889'],
    'ty-ait-2005': ['美國在台協會電報（Scoop 轉載），2005年10月12日', 'https://m.scoop.co.nz/stories/WL0510/S00872/cablegate-taiwans-december-election-reference-guide.htm'],
    'ty-tt-2007': ['臺北時報，2007年10月27日', 'https://www.taipeitimes.com/News/taiwan/archives/2007/10/27/2003384947'],
    'ty-tt-2009-profile': ['臺北時報，2009年9月9日', 'https://www.taipeitimes.com/News/taiwan/archives/2009/09/09/2003453131'],
    'ty-tt-2009-dpp': ['臺北時報，2009年10月6日', 'https://taipeitimes.com/News/taiwan/archives/2009/10/06/2003455301'],
    'ty-tt-2009-result': ['臺北時報，2009年12月6日', 'https://www.taipeitimes.com/News/taiwan/archives/2009/12/06/2003460286'],
    'ty-tt-2009-ed': ['臺北時報，2009年12月10日', 'https://www.taipeitimes.com/News/editorials/archives/2009/12/10/2003460603'],
    'ty-tt-2012': ['臺北時報，2012年12月12日', 'https://www.taipeitimes.com/News/taiwan/archives/2012/12/12/2003549972'],
    'ty-tt-2013': ['臺北時報，2013年11月14日', 'https://www.taipeitimes.com/News/taiwan/archives/2013/11/14/2003576849'],
    'ty-pts-2013': ['公視新聞網，2013年1月4日', 'https://news.pts.org.tw/article/230063'],
    'ty-moi-2013': ['內政部新聞稿，2013年1月3日', 'https://www.moi.gov.tw/News_Content.aspx?n=11421&s=138586'],
    'ty-newtalk-2014': ['新頭殼，2014年6月3日', 'https://newtalk.tw/news/view/2014-06-03/47921'],
    'ty-tvbs-2014': ['TVBS新聞網，2014年9月23日', 'https://news.tvbs.com.tw/life/547654'],
    'ty-tt-2014': ['臺北時報，2014年11月30日', 'https://www.taipeitimes.com/News/taiwan/archives/2014/11/30/2003605634'],
    'ty-tt-2014-ed': ['臺北時報社論，2014年11月30日', 'https://www.taipeitimes.com/News/editorials/archives/2014/11/30/2003605606'],
    'ty-cnyes-2014': ['鉅亨網，2014年12月3日', 'https://news.cnyes.com/news/id/1338227'],
    'ty-storm-2015': ['風傳媒，2015年1月8日', 'https://www.storm.mg/article/39601'],
    'ty-pts-2018-primary': ['公視新聞網，2018年3月28日', 'https://news.pts.org.tw/article/389616'],
    'ty-pts-2018-yang': ['公視新聞網，2018年8月18日', 'https://news.pts.org.tw/article/403486'],
    'ty-tvbs-2018': ['TVBS新聞網，2018年9月17日', 'https://news.tvbs.com.tw/politics/993988'],
    'ty-cna-2018': ['中央社，2018年11月25日', 'https://www.cna.com.tw/news/aloc/201811250173.aspx?topic=1290'],
    'ty-tvbs-2017': ['TVBS新聞網，2017年12月25日', 'https://news.tvbs.com.tw/politics/841628'],
    'ty-storm-2019': ['風傳媒，2019年8月27日', 'https://www.storm.mg/article/1636370'],
    'ty-ettoday-2021': ['ETtoday新聞雲，2021年12月18日', 'https://www.ettoday.net/news/20211218/2149535.htm'],
    'ty-tvbs-2022-nom': ['TVBS新聞網，2022年5月18日', 'https://news.tvbs.com.tw/politics/1795341'],
    'ty-storm-2022-nom': ['風傳媒，2022年5月19日', 'https://www.storm.mg/article/4339261'],
    'ty-tvbs-2022-lin': ['TVBS新聞網，2022年8月12日', 'https://news.tvbs.com.tw/politics/1875547'],
    'ty-pts-2022-lin': ['公視新聞網，2022年8月13日', 'https://news.pts.org.tw/article/594941'],
    'ty-pts-2022': ['公視新聞網，2022年11月26日', 'https://news.pts.org.tw/article/611250'],
    'ty-tvbs-2022': ['TVBS新聞網，2022年11月26日', 'https://news.tvbs.com.tw/politics/1969128'],
    'ty-pts-2024': ['公視新聞網，2024年7月11日', 'https://news.pts.org.tw/article/704407'],
    'ty-cna-2024': ['中央社，2024年7月11日', 'https://www.cna.com.tw/news/aall/202407110337.aspx'],
    'ty-tvbs-2024-sat': ['TVBS新聞網，2024年12月11日', 'https://news.tvbs.com.tw/politics/2714672'],
    'ty-storm-2025-poll': ['風傳媒轉載TVBS民調，2025年1月18日', 'https://www.storm.mg/article/5311411'],
    'ty-pts-2025': ['公視新聞網，2025年7月26日', 'https://news.pts.org.tw/article/762705'],
    'ty-udn-huang': ['聯合新聞網，2026年4月15日', 'https://udn.com/news/story/124652/9443418'],
    'ty-cna-longke': ['中央社，2026年5月4日', 'https://www.cna.com.tw/news/afe/202605040158.aspx'],
    'ty-udn-kmt': ['聯合新聞網，2026年7月22日', 'https://udn.com/news/story/124652/9644053'],
    'ty-ltn-debate': ['自由時報，2026年9月21日', 'https://news.ltn.com.tw/news/Taoyuan/breakingnews/5581412'],
    'ty-ltn-debate2': ['自由時報，2026年10月11日', 'https://news.ltn.com.tw/news/politics/breakingnews/5602431'],
    'ty-ltn-poll-sep': ['自由時報，2026年9月22日', 'https://news.ltn.com.tw/news/politics/breakingnews/5582112'],
    'ty-ettoday-poll': ['ETtoday新聞雲，2026年11月4日', 'https://www.ettoday.net/news/20261104/3265740.htm'],
    'ty-ltn-poll-era': ['自由時報，2026年11月6日', 'https://news.ltn.com.tw/news/politics/breakingnews/5631183'],
    'ty-ltn-poll-xinmin': ['自由時報，2026年11月10日', 'https://news.ltn.com.tw/news/politics/breakingnews/5635283'],
    'ty-bt-poll': ['今周刊，2026年11月10日', 'https://www.businesstoday.com.tw/article/category/183027/post/202611100012/'],
    'ty-udn-pond1': ['聯合新聞網，2026年11月19日', 'https://udn.com/news/story/6656/9887993'],
    'ty-udn-pond2': ['聯合新聞網，2026年11月23日', 'https://udn.com/news/story/6656/9896993'],
    'ty-cna-2026': ['中央社，2026年11月28日', 'https://cna.com.tw/news/aipl/202611280150.aspx'],
    'ty-wj-2026': ['世界日報，2026年11月29日', 'https://www.worldjournal.com/wj/story/121218/9908911'],
    'ty-bt-2026': ['今周刊，2026年11月29日', 'https://www.businesstoday.com.tw/article/category/183027/post/202611280019/']
  });
  window.TS_STORIES['head/taoyuan-city'] = {
    seat: 'taoyuan-mayor',
    county: '桃園市',
    title: '桃園市長',
    dek: '桃園從1997年起在民進黨與國民黨之間四度輪替，2014年縣改制為直轄市後，由鄭文燦與張善政先後擔任市長。',
    impact: true,
    eras: [
      ['1997–2014年', '桃園縣長（縣制；1997年3月補選後至2014年12月24日）', ['ty-wiki-mayor']],
      ['2014年12月25日起', '桃園市長（桃園縣改制為直轄市，轄區不變）', ['ty-pts-2013', 'ty-moi-2013', 'ty-wiki-mayor']]],
    pollNames: ['張善政', '黃世杰'],
    polls: [
      ['新台灣國策智庫', '2026-09-17', 47, 25.9, 'ty-ltn-poll-sep'],
      ['ETtoday民調雲（會員網路問卷）', '2026-11-01', 47.4, 36, 'ty-ettoday-poll'],
      ['年代民調中心', '2026-11-04', 35, 28, 'ty-ltn-poll-era'],
      ['信民協會（戴立安設計）', '2026-11-06', 36.9, 32.8, 'ty-ltn-poll-xinmin']],
    steps: [
      { id: 'by-election-1997', date: '1997-03-15', type: 'by', title: '劉邦友遇害後縣長補選', scene: { outline: true }, blocks: [
        ['fact', '國民黨籍桃園縣長劉邦友於1996年11月21日在縣長官邸遭槍擊身亡；其後由國民黨籍省議員廖本洋代理縣長，至1997年3月28日。', ['ty-wiki-liu', 'ty-wiki-mayor']],
        ['fact', '1997年3月15日補選，民進黨的呂秀蓮當選，對手是國民黨提名、時任中壢市長的方力脩；呂秀蓮3月28日上任。中選會資料庫未收錄這次補選的票數。', ['ty-tdc-9703', 'ty-wiki-lu-zh']],
        ['note', '美聯社報導（由taiwandc.org轉載）指出，這場勝選使反對黨執政縣市的人口超過全島一半。', ['ty-tdc-9703']],
        ['note', '臺北大學劉義周2007年有一篇以「回顧型投票」為題檢討此次補選的研討會論文；本站取得的館藏頁面沒有摘要與全文，無法核實其結論。', ['ty-nccu-liu']]], impact: [] },
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '呂秀蓮連任', scene: { vote: '1997' }, blocks: [
        ['fact', '民進黨籍的現任縣長呂秀蓮在全國縣市長選舉中當選任期四年的縣長，對手為國民黨的陳根德。', ['@vote', 'ty-wiki-1997', 'ty-tdc-9728']],
        ['fact', '國民黨主席李登輝11月27日到桃園為陳根德助選。', ['ty-wiki-1997']],
        ['fact', '據Taiwan Communiqué，全國23個縣市首長中，民進黨由6席增為12席。', ['ty-tdc-9728', 'ty-tdc-comm78']]], impact: [] },
      { id: 'lu-vice-president-2000', date: '2000-05-20', type: 'office', title: '呂秀蓮就任副總統，縣長由許應深代理', scene: { outline: true }, blocks: [
        ['fact', '呂秀蓮於2000年3月18日當選副總統，並在5月20日離開縣長職務。', ['ty-wiki-lu']],
        ['fact', '民進黨籍的許應深自2000年5月20日起代理縣長，至2001年12月20日由朱立倫接任。維基百科的縣長列表註記他由行政院指定代理。', ['ty-wiki-hsu', 'ty-wiki-mayor']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '朱立倫收復桃園', scene: { vote: '2001' }, blocks: [
        ['fact', '國民黨的朱立倫擊敗民進黨的彭紹瑾。', ['@vote', 'ty-tt-2001-post']],
        ['fact', '代理縣長許應深未獲民進黨提名；《臺北時報》選前報導稱他的施政滿意度約35%。', ['ty-tt-2001-pre']],
        ['fact', '朱立倫於12月20日就任，表示優先處理交通、治安與財政困難。', ['ty-tt-2001-inaug']]], impact: [], nums: [
        ['calc', '與1997年相比，國民黨多154,834票，民進黨少21,932票；投票率由65.55%升至68.32%。', ['@1997', '@vote']]] },
      { id: 'cheng-vcd-2005', date: '2005-11-30', type: 'event', title: '鄭寶清遭傳訊後絕食', scene: { outline: true }, blocks: [
        ['fact', '民進黨縣長候選人鄭寶清因一張據報導含有誹謗朱立倫內容的VCD，被縣檢察官傳訊，隨後絕食約26小時，與檢察總長吳英昭談話後停止。他指控縣檢察署發言人違反選罷法，並指檢察官偏頗、與朱立倫串通；副總統呂秀蓮批評在投票前幾天傳訊並無必要。《臺北時報》未載朱立倫的回應。', ['ty-tt-2005-vcd']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '朱立倫連任', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨籍現任縣長朱立倫連任，對手為民進黨的鄭寶清。', ['@vote', 'ty-tt-2005-post', 'ty-tt-2009-result']],
        ['fact', '國民黨在全國23個縣市首長中贏得14席，民進黨6席。', ['ty-tt-2005-post']]], impact: [], nums: [
        ['calc', '與2001年相比，國民黨多47,152票，民進黨少45,603票；投票率由68.32%降至61.77%。', ['@2001', '@vote']]] },
      { id: 'air-city-2007', date: '2007-10-26', type: 'policy', title: '朱立倫提出航空城特別條例', scene: { outline: true }, blocks: [
        ['fact', '朱立倫在立法院召開記者會，提出將桃園國際機場發展為「航空城」的構想，需制定特別條例；他估計可帶來1.2兆元投資、8萬個工作機會；113位來自四大政黨的立委連署支持。', ['ty-tt-2007']],
        ['note', '《臺北時報》報導未載有組織的反對聲音；朱立倫表示希望即使在選舉年也能審議通過。', ['ty-tt-2007']]], impact: [] },
      { id: 'chu-vice-premier-2009', date: '2009-09-07', type: 'office', title: '朱立倫出任行政院副院長', scene: { outline: true }, blocks: [
        ['fact', '朱立倫於9月7日獲任命為行政院副院長，並向桃園民眾致歉，表示無法在任期屆滿前留任。', ['ty-tt-2009-profile']],
        ['fact', '維基百科的縣長列表載明，國民黨籍副縣長黃敏恭自2009年9月10日起代理縣長，至12月20日。', ['ty-wiki-mayor']]], impact: [] },
      { id: 'dpp-cheng-2009', date: '2009-10-05', type: 'party', title: '民進黨提名鄭文燦', scene: { outline: true }, blocks: [
        ['fact', '民進黨發言人趙天麟10月5日表示，前黨發言人鄭文燦將代表民進黨參選桃園縣長，並說黨主席蔡英文將於次日中常會正式宣布。', ['ty-tt-2009-dpp']],
        ['note', '維基百科條目稱，鄭文燦在彭添富婉拒、與曾忠義協商破局後，於登記截止前才獲提名；國民黨的吳志揚8月在黨內初選勝過曾忠義。', ['ty-wiki-2009']]], impact: [
        ['鄭文燦', 'DPP', 'down', 'view', '維基百科條目', '2009年縣市長選舉條目', '條目寫道，民進黨競選起步較慢，鄭文燦較晚獲提名使他在民調中落後，最後只以「少數的差距」落敗。', ['ty-wiki-2009']]] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '吳志揚當選', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨籍立委吳志揚擊敗民進黨的鄭文燦，成為第16任桃園縣長；其父吳伯雄與祖父吳鴻麟都曾任桃園縣長。', ['@vote', 'ty-tt-2009-result']]], impact: [], nums: [
        ['calc', '與2005年相比，國民黨少92,742票，民進黨多38,713票；投票率由61.77%降至53.73%。', ['@2005', '@vote']]] },
      { id: 'aerotropolis-2012', date: '2012-12-11', type: 'policy', title: '航空城核定與徵收爭議', scene: { outline: true }, blocks: [
        ['fact', '行政院核定總投資約4630億元的桃園航空城計畫，範圍涵蓋大園、蘆竹20個村；居民擔心被迫遷移、失去農地。縣府城鄉發展局長吳啟民表示，若居民要求合理，縣府會向中央爭取。', ['ty-tt-2012']],
        ['fact', '2013年11月，一名大園的83歲居民飲用劇毒除草劑身亡，家屬指他因土地被徵收而羞愧，並公開反對強制徵收；吳啟民表示遺憾，承認規劃可能有疏漏。', ['ty-tt-2013']]], impact: [] },
      { id: 'bade-housing-2014', date: '2014-06-02', type: 'event', title: '副縣長葉世文涉八德合宜宅案', scene: { outline: true }, blocks: [
        ['fact', '副縣長葉世文因涉嫌在八德合宜住宅案收受遠雄建設賄款被羈押。縣長吳志揚6月2日宣布調離縣府一級主管，並公開道歉；民進黨候選人鄭文燦批評這是切割責任而非還原真相，要求完整司法調查。', ['ty-newtalk-2014', 'ty-tvbs-2014']]], impact: [
        ['吳志揚', 'KMT', 'mixed', 'view', 'TVBS民意調查中心', '6月初與9月17–18日兩次電話調查（9月871人），TVBS據此推論', '6月初（案發後）吳志揚42%、鄭文燦34%；9月吳志揚46%、鄭文燦29%，差距由8點擴大至17點；吳志揚施政滿意度47%，較6月上升5點。調查未直接詢問葉案的影響。', ['ty-tvbs-2014']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '鄭文燦當選，吳志揚失去連任', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨的鄭文燦擊敗國民黨籍現任縣長吳志揚，成為桃園升格後的首任市長。《臺北時報》指出，桃園縣12位縣長中有11位是國民黨籍，吳志揚的祖父、父親與他本人皆曾任縣長。', ['@vote', 'ty-tt-2014']]], impact: [], nums: [
        ['calc', '與2009年相比，國民黨多66,896票，民進黨多145,736票；投票率由53.73%升至62.73%。', ['@2009', '@vote']]] },
      { id: 'upgrade-2014', date: '2014-12-25', type: 'boundary', title: '桃園縣改制為直轄市', scene: { outline: true }, blocks: [
        ['fact', '行政院2013年1月3日通過桃園縣改制直轄市案，改制日訂為2014年12月25日；政府說明要帶動桃竹苗區域、推動航空城等重大建設。時任縣長吳志揚稱升格是長期受縣制限制的桃園的機會；報導也指出中央補助款增加幅度尚不確定。', ['ty-pts-2013', 'ty-moi-2013']],
        ['fact', '12月25日起桃園縣改制為直轄市，鄭文燦為首任市長。', ['ty-tt-2014', 'ty-wiki-mayor']]], impact: [] },
      { id: 'aerotropolis-reversal-2015', date: '2015-01-06', type: 'policy', title: '航空城立場被指前後不一', scene: { outline: true }, blocks: [
        ['fact', '鄭文燦當選後曾表示航空城土地徵收將大幅修正並納入公民參與；《風傳媒》報導他選前說過可能「砍掉重練」。1月6日他在市府專案報告中說計畫已核定、不能再調整；1月8日民間團體赴行政院外陳情並召開記者會，要求他兌現競選承諾。鄭文燦當天表示，航空城是立法院通過設置條例、行政院核定的主計畫；只要不影響主計畫，不願搬遷者不會被強制徵收。', ['ty-cnyes-2014', 'ty-storm-2015']]], impact: [
        ['鄭文燦', 'DPP', 'down', 'view', '台灣人權促進會與航空城居民等民間團體', '2015年1月8日抗議', '團體指他上任前後說法不一，稱其轉變「根本人格分裂」。', ['ty-storm-2015']]] },
      { id: 'kmt-primary-2018', date: '2018-03-28', type: 'party', title: '國民黨初選陳學聖出線', scene: { outline: true }, blocks: [
        ['fact', '國民黨桃園市黨部3月28日公布黨內初選民調結果，陳學聖出線，將挑戰現任市長鄭文燦；參選人楊麗環稱民調不公，要求重做，並離席。', ['ty-pts-2018-primary']]], impact: [] },
      { id: 'yang-independent-2018', date: '2018-08-18', type: 'party', title: '楊麗環退黨參選', scene: { outline: true }, blocks: [
        ['fact', '前國民黨立委楊麗環8月18日宣布退黨，並將以無黨籍參選桃園市長。馬英九當天與陳學聖同台，說她若參選對國民黨是重大打擊；黨主席吳敦義表示尊重初選民調結果。', ['ty-pts-2018-yang']],
        ['fact', 'TVBS民調中心9月9–10日調查801人：鄭文燦54%、陳學聖17%、楊麗環6%，24%未決定；兩個月前相比，鄭文燦下降2點、陳學聖下降3點。', ['ty-tvbs-2018']]], impact: [
        ['陳學聖', 'KMT', 'down', 'self', '馬英九', '2018年8月18日公開表示', '馬英九說楊麗環脫黨參選對國民黨是一大打擊。', ['ty-pts-2018-yang']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '鄭文燦連任', scene: { vote: '2018' }, blocks: [
        ['fact', '民進黨籍現任市長鄭文燦連任，對手是國民黨的陳學聖與退黨參選的無黨籍楊麗環。', ['@vote', 'ty-cna-2018']]], impact: [], nums: [
        ['calc', '與2014年相比，國民黨少55,899票，民進黨多59,916票；投票率由62.73%降至60.63%。', ['@2014', '@vote']]] },
      { id: 'satisfaction-2019', date: '2019-08-23', type: 'poll', title: '鄭文燦施政滿意度居六都之首', scene: { outline: true }, blocks: [
        ['fact', '《美麗島電子報》8月21–23日以電話訪問1,080名桃園市民，鄭文燦施政滿意度79.3%，在該輪調查的六位直轄市長中最高；泛藍支持者中有62.8%表示滿意。', ['ty-storm-2019']],
        ['note', '先前TVBS民調中心2017年10至12月的調查，鄭文燦上任三年的滿意度65%，在直轄市長中排名第一。', ['ty-tvbs-2017']]], impact: [
        ['鄭文燦', 'DPP', 'up', 'data', '美麗島電子報', '2019年8月21–23日，1,080人', '施政滿意度79.3%，信任度76.8%；泛藍支持者62.8%表示滿意。', ['ty-storm-2019']]] },
      { id: 'algal-reef-2021', date: '2021-12-18', type: 'policy', title: '藻礁公投與三接', scene: { outline: true }, blocks: [
        ['fact', '12月18日四項公投均未通過，其中第20案「珍愛藻礁」涉及中油第三天然氣接收站（三接）遷移。', ['ty-ettoday-2021']],
        ['fact', '鄭文燦在臉書表示，結果顯示在地支持「三接與藻礁共存」，並說觀音區多數投不同意票；他表示市府將積極投入海岸及藻礁保育。', ['ty-ettoday-2021']]], impact: [] },
      { id: 'chang-nominated-2022', date: '2022-05-18', type: 'party', title: '國民黨徵召張善政', scene: { outline: true }, blocks: [
        ['fact', '國民黨主席朱立倫5月18日在中常會提名前行政院長張善政參選桃園市長，據報導背後有朱立倫、馬英九與韓國瑜的支持。有意參選的呂玉玲、羅智強等人表示意外或不滿，萬美玲稱黨中央事前未與地方溝通。', ['ty-tvbs-2022-nom', 'ty-storm-2022-nom']]], impact: [
        ['張善政', 'KMT', 'mixed', 'view', '風傳媒', '2022年5月19日報導', '報導稱國民黨中央提名前未做民調，3月一份外部民調中張善政的支持度略低於立委魯明哲；國民黨中央則表示對勝選有高度信心。', ['ty-storm-2022-nom']]] },
      { id: 'lin-withdraws-2022', date: '2022-08-12', type: 'event', title: '林智堅論文風波退選，鄭運鵬接棒', scene: { outline: true }, blocks: [
        ['fact', 'TVBS報導，民進黨提名的林智堅被指碩士論文抄襲，台灣大學8月9日宣布撤銷其學位。林智堅8月12日宣布退選，由立委鄭運鵬接任候選人；他表示退出是為了捍衛清白。', ['ty-tvbs-2022', 'ty-pts-2022-lin']],
        ['fact', '鄭運鵬原為林智堅競選總幹事，表示捨不得，會結合鄭文燦的施政成績與林智堅的政見。民眾黨候選人賴香伶與張善政都批評鄭運鵬先前為林智堅辯護。', ['ty-tvbs-2022-lin', 'ty-pts-2022-lin']]], impact: [
        ['鄭運鵬', 'DPP', 'down', 'view', 'TVBS民調中心', '2022年8月16日民調，換將後的對比', '張善政39%、鄭運鵬28%，差距逾10點。', ['ty-tvbs-2022']],
        ['民進黨', 'DPP', 'down', 'view', 'TVBS記者特稿', '選後特稿（2022年11月26日）', '特稿稱換人是對民進黨的重擊，且失去許多年輕選民。', ['ty-tvbs-2022']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '張善政當選，民進黨八年執政結束', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨的張善政擊敗民進黨的鄭運鵬與民眾黨的賴香伶；民進黨在桃園執政八年後下台。', ['@vote', 'ty-pts-2022']]], impact: [], nums: [
        ['calc', '與2018年相比，國民黨多150,338票，民進黨少123,347票；投票率由60.63%降至59.46%。', ['@2018', '@vote']]] },
      { id: 'cheng-detained-2024', date: '2024-07-11', type: 'court', title: '鄭文燦涉貪遭羈押禁見', scene: { outline: true }, blocks: [
        ['fact', '前桃園市長、時任海基會董事長的鄭文燦被控任內收賄，桃園地方法院7月11日第三次羈押庭後裁定羈押禁見。民進黨廉政會宣布自7月12日起停權三年；若一審判決有罪可能進一步處分，無罪則撤銷停權。', ['ty-pts-2024', 'ty-cna-2024']]], impact: [
        ['鄭文燦', 'DPP', 'down', 'view', '中央社引述黨內人士', '2024年7月11日報導', '鄭文燦曾被點名為民進黨2026年可能人選；黨內人士認為羈押等於斷送他2026年的機會，後續官司發展會影響他之後的政治生涯。', ['ty-cna-2024']]] },
      { id: 'recall-2025', date: '2025-07-26', type: 'recall', title: '桃園六位立委罷免案均未通過', scene: { outline: true }, blocks: [
        ['fact', '桃園是唯一對所有選區立委都舉行罷免投票的縣市，六位國民黨立委的罷免案均未通過，不同意票多於同意票。這是對立委而非市長的罷免；公視報導未提及張善政。', ['ty-pts-2025']],
        ['note', 'TVBS民調中心2024年11月20–26日調查919人，張善政施政滿意度53%，較上任一年時上升8點，不滿意12%。', ['ty-tvbs-2024-sat']]], impact: [] },
      { id: 'huang-nominated-2026', date: '2026-04-15', type: 'party', title: '民進黨徵召黃世杰', scene: { outline: true }, blocks: [
        ['fact', '民進黨中執會4月15日以徵召方式提名前法務部政務次長黃世杰參選桃園市長，賴清德推薦他是「最佳的領航員」。', ['ty-udn-huang']]], impact: [
        ['黃世杰', 'DPP', 'mixed', 'data', 'TVBS民調中心', '2025年1月8–16日，804人', '當時測試的五位民進黨可能人選中，黃世杰以24%對張善政59%，落後35點，是落後最小的一位。', ['ty-storm-2025-poll']]] },
      { id: 'kmt-nominates-chang-2026', date: '2026-07-22', type: 'party', title: '國民黨徵召張善政連任', scene: { outline: true }, blocks: [
        ['fact', '國民黨中常會7月22日提名張善政等六位現任縣市首長競選連任；黨主席鄭麗文說「執政成績就是國民黨的金字招牌」。', ['ty-udn-kmt']]], impact: [] },
      { id: 'debate-2026', date: '2026-09-21', type: 'debate', title: '辯論邀請遭拒', scene: { outline: true }, blocks: [
        ['fact', '9月21日，民進黨市議員余信憲代表黃世杰陣營在市政總質詢時遞交辯論邀請函，張善政拒收，說他向選委會登記時勾選的是政見發表會而非辯論，也不想花時間；黃世杰說已登記辯論，並稱現任市長迴避市政辯論。', ['ty-ltn-debate']],
        ['fact', '10月10日黃世杰再度喊話；張善政競選辦公室回應，黃世杰應先就「雞蛋禮盒賄選」與SRF爭議向市民說明；黃方表示將在辯論會中說明。', ['ty-ltn-debate2']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '張善政連任', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨籍現任市長張善政連任，擊敗民進黨的黃世杰。中央社報導，張善政當晚自行宣布當選。', ['@vote', 'ty-cna-2026', 'ty-wj-2026']]], impact: [], nums: [
        ['calc', '與2022年相比，國民黨多89,926票，民進黨多86,470票；投票率由59.46%升至60.43%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'taoyuan-mayor/election-1997': { facts: [
      ['這次全國縣市長選舉，反對黨候選人合計得票44%，首度超過國民黨的42%；這是對全國情勢的描述，並非桃園勝負的原因。', ['ty-tdc-9728']]], why: [
      ['L', 'view', 'Taiwan Communiqué（主張臺灣獨立的倡議刊物）', '選後評論，針對全國結果', '選民拒絕國民黨的「現狀」、要求改變，並提到貪腐、污染與治安問題；該文把呂秀蓮連任列為這波趨勢的一部分，並未專就桃園分析。', ['ty-tdc-comm78']]] },
    'taoyuan-mayor/election-2001': { facts: [
      ['《臺北時報》選前報導稱，近期民調顯示朱立倫領先彭紹瑾10至18點（未載調查機構），縣內客家選民約占四成、外省籍選民最多約兩成，親民黨支持者是關鍵搖擺票，親民黨表示將支持朱立倫。', ['ty-tt-2001-pre']]], why: [
      ['W', 'self', '朱立倫', '選前報導引述其競選主張', '主張這場選舉是對民進黨經濟政績的公投，承諾一年內創造至少一萬個工作機會；當時縣內失業率5.5%，略高於全國平均。', ['ty-tt-2001-pre']],
      ['L', 'self', '彭紹瑾競選總幹事周威佑', '《臺北時報》選前報導', '他表示呂秀蓮任內「垃圾變黃金」等承諾未見進展，已嚴重損害縣政府的公信力。', ['ty-tt-2001-pre']]] },
    'taoyuan-mayor/election-2005': { facts: [
      ['朱立倫連任的得票差距約為2001年的兩倍（《臺北時報》2009年人物側寫的說法）。', ['ty-tt-2009-profile']]], why: [
      ['W', 'view', '美國在台協會電報', '選前，2005年10月12日', '朱立倫在《天下》雜誌調查中與其他縣市首長並列最高滿意度；民進黨的鄭寶清進展有限；桃園被廣泛視為「安全的藍營縣」；另一位泛藍參選人退出，只擴大了朱立倫的領先。', ['ty-ait-2005']],
      ['L', 'view', '《臺北時報》（針對全國結果，非專指桃園）', '選後報導', '分析人士認為國民黨全國大勝，得力於對政府弊案（高雄捷運案、禿鷹案）的持續批評，選民不滿民進黨的表現與弊案。', ['ty-tt-2005-post']]] },
    'taoyuan-mayor/election-2009': { facts: [
      ['朱立倫已於9月辭去縣長職務出任行政院副院長，吳志揚是國民黨提名的現任立委。', ['ty-tt-2009-profile', 'ty-tt-2009-result']]], why: [
      ['W', 'view', '銘傳大學陳朝建（《臺北時報》投書）', '選後評論，2009年12月10日', '國民黨在桃園僅以微幅差距獲勝是警訊；民進黨的進步反映馬英九聲望下滑（莫拉克風災反應遲緩、美牛進口放寬），並非民進黨重新獲得熱情。', ['ty-tt-2009-ed']],
      ['L', 'view', '維基百科條目', '2009年縣市長選舉條目', '民進黨競選起步較慢，鄭文燦較晚獲提名使他在民調落後，最後只以「少數的差距」落敗。', ['ty-wiki-2009']]] },
    'taoyuan-mayor/election-2014': { facts: [
      ['TVBS民調中心9月17–18日調查顯示，吳志揚仍以46%領先鄭文燦29%；這是選前兩個多月的調查，與選舉結果不同。', ['ty-tvbs-2014']]], why: [
      ['L', 'view', '《臺北時報》社論', '選後，2014年11月30日', '吳志揚原被認為會因桃園即將升格與航空城計畫而表現良好，但「無法應對」鄭文燦的挑戰；社論未指出具體的競選原因。', ['ty-tt-2014-ed']],
      ['L', 'view', '南崁選民何姓女士（《臺北時報》訪問）', '選後街訪，個別選民', '吳家長期參與地方政治，卻沒有做出需要的改變，應該換人。', ['ty-tt-2014']]] },
    'taoyuan-mayor/election-2018': { facts: [
      ['TVBS民調中心9月9–10日調查：鄭文燦54%、陳學聖17%、楊麗環6%，24%未決定。', ['ty-tvbs-2018']]], why: [
      ['W', 'view', '中央社', '選後分析，2018年11月25日', '鄭文燦的低黨派色彩、不介入中央政治爭議，是勝選關鍵之一；他的得票高於民進黨議員政黨票，顯示有選民分裂投票。', ['ty-cna-2018']],
      ['W', 'self', '鄭文燦', '中央社引述其施政理念', '他說施政理念是「建設不分藍綠、福利不分顏色」。', ['ty-cna-2018']],
      ['L', 'self', '陳學聖競選團隊人員', '中央社報導', '表示民進黨原希望大幅擴張，但國民黨守住核心支持者，陳學聖「守住防線」。', ['ty-cna-2018']]] },
    'taoyuan-mayor/election-2022': { facts: [
      ['林智堅原為民進黨提名人，論文風波後退選；詳見前一事件。', ['ty-tvbs-2022', 'ty-pts-2022-lin']]], why: [
      ['L', 'view', 'TVBS記者周嘉茹', '選後特稿，2022年11月26日', '論文風波重創民進黨；鄭運鵬換位後被質疑曾護航林智堅，並因被報導在中國有商業活動與戶籍資料問題，與民進黨的抗中訴求相衝突；鄭文燦的光環未能轉移，特稿提到不到一半的鄭文燦舊票打算投鄭運鵬；作者並認為鄭文燦八年施政爭議也有影響，結論是桃園選民「想換黨做做看」。', ['ty-tvbs-2022']],
      ['W', 'view', 'TVBS記者周嘉茹', '同一特稿', '8月30日有報導指張善政涉及農委會5700萬元研究計畫抄襲爭議，使差距在9月縮至10點以內；蔡英文八度到桃園助選、民進黨推出北北基桃通勤月票等，使選前差距縮至約5點，但仍未翻盤。', ['ty-tvbs-2022']],
      ['L', 'self', '鄭運鵬', '敗選感言（公視報導）', '表示自己做得不夠，扛下敗選責任，並說鄭文燦八年的建設不會因一次選舉消失。', ['ty-pts-2022']]] },
    'taoyuan-mayor/election-2026': { facts: [
      ['11月下旬，埤塘光電成為選戰攻防題材：國民黨立委牛煦庭稱是張善政市府阻止了計畫；農水署桃園管理處說2023年只做評估、2020年改制後沒有新增埤塘光電；黃世杰陣營表示不應把埤塘當選舉工具。', ['ty-udn-pond1', 'ty-udn-pond2']],
      ['5月4日張善政表示，市府會積極配合竹科龍潭園區擴建計畫（龍科三期）。', ['ty-cna-longke']],
      ['信民協會11月4–6日調查中，張善政領先黃世杰4.1點，但在「一定會投票」的受訪者中黃世杰以42.7%對41.4%略高；評論人黃清龍（今周刊報導）說黃世杰的主要弱點是知名度低。這些是選前調查與觀察，不是對結果的解釋。', ['ty-bt-poll']]], why: [
      ['W', 'view', '世界日報', '選後報導，2026年11月29日', '張善政四年施政與現任者優勢、最後階段常到路口站街；他與中央在埤塘光電、龍科三期上的爭執；黃世杰後期以公車與綠線捷運議題回收部分綠營選票，但不足以追上。', ['ty-wj-2026']],
      ['W', 'view', '今周刊', '選後報導，2026年11月29日', '張善政低調、聚焦市政、淡化黨色，拒絕參加辯論；民進黨寄望的臺北市沈伯洋「洋流」沒有明顯帶動黃世杰；報導並列舉免費營養午餐與教科書、代理教師全年聘任、婦幼局與免費低劑量肺部電腦斷層篩檢等政策。', ['ty-bt-2026']],
      ['W', 'self', '張善政', '勝選感言', '表示勝選是對過去四年的肯定與對未來的期待；他說「建設沒有藍綠」，呼籲中央配合桃園的綠線捷運、社會住宅條例與龍科三期。', ['ty-wj-2026', 'ty-bt-2026']]] }
  });
  // ---------- 臺中市長 ----------
  Object.assign(window.TS_SOURCES, {
    'tc-wiki-mayors': ['維基百科「臺中市市長」條目', 'https://zh.wikipedia.org/wiki/臺中市市長'],
    'tc-wiki-lin-po': ['維基百科「林柏榕」條目', 'https://zh.wikipedia.org/wiki/林柏榕'],
    'tc-wiki-1997': ['維基百科「1997年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'tc-wiki-chang': ['維基百科「張溫鷹」條目', 'https://zh.wikipedia.org/wiki/張溫鷹'],
    'tc-wiki-2001': ['維基百科「2001年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'tc-wiki-hu': ['維基百科「胡志強（1948年）」條目', 'https://zh.wikipedia.org/wiki/胡志強_(1948年)'],
    'tc-wiki-2005': ['維基百科「2005年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'tc-ltn-merge09': ['自由時報，2009年4月4日', 'https://news.ltn.com.tw/amp/news/focus/paper/292902'],
    'tc-nt-2010': ['新頭殼，2010年11月27日', 'https://newtalk.tw/news/view/2010-11-27/10154'],
    'tc-bt-merge': ['今周刊，2010年12月16日', 'https://www.businesstoday.com.tw/article/category/183027/post/201012160029/'],
    'tc-storm-2014': ['風傳媒，2014年1月26日', 'https://www.storm.mg/article/26783'],
    'tc-bt-lin14': ['今周刊，2014年12月4日', 'https://www.businesstoday.com.tw/article/category/80392/post/201412040038/'],
    'tc-wiki-lin': ['維基百科「林佳龍」條目', 'https://zh.wikipedia.org/wiki/林佳龍'],
    'tc-now-2018': ['NOWnews今日新聞，2018年8月7日', 'https://www.nownews.com/news/2797974'],
    'tc-pts-kmt18': ['公視新聞網，2018年2月9日', 'https://news.pts.org.tw/article/385251'],
    'tc-tvbs-2018': ['TVBS新聞網，2018年11月12日', 'https://news.tvbs.com.tw/politics/1027579'],
    'tc-cna-green': ['中央社，2020年11月16日', 'https://www.cna.com.tw/news/firstnews/202011160014.aspx'],
    'tc-tvbs-2022': ['TVBS新聞網（品觀點），2022年4月23日', 'https://news.tvbs.com.tw/politics/1773350'],
    'tc-pts-2022': ['公視新聞網，2022年11月26日', 'https://news.pts.org.tw/article/611252'],
    'tc-pts-gas': ['公視新聞網，2025年2月14日', 'https://news.pts.org.tw/article/737755'],
    'tc-cna-recall': ['中央社，2025年8月23日', 'https://www.cna.com.tw/news/aipl/202508230163.aspx'],
    'tc-twr-recall': ['報導者，2025年8月', 'https://www.twreporter.org/a/2025-823-recall-results'],
    'tc-pts-ho': ['公視新聞網，2025年10月22日', 'https://news.pts.org.tw/article/777637'],
    'tc-udn-kmt26': ['聯合報，2026年4月1日', 'https://udn.com/news/story/124652/9415067'],
    'tc-wiki-2026': ['維基百科「2026年中華民國直轄市長及縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2026年中華民國直轄市長及縣市長選舉'],
    'tc-wiki-poll26': ['維基百科「2026年中華民國直轄市長及縣市長選舉民意調查」條目', 'https://zh.wikipedia.org/wiki/2026年中華民國直轄市長及縣市長選舉民意調查'],
    'tc-pts-2026': ['公視新聞網，2026年11月28日', 'https://news.pts.org.tw/article/837805'],
    'tc-ltn-2026': ['自由時報，2026年11月29日', 'https://news.ltn.com.tw/news/politics/breakingnews/5657016'],
    'tc-udn-2026': ['聯合報，2026年11月28日', 'https://udn.com/news/story/124652/9908151'],
    'tc-now-2026': ['NOWnews今日新聞，2026年11月28日', 'https://tw.news.yahoo.com/%E6%B1%9F%E5%95%9F%E8%87%A3-%E6%89%8B%E5%A5%BD%E7%89%8C%E6%89%93%E5%88%B0%E8%BC%B8-%E7%B6%A0%E9%9D%A03%E6%8B%9B%E7%BF%BB%E8%BD%89%E5%8F%B0%E4%B8%AD-134232372.html']
  });
  window.TS_STORIES['head/taichung-city'] = {
    seat: 'taichung-mayor',
    county: '臺中市',
    title: '臺中市長',
    dek: '臺中市長曾是省轄市的首長，2010年底與臺中縣合併為直轄市後，政黨輪替三次：2014年民進黨、2018年國民黨，2026年民進黨再度勝出。',
    impact: true,
    eras: [
      ['1997–2010年', '臺中市（省轄市）市長；臺中縣另有縣長', ['tc-wiki-mayors', 'tc-bt-merge']],
      ['2010年12月25日起', '臺中市（直轄市，臺中縣市合併）市長', ['tc-bt-merge', 'tc-ltn-merge09']]],
    pollNames: ['江啟臣', '何欣純'],
    polls: [
      ['匯流民調', '2026-05-12', 40.6, 24.4, 'tc-wiki-poll26'],
      ['艾普羅民調', '2026-08-05', 38.2, 24.1, 'tc-wiki-poll26'],
      ['新台灣國策智庫', '2026-08-13', 42.8, 36.1, 'tc-wiki-poll26'],
      ['TVBS', '2026-09-11', 45.1, 32.5, 'tc-wiki-poll26'],
      ['年代民調', '2026-10-04', 37.3, 31.3, 'tc-wiki-poll26'],
      ['循證民調', '2026-10-06', 34.3, 32.4, 'tc-wiki-poll26'],
      ['世新民調', '2026-10-16', 39.8, 28.7, 'tc-wiki-poll26'],
      ['信民協會', '2026-10-30', 30.4, 41.1, 'tc-wiki-poll26'],
      ['佛光民調', '2026-10-31', 38.3, 28.1, 'tc-wiki-poll26'],
      ['世新民調', '2026-11-07', 39.2, 30, 'tc-wiki-poll26']],
    steps: [
      { id: 'fire-1995', date: '1995-02-15', type: 'event', title: '衛爾康大火與林柏榕停職', scene: { outline: 'old' }, blocks: [
        ['fact', '1995年2月15日臺中市衛爾康餐廳大火造成64人死亡，監察院彈劾時任市長林柏榕等人，林柏榕被停職約半年。他任期至1997年12月20日，由張溫鷹接任。', ['tc-wiki-lin-po']]], impact: [] },
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '張溫鷹當選，民進黨首度執政', scene: { vote: '1997' }, blocks: [
        ['fact', '民進黨的張溫鷹擊敗國民黨的洪昭男與新黨、建國黨候選人，成為臺中市首位女市長，也是該省轄市唯一的民進黨籍市長。', ['@vote', 'tc-wiki-1997', 'tc-wiki-chang']]] },
      { id: 'party-2001', date: '2001-08', type: 'party', title: '張溫鷹脫黨、民進黨另提名', scene: { outline: 'old' }, blocks: [
        ['fact', '張溫鷹任內曾公開向黨主席陳水扁抗議三三制承諾未兌現、以及未支持臺中升格直轄市；她任內也有電動玩具店執照、丈夫涉入市政的報導。2001年8月她退出民進黨，以無黨籍參選連任；民進黨提名新潮流系支持的蔡明憲。', ['tc-wiki-chang']],
        ['fact', '民進黨初選規則數度修改，黨主席謝長廷公開鞠躬致歉。', ['tc-wiki-chang']]], impact: [
        ['民進黨', 'DPP', 'down', 'view', '維基百科條目（張溫鷹）', '條目綜述', '黨內提名與初選規則紛爭，使張溫鷹退黨參選、民進黨在該市出現兩名候選人。', ['tc-wiki-chang']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '胡志強當選，國民黨奪回', scene: { vote: '2001' }, blocks: [
        ['fact', '國民黨的胡志強勝過民進黨的蔡明憲與無黨籍的張溫鷹，臺中市由民進黨轉回國民黨手中。', ['@vote', 'tc-wiki-2001']]], nums: [
        ['calc', '與1997年相比，國民黨多64,428票，民進黨少1,946票；投票率由63.05%升至66.04%。', ['@1997', '@vote']]] },
      { id: 'stroke-2002', date: '2002-08', type: 'event', title: '胡志強輕微中風', scene: { outline: 'old' }, blocks: [
        ['fact', '胡志強2002年8月為爭取古根漢美術館設於臺中而奔走期間輕微中風，康復後言語與左側身體仍有影響。', ['tc-wiki-hu']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '胡志強連任', scene: { vote: '2005' }, blocks: [
        ['fact', '胡志強連任，對手包括民進黨林佳龍與親民黨沈智慧。', ['@vote', 'tc-wiki-2005']],
        ['note', '競選期間民進黨質疑胡志強健康、有醫師公開其病歷，引發病歷公開的爭議。', ['tc-wiki-hu', 'tc-wiki-2005']]], nums: [
        ['calc', '與2001年相比，國民黨多48,801票，民進黨少1,923票；投票率由66.04%降至62.27%。', ['@2001', '@vote']]] },
      { id: 'merge-law-2009', date: '2009-04-03', type: 'boundary', title: '縣市合併升格法案三讀', scene: { outline: 'both' }, blocks: [
        ['fact', '地方制度法修正通過。臺中縣市合併升格是馬英九提出的「中部十大幸福工程」首項政見。', ['tc-ltn-merge09']],
        ['note', '同報導稱臺中縣市合併話題自2000年總統大選起討論近十年。', ['tc-ltn-merge09']]], impact: [] },
      { id: 'election-2010', date: '2010-11-27', type: 'election', vote: '2010', title: '合併後首任市長：胡志強險勝', scene: { vote: '2010' }, blocks: [
        ['fact', '國民黨的胡志強與民進黨的蘇嘉全競逐合併後直轄市的首任市長，胡志強當選。蘇嘉全曾任農委會主委，民進黨於選前約數月徵召其參選。', ['@vote', 'tc-nt-2010', 'tc-bt-merge']]] },
      { id: 'merger-2010', date: '2010-12-25', type: 'boundary', title: '臺中縣市合併為直轄市', scene: { outline: 'both' }, blocks: [
        ['fact', '原臺中市約106萬人、臺中縣約155萬人合併，總人口約262萬，面積2,215平方公里；市府債務由114億元增至618億元。胡志強12月25日就任首任市長。', ['tc-bt-merge']]], impact: [
        ['胡志強', 'KMT', 'unclear', 'self', '胡志強', '受今周刊採訪', '他說未來四年是壓力最大、考驗最多的四年。', ['tc-bt-merge']]] },
      { id: 'surgery-2013', date: '2013-02', type: 'event', title: '胡志強心臟繞道手術', scene: { outline: true }, blocks: [
        ['fact', '胡志強2013年2月因多條冠狀動脈阻塞接受繞道手術，六天後出院。', ['tc-wiki-hu']]], impact: [] },
      { id: 'nominations-2014', date: '2014-02', type: 'party', title: '胡、林再度對決', scene: { outline: true }, blocks: [
        ['fact', '風傳媒報導，胡志強任市長已13年，地方有人認為他做太久，且合併後與原縣區關係冷淡；他原本延至2月才宣布是否再選，期間與馬英九多次談話。民進黨2014年2月正式提名林佳龍。', ['tc-storm-2014', 'tc-wiki-lin']]], impact: [
        ['胡志強', 'KMT', 'down', 'view', '風傳媒', '選前分析', '胡志強任期過長、合併後與原縣區關係冷淡，處境不利；競選團隊則認為對手實力有限是少數有利條件。', ['tc-storm-2014']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '林佳龍當選', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨的林佳龍擊敗尋求第四任的國民黨胡志強。林佳龍2005年曾敗給胡志強。', ['@vote', 'tc-bt-lin14', 'tc-wiki-hu']]], nums: [
        ['calc', '與2010年相比，國民黨少92,753票，民進黨多148,926票；投票率由73.15%降至71.93%。', ['@2010', '@vote']]] },
      { id: 'tower-2014', date: '2014-12', type: 'policy', title: '臺灣塔預算爭議', scene: { outline: true }, blocks: [
        ['fact', '2014年12月臺灣塔工程費被報導約150億元，遠高於議會設定的80億元上限，林佳龍下令停工，2015年2月市府將案移送廉政單位。', ['tc-wiki-lin']]], impact: [] },
      { id: 'brt-2015', date: '2015-07', type: 'policy', title: '取消BRT', scene: { outline: true }, blocks: [
        ['fact', '臺中市政府2015年7月取消BRT計畫並改為優化公車；監察院後來糾正，市府2017年仲裁敗訴，需賠償廠商約1.838億元。', ['tc-wiki-lin']]], impact: [] },
      { id: 'blueline-2016', date: '2016-12-22', type: 'policy', title: '捷運藍線獲交通部核定', scene: { outline: true }, blocks: [
        ['fact', '2016年12月22日林佳龍宣布交通部核定臺中捷運藍線，預定2028年完工；行政院2018年9月12日正式核定。', ['tc-wiki-lin']]], impact: [] },
      { id: 'primary-2018', date: '2018-02-09', type: 'party', title: '國民黨初選：盧秀燕勝江啟臣', scene: { outline: true }, blocks: [
        ['fact', '國民黨中央提名協調小組2018年2月9日公布初選民調，盧秀燕50.30%、江啟臣49.69%，差距0.6個百分點，盧秀燕出線。', ['tc-pts-kmt18']]], impact: [] },
      { id: 'games-2018', date: '2018-07-24', type: 'event', title: '東亞青運主辦權遭撤銷', scene: { outline: true }, blocks: [
        ['fact', '東亞奧會2018年7月24日撤銷臺中主辦東亞青年運動會的資格，林佳龍公開抗議。', ['tc-wiki-lin']],
        ['note', 'NOWnews 2018年8月7日報導認為此事衝擊林佳龍的選情，另報導也提到空污與老人保費爭議。', ['tc-now-2018']]], impact: [
        ['林佳龍', 'DPP', 'down', 'view', 'NOWnews', '8月7日選情分析', '文章說東亞青運事件為選情投下震撼彈，老人健保費補助加上排富條款被稱為「連任罩門」；但作者也認為他身為現任市長，善後得當仍掌握選情主控權。', ['tc-now-2018']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '盧秀燕當選', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨的盧秀燕擊敗尋求連任的民進黨林佳龍。TVBS於11月6日至9日調查1,309位市民，盧秀燕41%、林佳龍39%。', ['@vote', 'tc-tvbs-2018']]], nums: [
        ['calc', '與2014年相比，國民黨多190,465票，民進黨少227,429票；投票率由71.93%降至67.46%。', ['@2014', '@vote']]] },
      { id: 'greenline-2020', date: '2020-11-16', type: 'policy', title: '捷運綠線試營運', scene: { outline: true }, blocks: [
        ['fact', '臺中捷運綠線開始為期一個月的試營運，使用電子票證者每日7時至20時免費搭乘，預定12月19日正式營運。', ['tc-cna-green']]], impact: [] },
      { id: 'online-2022', date: '2022-04-23', type: 'poll', title: '盧蔡網路聲量分析', scene: { outline: true }, blocks: [
        ['fact', '品觀點文章稱，盧秀燕網路討論量最高，但多來自回應瑪莎拉蒂案與大甲鎮瀾宮爭議等負面事件。', ['tc-tvbs-2022']]], impact: [
        ['盧秀燕', 'KMT', 'mixed', 'view', '品觀點', '網路聲量分析', '文章稱聲量高但多出於回應負面事件，並警告若社群經營無法帶動主動回應，可能成為連任的軟肋。', ['tc-tvbs-2022']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '盧秀燕連任', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨的盧秀燕擊敗民進黨蔡其昌，成為臺中市合併後首位連任的市長。', ['@vote', 'tc-pts-2022']]], nums: [
        ['calc', '與2018年相比，國民黨少28,889票，民進黨少95,631票；投票率由67.46%降至60.01%。', ['@2018', '@vote']]] },
      { id: 'gas-2025', date: '2025-02-13', type: 'event', title: '新光三越氣爆', scene: { outline: true }, blocks: [
        ['fact', '2025年2月13日臺中新光三越中港店發生氣爆，公視報導4死31傷，後續更新為5死38傷。盧秀燕要求該店停業至調查與安全檢查完成。', ['tc-pts-gas']]], impact: [] },
      { id: 'recall-2025', date: '2025-08-23', type: 'recall', title: '臺中三位立委罷免案皆未通過', scene: { outline: true }, blocks: [
        ['fact', '這不是市長的罷免。2025年8月23日，國民黨立委顏寬恒（第2選區）、楊瓊瓔（第3選區）與江啟臣（第8選區）的罷免案投票，同意票均未達門檻，三案皆否決。江啟臣後來成為國民黨市長候選人。', ['tc-cna-recall', 'tc-twr-recall', 'tc-wiki-2026']]], impact: [] },
      { id: 'dpp-2025', date: '2025-10-22', type: 'party', title: '民進黨提名何欣純', scene: { outline: true }, blocks: [
        ['fact', '民進黨中執會2025年10月22日通過立委何欣純為臺中市長提名人，是首批四個縣市之一；她自2012年起擔任第7選區立委，並曾任三屆市議員。', ['tc-pts-ho']],
        ['note', '何欣純在該黨內未經初選，由選對會於10月15日提出、10月22日中央執行委員會通過。', ['tc-wiki-2026']]], impact: [] },
      { id: 'primary-2026', date: '2026-03-31', type: 'party', title: '國民黨初選：江啟臣勝楊瓊瓔', scene: { outline: true }, blocks: [
        ['fact', '國民黨2026年3月31日開封初選民調，立法院副院長江啟臣勝過立委楊瓊瓔；兩人協議不公布數據。楊瓊瓔表示將支持江啟臣。4月1日中常會正式提名。', ['tc-udn-kmt26', 'tc-wiki-2026']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '何欣純當選，民進黨重奪臺中', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨的何欣純擊敗國民黨的江啟臣，第三位候選人為司法正義黨洪麗華。這結束盧秀燕連續八年的國民黨執政。', ['@vote', 'tc-pts-2026', 'tc-wiki-2026']],
        ['note', '選前10場兩人對比民調中，僅信民協會（10月28至30日）顯示何欣純領先。', ['tc-wiki-poll26']]], nums: [
        ['calc', '與2022年相比，國民黨少57,876票，民進黨多252,086票；投票率由60.01%升至65.05%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'taichung-mayor/election-1997': { facts: [
      ['當時臺中市有市地重劃弊案，牽涉前後任市長與議長；洪昭男在選戰後期強力攻擊民進黨宣傳部主任陳文茜，被說引發部分女性選民反感。', ['tc-wiki-1997']]], why: [
      ['W', 'view', '維基百科條目（1997年縣市長選舉）', '條目綜述', '張溫鷹民調長期領先；國民黨受土地重劃弊案拖累，洪昭男負面攻擊失分。', ['tc-wiki-1997']]] },
    'taichung-mayor/election-2001': { facts: [
      ['2001年是陳水扁2000年就任後首次全國性地方選舉，被視為對其政府的信任考驗。', ['tc-wiki-2001']]], why: [
      ['L', 'view', '維基百科條目（張溫鷹）', '條目綜述', '民進黨提名紛爭使張溫鷹退黨參選；條目另提及長期媒體報導她丈夫涉入市政的影響。該條目中立性有爭議。', ['tc-wiki-chang']]] },
    'taichung-mayor/election-2005': { why: [
      ['W', 'view', '維基百科條目（2005年縣市長選舉）', '條目綜述', '民進黨對胡志強年資與健康的攻擊被許多選民視為人身攻擊，引發同情；國民黨主席馬英九助選、親民黨立委公開挺胡，削弱親民黨候選人。', ['tc-wiki-2005']]] },
    'taichung-mayor/election-2010': { facts: [
      ['今周刊報導，胡志強原被預期輕鬆獲勝，結果只贏約3萬票。', ['tc-bt-merge']]], why: [
      ['W', 'view', '新頭殼', '選舉夜報導', '胡志強強調政績與個人魅力，在任優勢未被蘇嘉全的「農村包圍城市」與敬業形象超越；謝長廷攻擊胡志強施政成效不大。', ['tc-nt-2010']]] },
    'taichung-mayor/election-2014': { why: [
      ['L', 'view', '風傳媒', '選前分析', '胡志強已任13年、與原縣區關係冷淡，被認為處境不利。', ['tc-storm-2014']],
      ['L', 'view', '維基百科條目（胡志強）', '條目綜述', '任期過長（被諷為「胡志強市」）及中央國民黨政府表現不佳。', ['tc-wiki-hu']],
      ['W', 'self', '林佳龍', '當選後受今周刊訪問', '他說「不是我們贏，是社會要改變」；文章把勝選歸因於他2005年敗選後長期經營基層、社團與形象轉變。', ['tc-bt-lin14']]] },
    'taichung-mayor/election-2018': { facts: [
      ['TVBS 11月6至9日調查中，53%受訪者認為空氣污染近二三年更糟，上升逾10點；20至29歲選民中林佳龍領先。', ['tc-tvbs-2018']]], why: [
      ['W', 'view', '維基百科條目（林佳龍）', '條目綜述', '盧秀燕競選主攻臺中火力發電廠空污、交通與市府債務；林佳龍陣營反駁電廠早於其任期。條目引TVBS標題稱敗因為執政表現與空污，但並未指出單一原因。', ['tc-wiki-lin']]] },
    'taichung-mayor/election-2022': { why: [
      ['W', 'self', '盧秀燕', '當選當晚公開談話', '她說「市民是有很好的判斷力」。', ['tc-pts-2022']]] },
    'taichung-mayor/election-2026': { facts: [
      ['公視報導，何欣純在臺中有24年在地經營，由市議員到立委再到市長參選；民進黨在臺中的得票增幅為六都之冠。', ['tc-pts-2026']]], why: [
      ['W', 'view', 'NOWnews引述在地政壇分析', '選後報導', '民進黨「整體聯合作戰」是勝選關鍵：沈伯洋兩度南下、蔡英文三度助選，並以交通部長陳世凱「捷運8年蓋了0公分」等民生議題攻擊盧秀燕市政；何欣純深耕市場與社區。', ['tc-now-2026']],
      ['L', 'view', 'NOWnews', '選後報導', '江啟臣陣營早期過於輕敵，堅持20分鐘全英語辯論引來「菁英傲慢」標籤，風格被認為衝勁不足。', ['tc-now-2026']]] }
  });
  // ---------- 臺南市長 ----------
  Object.assign(window.TS_SOURCES, {
    'tn-wiki-mayors': ['維基百科條目〈臺南市市長〉', 'https://zh.wikipedia.org/wiki/臺南市市長'],
    'tn-wiki-mayor-en': ['維基百科條目 Mayor of Tainan（英文）', 'https://en.wikipedia.org/wiki/Mayor_of_Tainan'],
    'tn-wiki-hsu': ['維基百科條目 Hsu Tain-tsair（英文）', 'https://en.wikipedia.org/wiki/Hsu_Tain-Tsair'],
    'tn-wiki-1997': ['維基百科條目〈1997年中華民國縣市長選舉〉', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'tn-wiki-2001': ['維基百科條目〈2001年中華民國縣市長選舉〉', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'tn-wiki-2014': ['維基百科條目 2014 Taiwan local elections（英文）', 'https://en.wikipedia.org/wiki/2014_Taiwan_local_elections'],
    'tn-tt-2001': ['台北時報，2001年5月17日', 'https://www.taipeitimes.com/News/local/archives/2001/05/17/86062'],
    'tn-scoop-2005': ['美國在台協會高雄辦事處電報（Scoop 轉載），2005年9月22日', 'https://m.scoop.co.nz/stories/WL0509/S00898/cablegate-tainan-mayoral-election-heats-up.htm'],
    'tn-dpp-2010': ['民主進步黨新聞稿，2010年5月7日', 'https://www.dpp.org.tw/media/contents/3379'],
    'tn-nt-2010-06': ['新頭殼，2010年6月20日', 'https://newtalk.tw/news/view/2010-06-20/6005'],
    'tn-nt-2010-10': ['新頭殼，2010年10月1日', 'https://newtalk.tw/news/view/2010-10-01/8508'],
    'tn-tt-2010': ['台北時報，2010年11月28日', 'https://www.taipeitimes.com/News/taiwan/archives/2010/11/28/2003489653'],
    'tn-cna-merge': ['中央社，2020年12月19日', 'https://www.cna.com.tw/news/firstnews/202012190038.aspx'],
    'tn-cna-2014': ['中央社（Focus Taiwan），2014年11月29日', 'https://focustaiwan.tw/news/aipl/201411290017.aspx'],
    'tn-tvbs-dengue': ['TVBS，2019年6月18日', 'https://news.tvbs.com.tw/life/1151470'],
    'tn-pts-quake': ['公視新聞，2016年11月26日', 'https://news.pts.org.tw/article/341891'],
    'tn-tt-2017': ['台北時報，2017年9月7日', 'https://www.taipeitimes.com/News/taiwan/archives/2017/09/07/2003677966'],
    'tn-nt-2018-03': ['新頭殼，2018年3月8日', 'https://newtalk.tw/news/view/2018-03-08/116635'],
    'tn-nt-2018-05': ['新頭殼，2018年5月22日', 'https://newtalk.tw/news/view/2018-05-22/125204'],
    'tn-cna-2020': ['中央社，2020年12月17日', 'https://www.cna.com.tw/news/aloc/202012170279.aspx'],
    'tn-tvbs-2022-nom': ['TVBS，2022年3月2日', 'https://news.tvbs.com.tw/politics/1729521'],
    'tn-nt-2022': ['新頭殼，2022年11月26日', 'https://newtalk.tw/news/view/2022-11-26/845503'],
    'tn-ltn-2022': ['自由時報，2022年11月29日', 'https://news.ltn.com.tw/news/politics/breakingnews/4139868'],
    'tn-tvbs-2025-09': ['TVBS民調中心，2025年9月', 'https://news.tvbs.com.tw/politics/2989441'],
    'tn-tvbs-2025-11': ['TVBS，2025年11月24日', 'https://news.tvbs.com.tw/politics/3053460'],
    'tn-udn-2025-12': ['聯合報，2025年12月25日', 'https://udn.com/news/story/6656/9225789'],
    'tn-tvbs-primary': ['TVBS，2026年1月15日', 'https://news.tvbs.com.tw/politics/3101106'],
    'tn-pts-primary': ['公視新聞，2026年1月15日', 'https://news.pts.org.tw/article/790683'],
    'tn-udn-0117': ['聯合報，2026年1月17日', 'https://udn.com/news/story/124652/9270902'],
    'tn-cna-0901': ['中央社，2026年9月1日', 'https://cna.com.tw/news/aipl/202609010168.aspx'],
    'tn-cw-2026': ['聯合報（轉述天下雜誌2026縣市調查），2026年9月15日', 'https://udn.com/news/story/6656/9756167'],
    'tn-nt-poll': ['新頭殼，2026年10月21日', 'https://newtalk.tw/news/view/2026-10-21/1066735'],
    'tn-bt-2026': ['商業周刊，2026年11月28日', 'https://www.businesstoday.com.tw/article/category/183015/post/202611280020/'],
    'tn-pts-2026': ['公視新聞，2026年11月29日', 'https://news.pts.org.tw/article/837815']
  });
  window.TS_STORIES['head/tainan-city'] = {
    seat: 'tainan-mayor',
    county: '臺南市',
    title: '臺南市長',
    dek: '從1997年民進黨首度取得省轄市臺南市長，到2010年與臺南縣合併、2017年賴清德北上接任閣揆，再到2026年出現首位女市長。',
    impact: true,
    eras: [
      ['1997–2010年', '省轄市臺南市（市長由市民直選）', ['tn-wiki-mayors']],
      ['2010年12月25日起', '直轄市臺南市（原臺南市與臺南縣合併）', ['tn-cna-merge', 'tn-wiki-mayors']]],
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '張燦鍙當選，民進黨首度執政臺南市', scene: { vote: '1997' }, blocks: [
        ['fact', '民進黨提名的張燦鍙當選臺南市長，是臺南市第一位民進黨籍市長；國民黨推出兩名候選人，時任立委的許添財以無黨籍身分參選。', ['@vote', 'tn-wiki-mayor-en', 'tn-wiki-1997', 'tn-wiki-hsu']]] },
      { id: 'hsu-nomination-2001', date: '2001-05', type: 'party', title: '民進黨提名許添財，張燦鍙支持者抗議', scene: { outline: 'old' }, blocks: [
        ['fact', '2001年5月，曾為無黨籍的立委許添財重新入黨並爭取民進黨臺南市長提名，由中執會決定。約10名臺南黨員（多為現任市長張燦鍙的支持者）在黨部外抗議，部分人焚燒黨員證，認為許添財是叛徒。臺南市黨部表示黨員可以表達意見，但杯葛提名人選將受處分。', ['tn-tt-2001']],
        ['note', '張燦鍙後來脫離民進黨並尋求連任，但未成功（維基百科條目的記述）。', ['tn-wiki-mayor-en']]], impact: [
        ['許添財', 'DPP', 'up', 'self', '民進黨臺南市黨部執行長王定宇', '引述當地民調（未說明機構與日期）', '王定宇稱當地民調顯示民進黨提名許添財時得票率約44%，不提名他則為22%；國民黨11%、親民黨10%。', ['tn-tt-2001']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '許添財當選，張燦鍙連任失敗', scene: { vote: '2001' }, blocks: [
        ['fact', '民進黨提名的許添財當選臺南市長，12月20日就任；現任市長張燦鍙連任未成功。', ['@vote', 'tn-wiki-hsu', 'tn-wiki-mayor-en']]], nums: [
        ['calc', '與1997年相比，國民黨少3,252票，民進黨多25,695票；投票率由68.55%降至63.64%。', ['@1997', '@vote']]] },
      { id: 'tsu-2005', date: '2005-09-22', type: 'party', title: '台聯提名錢林慧君參選', scene: { outline: 'old' }, blocks: [
        ['fact', '台灣團結聯盟宣布提名曾任立委的錢林慧君參選臺南市長，她表示臺南選民應有真正的選擇。民進黨臺南市黨部表示將繼續尋求與台聯合作。美國在台協會高雄辦事處的電報提到，民進黨提名現任市長許添財、國民黨也有提名人，台南泛綠團體則呼籲泛綠整合為單一候選人。', ['tn-scoop-2005']]], impact: [
        ['許添財', 'DPP', 'down', 'view', '美國在台協會高雄辦事處電報', '2005年9月22日內部評估', '電報認為錢林慧君的參選「應會影響」許添財的連任前景，並稱此事對民進黨臺南地方組織是一項衝擊。', ['tn-scoop-2005']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '許添財連任', scene: { vote: '2005' }, blocks: [
        ['fact', '民進黨籍現任市長許添財擊敗國民黨的陳榮盛，連任臺南市長；台聯的錢林慧君同場競選。', ['@vote', 'tn-wiki-hsu', 'tn-scoop-2005']]], nums: [
        ['calc', '與2001年相比，國民黨多11,522票，民進黨多6,166票；投票率由63.64%降至58.96%。', ['@2001', '@vote']]] },
      { id: 'primary-2010', date: '2010-05-07', type: 'party', title: '民進黨初選，賴清德勝出', scene: { outline: 'old' }, blocks: [
        ['fact', '許添財2010年1月宣布參選臺南縣市合併後的直轄市長（維基百科條目的記述）。民進黨於5月5、6日以三家民調公司進行初選民調，現任市長許添財、臺南縣長蘇煥智、立委賴清德、葉宜津、李俊毅五人參加；5月7日黨方宣布賴清德領先，將代表民進黨參選。', ['tn-wiki-hsu', 'tn-dpp-2010']]], impact: [] },
      { id: 'rift-2010', date: '2010-06-20', type: 'party', title: '初選後綠營整合陷僵局', scene: { outline: 'old' }, blocks: [
        ['fact', '新頭殼報導，賴清德與許添財在初選後遲未會面。許添財表示需要時間沉澱，其幕僚指他對初選過程有不滿，包括妻子被批「夫人干政」及對民調真偽的質疑；賴清德表示多次約訪許添財但未獲回應。', ['tn-nt-2010-06']]], impact: [
        ['賴清德', 'DPP', 'down', 'view', '綠營一位大老（未具名，新頭殼引述）', '2010年6月報導', '雙方僵持是因為「贏的想要整碗端去，輸的則是滿腹委屈」，整合需要有人搭台階。', ['tn-nt-2010-06']]] },
      { id: 'campaign-2010', date: '2010-10-01', type: 'event', title: '許添財不參選，選情趨冷', scene: { outline: 'old' }, blocks: [
        ['fact', '新頭殼報導，許添財宣布不參加大臺南市長選舉後，藍綠對決趨於單純。賴清德被普遍預期穩操勝算，賭盤討論焦點是勝選差距。', ['tn-nt-2010-10']],
        ['note', '該報導引述各項大選平均得票估計，大臺南地區綠營約佔55%、藍營約佔45%；2008年總統大選時臺南市綠營小輸，臺南縣仍由綠營勝出。', ['tn-nt-2010-10']]], impact: [
        ['賴清德', 'DPP', 'mixed', 'view', '新頭殼分析報導', '2010年10月1日', '一般預估他除非出現嚴重失誤否則穩贏；但許添財、蘇煥智、李俊毅等人的支持者態度保留，一位民進黨創黨元老警告若不整合，可能只贏4、5萬票。', ['tn-nt-2010-10']],
        ['郭添財', 'KMT', 'down', 'view', '新頭殼分析報導', '2010年10月1日', '報導指他有「未勤跑基層」的質疑，且馬英九與國民黨支持度下滑對他不利。', ['tn-nt-2010-10']]] },
      { id: 'election-2010', date: '2010-11-27', type: 'election', vote: '2010', title: '賴清德當選首任直轄市長', scene: { vote: '2010' }, blocks: [
        ['fact', '民進黨的賴清德擊敗國民黨的郭添財，當選合併後的臺南市首任市長；郭添財表示將退出政壇。', ['@vote', 'tn-tt-2010']]] },
      { id: 'merger-2010', date: '2010-12-25', type: 'boundary', title: '臺南縣市合併升格直轄市', scene: { outline: 'both' }, blocks: [
        ['fact', '2010年12月25日，臺南縣與省轄市臺南市合併改制為直轄市；新直轄市由古都府城與以農業為主的臺南縣組成。許添財的市長任期因配合直轄市選舉延長至此日。', ['tn-cna-merge', 'tn-wiki-mayor-en']],
        ['note', '中央社2020年的專題記述，合併後市政府設有溪南、溪北兩座市政中心，但這並未消除農業地區住戶的疑慮。', ['tn-cna-merge']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '賴清德連任', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨現任市長賴清德擊敗國民黨的黃秀霜，連任第二個四年任期。', ['@vote', 'tn-cna-2014', 'tn-wiki-2014']]], nums: [
        ['calc', '與2010年相比，國民黨少141,660票，民進黨多91,660票；投票率由71.01%降至65.88%。', ['@2010', '@vote']]] },
      { id: 'dengue-2015', date: '2015-07', type: 'event', title: '登革熱大流行', scene: { outline: true }, blocks: [
        ['fact', '2015年臺南市爆發登革熱大流行，5月21日確診首例，7月起爆發，11月才初步控制。依臺南市衛生局統計，本土確診病例達22,760例，113人死亡。賴清德在高峰期幾乎每天到衛生局說明疫情。', ['tn-tvbs-dengue']]], impact: [
        ['賴清德', 'DPP', 'down', 'view', 'TVBS報導', '2019年回顧報導', '賴清德因疫情遭到批評；地方上有人認為，他疫情期間才進入市議會做施政報告，與疫情有關。', ['tn-tvbs-dengue']]] },
      { id: 'quake-2016', date: '2016-02-06', type: 'event', title: '0206地震，維冠金龍大樓倒塌', scene: { outline: true }, blocks: [
        ['fact', '2016年0206強震造成臺南維冠金龍大樓倒塌，115人死亡、103人輕重傷。同年11月25日臺南地院一審判決建商與建築師等五人業務過失致死罪各處五年有期徒刑；家屬認為刑責太輕，並質疑為何無政府官員被究責。', ['tn-pts-quake']]], impact: [] },
      { id: 'premier-2017', date: '2017-09-06', type: 'office', title: '賴清德出任閣揆，李孟諺代理市長', scene: { outline: true }, blocks: [
        ['fact', '2017年9月6日，賴清德在臺南市政府發表告別演說，宣布由市府秘書長李孟諺代理市長一年；他在前一天獲任命接替林全出任行政院長。維基百科條目顯示李孟諺為無黨籍，代理至2018年12月25日。', ['tn-tt-2017', 'tn-wiki-mayor-en']],
        ['note', '各來源對賴清德離職日略有出入：英文維基百科條目列他的任期至9月7日，李孟諺自9月8日代理；中文維基百科條目則列李孟諺自9月7日代理。', ['tn-wiki-mayor-en', 'tn-wiki-mayors']]], impact: [] },
      { id: 'primary-2018', date: '2018-03-08', type: 'party', title: '民進黨初選，黃偉哲勝陳亭妃', scene: { outline: true }, blocks: [
        ['fact', '民進黨公布臺南市長初選民調，黃偉哲勝出，陳亭妃居次。陳菊為黃偉哲助選，林俊憲也代表賴清德公開力挺。', ['tn-nt-2018-03']]], impact: [
        ['黃偉哲', 'DPP', 'up', 'view', '新頭殼評論專欄（黃博郎）', '2018年3月初選後評論', '作者認為黃偉哲形象佳、知名度高，且較能獲得泛藍選民接受；兩人對決後其他參選人被邊緣化。', ['tn-nt-2018-03']],
        ['陳亭妃', 'DPP', 'down', 'view', '新頭殼評論專欄（黃博郎）', '2018年3月初選後評論', '作者指她受到「黑面執政」耳語影響；黃偉哲則曾因鏡週刊報導其國會辦公室主任商業糾紛而受挫，一度有民調顯示兩人差距縮至5.6%。', ['tn-nt-2018-03']]] },
      { id: 'kmt-2018', date: '2018-05-22', type: 'party', title: '國民黨提名高思博', scene: { outline: true }, blocks: [
        ['fact', '國民黨公布黨內民調，確定由前行政院政務委員高思博參選臺南市長；前臺南大學校長黃秀霜表示尊重結果。高思博稱將是艱困的選戰，並對民進黨可能由行政院長賴清德輔選保持警惕。', ['tn-nt-2018-05']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '黃偉哲當選，高思博落敗', scene: { vote: '2018' }, blocks: [
        ['fact', '民進黨的黃偉哲擊敗國民黨的高思博，當選臺南市長；陳永和、林義豐、許忠信、蘇煥智等也參選。李孟諺的代理期至12月25日。', ['@vote', 'tn-nt-2022', 'tn-wiki-mayor-en']]], nums: [
        ['calc', '與2014年相比，國民黨多48,338票，民進黨少344,039票；投票率由65.88%降至64.01%。', ['@2014', '@vote']]] },
      { id: 'approval-2020', date: '2020-12-17', type: 'poll', title: '黃偉哲就任兩年施政滿意度', scene: { outline: true }, blocks: [
        ['fact', '中華亞太菁英交流協會對縣市首長執政兩週年的民調中，黃偉哲施政滿意度為78%（中央社未提供調查期間與樣本數）。', ['tn-cna-2020']]], impact: [
        ['黃偉哲', 'DPP', 'up', 'data', '中華亞太菁英交流協會', '2020年12月公布的施政滿意度調查（期間與樣本數未公布）', '施政滿意度為78%。', ['tn-cna-2020']]] },
      { id: 'nomination-2022', date: '2022-03-02', type: 'party', title: '線民風波下民進黨提名黃偉哲連任', scene: { outline: true }, blocks: [
        ['fact', '民進黨中執會通過黃偉哲、陳其邁、翁章梁的連任提名；討論時間冗長，未經表決，由黨主席蔡英文裁定通過。黃偉哲因線民風波陷入爭議，前秘書長羅文嘉指稱曾遭其監控；黃偉哲表示從未出賣黨內同志。', ['tn-tvbs-2022-nom']]], impact: [
        ['民進黨', 'DPP', 'down', 'self', '立委陳亭妃', '2022年3月2日中執會發言', '陳亭妃擔心黨若處理不當，可能讓黨成為國民黨選舉的「提款機」。', ['tn-tvbs-2022-nom']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '黃偉哲連任，勝謝龍介', scene: { vote: '2022' }, blocks: [
        ['fact', '民進黨現任市長黃偉哲擊敗國民黨的謝龍介，連任臺南市長。新頭殼報導，黃偉哲的施政民調在任內後期上升，謝龍介猛攻市府弊案。', ['@vote', 'tn-nt-2022', 'tn-ltn-2022']]], nums: [
        ['calc', '與2018年相比，國民黨多74,857票，民進黨多66,166票；投票率由64.01%降至58.68%。', ['@2018', '@vote']]] },
      { id: 'poll-2025-09', date: '2025-09-12', type: 'poll', title: '陳亭妃與謝龍介差距縮小', scene: { outline: true }, blocks: [
        ['fact', 'TVBS民調中心9月8日至12日電話訪問1,007位臺南20歲以上市民（誤差±3.1個百分點）：陳亭妃對謝龍介為41%對36%，23%未決定；若民進黨改派林俊憲，則為林32%、謝44%。與當年2月相比，陳亭妃下降7個百分點，謝龍介上升4個百分點。', ['tn-tvbs-2025-09']]], impact: [
        ['陳亭妃', 'DPP', 'down', 'view', 'TVBS報導', '2025年9月8至12日調查', 'TVBS認為陳亭妃支持度下滑與謝龍介回升，可能與民眾對颱風後救災的滿意度，以及對政府持續推動太陽能發電的態度有關；此為該報導的推測，調查本身未檢驗這些原因。', ['tn-tvbs-2025-09']]] },
      { id: 'poll-2025-11', date: '2025-11-24', type: 'poll', title: 'TVBS民調：陳亭妃領先擴大', scene: { outline: true }, blocks: [
        ['fact', 'TVBS發布的民調顯示，民進黨若提名陳亭妃，陳亭妃47%、謝龍介34%，19%未決定；若提名林俊憲，則謝龍介41%、林俊憲38%，21%未決定。與9月相比，陳亭妃回升6個百分點。報導未提供調查期間與樣本數。', ['tn-tvbs-2025-11']]], impact: [
        ['謝龍介', 'KMT', 'down', 'self', '謝龍介', '對TVBS民調的回應', '謝龍介表示民調有「一些微妙的變化」；國民黨與民眾黨中央尚未討論合作，但他預期很快達成，並認為將改變選情。報導另指出，民眾黨支持者對他的支持度較9月下降11個百分點。', ['tn-tvbs-2025-11']]] },
      { id: 'kmt-2025', date: '2025-12-24', type: 'party', title: '國民黨徵召謝龍介', scene: { outline: true }, blocks: [
        ['fact', '國民黨中央正式徵召立委謝龍介參選2026年臺南市長。謝龍介稱臺南是賴清德總統的「本命區」，是22縣市中「最艱困」的選區，並稱民眾對民進黨執政32年累積不少不滿。', ['tn-udn-2025-12']]], impact: [] },
      { id: 'primary-2026', date: '2026-01-15', type: 'party', title: '民進黨初選，陳亭妃勝出', scene: { outline: true }, blocks: [
        ['fact', '民進黨臺南市長初選民調公布，立委陳亭妃勝過立委林俊憲，將代表民進黨對決國民黨的謝龍介。民調由民進黨中央黨部與山水、精湛兩家外部單位以電話執行，比較兩人各自對上謝龍介的支持度：陳亭妃60.86%對謝龍介13.86%，林俊憲58.16%對謝龍介21.65%（初選民調，非正式選舉結果）。林俊憲表示接受結果並支持陳亭妃。', ['tn-pts-primary']],
        ['note', '陳亭妃是2018年初選落敗後，再度爭取黨內提名。', ['tn-nt-2018-03']]], impact: [
        ['賴清德', 'DPP', 'down', 'self', '國民黨參選人謝龍介', '初選後（1月17日報導）的評論', '謝龍介認為林俊憲落敗顯示賴清德總統的黨內領導出現危機、已有「跛腳現象」；這是對手陣營的說法。', ['tn-udn-0117']]] },
      { id: 'register-2026', date: '2026-09-01', type: 'event', title: '謝龍介登記，喊藍白合作', scene: { outline: true }, blocks: [
        ['fact', '謝龍介完成登記，喊出「藍白全面合作」，並承諾當選後不尋求連任。他點出官商勾結、採購弊案與廢棄物管理等問題。同日陳亭妃發表「5大觀光軸」政見影片。', ['tn-cna-0901']]], impact: [] },
      { id: 'approval-2026', date: '2026-09-15', type: 'poll', title: '天下調查：黃偉哲滿意度', scene: { outline: true }, blocks: [
        ['fact', '天下雜誌「2026年縣市調查」顯示，黃偉哲施政滿意度為70.8分，在六都市長中排第3，全國排名較去年上升10名（聯合報轉述，未說明抽樣與調查期間）。', ['tn-cw-2026']]], impact: [
        ['民進黨', 'DPP', 'up', 'data', '天下雜誌', '2026年縣市調查（期間與樣本未公布）', '現任民進黨市長的施政滿意度分數為70.8分。', ['tn-cw-2026']]] },
      { id: 'poll-2026-10', date: '2026-10-15', type: 'poll', title: '新國策民調：陳亭妃大幅領先', scene: { outline: true }, blocks: [
        ['fact', '新台灣國策智庫（凱達格蘭基金會出資）於10月13日至15日以市話訪問1,071位臺南20歲以上市民（誤差±2.99個百分點）：陳亭妃59.4%、謝龍介22.6%，17.0%無法選出任一人；70.5%受訪者看好陳亭妃當選。民眾黨支持者中，56.8%支持謝龍介、38.1%支持陳亭妃。謝龍介批評該智庫過去少發布選舉民調。', ['tn-nt-poll']]], impact: [
        ['陳亭妃', 'DPP', 'up', 'data', '新台灣國策智庫', '10月13至15日，N=1,071', '支持度領先謝龍介36.8個百分點。', ['tn-nt-poll']]] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '陳亭妃當選，首位女市長', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨的陳亭妃擊敗國民黨的謝龍介，當選臺南市長，公視稱她是臺南400年來首位女市長。謝龍介在開票後宣布敗選。', ['@vote', 'tn-pts-2026', 'tn-bt-2026']]], nums: [
        ['calc', '與2022年相比，國民黨多56,367票，民進黨多87,735票；投票率由58.68%升至64.2%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'tainan-mayor/election-1997': { facts: [
      ['維基百科條目導言稱臺南市藍綠均分裂，最終由民進黨勝出；條目未說明原因。', ['tn-wiki-1997']]], why: [] },
    'tainan-mayor/election-2001': { facts: [
      ['維基百科條目指出，這場選舉與立委選舉同日舉行，是陳水扁2000年就任總統後的第一場全國性縣市長選舉，被視為對其政府的第一輪信任投票；條目未說明許添財勝選的原因。', ['tn-wiki-2001']]], why: [] },
    'tainan-mayor/election-2005': { facts: [
      ['2005年選前，美國在台協會電報指國民黨提名人與台聯提名人都已確定，認為錢林慧君參選應會影響許添財的連任前景；結果與原因未見報導說明。', ['tn-scoop-2005']]], why: [] },
    'tainan-mayor/election-2010': { facts: [
      ['2010年10月新頭殼引述各次大選平均得票估計，大臺南地區綠營約佔55%、藍營約佔45%。', ['tn-nt-2010-10']]], why: [
      ['W', 'view', '台北時報', '選後報導（2010年11月28日）', '報導指出，民進黨自1993年起執政臺南縣，國民黨13年來未能進入臺南市政府。', ['tn-tt-2010']],
      ['W', 'self', '賴清德支持者陳中和', '受台北時報訪問', '賴清德靠黨籍與選民服務贏得支持。', ['tn-tt-2010']],
      ['L', 'self', '郭添財發言人丁仁方', '受台北時報訪問', '郭添財在新營、後壁、東山、官田等地區的表現不如預期。', ['tn-tt-2010']],
      ['L', 'view', '匿名在地組織觀察人士', '受台北時報訪問', '國民黨祕書長金溥聰未能整合黨內地方派系。', ['tn-tt-2010']]] },
    'tainan-mayor/election-2014': { facts: [
      ['中央社（Focus Taiwan）描述臺南是民進黨長期的大本營；該報導未說明賴清德勝選的原因。', ['tn-cna-2014']]], why: [] },
    'tainan-mayor/election-2018': { facts: [
      ['新頭殼2022年的回顧稱，2018年選舉時民進黨氣勢低迷，黃偉哲只小勝高思博，被視為驚險選戰；這是對選局的描述，未將其作為已檢驗的原因。', ['tn-nt-2022']]], why: [] },
    'tainan-mayor/election-2022': { facts: [
      ['新頭殼的選後報導列出當年事件：黃偉哲的施政民調在任內後期上升；長榮女大生命案相關失言、臺南鐵路地下化拆遷、爐渣掩埋場、學甲槍擊案等引發爭議；中央防疫與疫苗採購爭議影響民進黨整體形象。', ['tn-nt-2022']]], why: [
      ['L', 'view', '政治分析（自由時報引述，未具名）', '選後報導（2022年11月29日）', '65歲以上老人全額免繳健保費被視為這場選戰的關鍵議題；該報導說實際差距遠小於選前民調預測。', ['tn-ltn-2022']],
      ['W', 'view', '新頭殼', '選後報導（2022年11月26日）', '黃偉哲靠經營基層活動與推銷地方農特產提升曝光與親和力，並因推動投資（尤其半導體）與防疫使施政民調上升。', ['tn-nt-2022']]] },
    'tainan-mayor/election-2026': { facts: [
      ['公視新聞僅提到臺南向來是綠營票倉，這次延續綠色執政；未分析勝負原因。', ['tn-pts-2026']]], why: [
      ['W', 'self', '陳亭妃', '勝選感言與商業周刊報導（2026年11月28日）', '她強調自己從議員、立委一步步靠選民給機會，騎鐵馬走遍臺南37區、不打口水戰，政見包括「一個大臺南」、科技三軸產業與水質監測小組。', ['tn-bt-2026']],
      ['L', 'self', '謝龍介', '敗選感言（2026年11月28日）', '他說在資源「極度不對稱」的劣勢下落敗，但選戰讓臺南的城市問題受到關注。', ['tn-bt-2026']]] }
  });
  // ---------- 基隆市長 ----------
  Object.assign(window.TS_SOURCES, {
    'kl-cec-bel': ['中選會選舉資料庫，地方首長補選清單', 'https://db.cec.gov.tw/static/elections/list/BEL_C2.json'],
    'kl-cec-rcl': ['中選會選舉資料庫，地方首長罷免案清單', 'https://db.cec.gov.tw/static/elections/list/RCL_C2.json'],
    'kl-wiki-1997': ['維基百科「1997年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'kl-wiki-2001': ['維基百科「2001年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'kl-wiki-2005': ['維基百科「2005年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'kl-wiki-lee': ['維基百科「李進勇」條目', 'https://zh.wikipedia.org/wiki/李進勇'],
    'kl-wiki-hsu': ['維基百科「許財利」條目', 'https://zh.wikipedia.org/wiki/許財利'],
    'kl-wiki-chang': ['維基百科「張通榮」條目', 'https://zh.wikipedia.org/wiki/張通榮'],
    'kl-wiki-lin': ['維基百科「林右昌」條目', 'https://zh.wikipedia.org/wiki/林右昌'],
    'kl-wiki-hsieh': ['維基百科「謝國樑」條目', 'https://zh.wikipedia.org/wiki/謝國樑'],
    'kl-wiki-mayors': ['維基百科「基隆市市長」條目', 'https://zh.wikipedia.org/wiki/基隆市市長'],
    'kl-ltn-bye2007': ['自由時報，2007年2月20日', 'https://news.ltn.com.tw/news/focus/paper/117093'],
    'kl-pts-hsu': ['公視新聞網，許財利病逝報導（頁面標示日期為2011年8月，內容為許財利逝世）', 'https://news.pts.org.tw/article/59351'],
    'kl-pts-bye': ['公視新聞網，基隆市長補選報導（頁面標示日期為2011年8月，內容為2007年補選）', 'https://news.pts.org.tw/article/61088'],
    'kl-epoch-2009': ['大紀元，2009年12月5日', 'https://www.epochtimes.com/b5/9/12/5/n2745225.htm'],
    'kl-pts-chang2012': ['公視新聞網，2012年10月8日', 'https://news.pts.org.tw/article/223064'],
    'kl-storm-chang2015': ['風傳媒，2015年11月5日', 'https://www.storm.mg/article/73173'],
    'kl-setn-2014': ['三立新聞網，2014年10月28日', 'https://www.setn.com/news/48959'],
    'kl-newtalk-nesat': ['新頭殼，2017年7月30日', 'https://newtalk.tw/news/view/2017-07-30/93611'],
    'kl-storm-kmt2018': ['風傳媒，2018年1月28日', 'https://www.storm.mg/article/391570'],
    'kl-cna-2018': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/firstnews/201811240184.aspx'],
    'kl-ltn-tsai2020': ['自由時報，2020年6月2日', 'https://news.ltn.com.tw/news/politics/breakingnews/3184564'],
    'kl-yam-poll2022': ['匯流新聞網（CNEWS）民調報導，2022年8月4日', 'https://n.yam.com/Article/20220804533846'],
    'kl-tvbs-2022': ['TVBS新聞網，2022年選後報導', 'https://news.tvbs.com.tw/politics/1981825'],
    'kl-cna-eastshore': ['中央社，2024年2月20日', 'https://www.cna.com.tw/news/aipl/202402200242.aspx'],
    'kl-pts-eastshore': ['公視新聞網，2024年3月4日', 'https://news.pts.org.tw/article/683768'],
    'kl-cna-recall': ['中央社，2024年10月13日（罷免結果）', 'https://www.cna.com.tw/news/asoc/202410130188.aspx'],
    'kl-cna-recall2': ['中央社，2024年10月13日（罷免背景）', 'https://www.cna.com.tw/news/aipl/202410130217.aspx'],
    'kl-pts-recall': ['公視新聞網，2024年10月13日', 'https://news.pts.org.tw/article/719198'],
    'kl-twr-recall': ['報導者，2024年10月12日', 'https://www.twreporter.org/a/keelung-kuo-liang-hsieh-2024-recall-result'],
    'kl-tvbs-nonpros': ['TVBS新聞網，2025年2月19日', 'https://news.tvbs.com.tw/politics/2784784'],
    'kl-yam-nonpros2': ['yam天空新聞，2025年8月28日', 'https://n.yam.com/Article/20250828127370'],
    'kl-ltn-nom': ['自由時報，2025年12月24日', 'https://news.ltn.com.tw/news/politics/breakingnews/5288879'],
    'kl-pts-dpp': ['公視新聞網，2025年12月31日', 'https://news.pts.org.tw/article/788498'],
    'kl-udn-poll0313': ['聯合報，2026年3月13日', 'https://udn.com/news/story/124652/9377938'],
    'kl-tvbs-poll': ['TVBS民調，2026年3月', 'https://news.tvbs.com.tw/politics/3162996'],
    'kl-ltn-0514': ['自由時報，2026年5月14日', 'https://news.ltn.com.tw/news/Keelung/breakingnews/5436389'],
    'kl-mirror-poll': ['鏡新聞，2026年10月23日', 'https://www.mirrormedia.mg/story/20261023edi015'],
    'kl-ltn-poll1104': ['自由時報，2026年11月4日', 'https://news.ltn.com.tw/news/politics/breakingnews/5629585'],
    'kl-udn-scooter': ['聯合報，2026年7月30日', 'https://udn.com/news/story/7328/9659619'],
    'kl-ltn-2026res': ['自由時報，2026年11月30日', 'https://news.ltn.com.tw/news/politics/paper/1780473']
  });
  window.TS_STORIES['head/keelung-city'] = {
    seat: 'keelung-mayor',
    county: '基隆市',
    title: '基隆市長',
    dek: '基隆市長選舉中，國民黨分裂讓民進黨先後在1997年與2014年勝選，國民黨則在2001與2022年重新執政；2024年罷免案遭否決，2026年謝國樑連任。',
    impact: true,
    pollNames: ['謝國樑', '童子瑋'],
    polls: [
      ['民進黨內參民調（未具名）', '2026-02-28', 39.3, 33.1, 'kl-udn-poll0313'],
      ['TVBS（國民黨基隆市黨部委託）', '2026-03-26', 45, 30, 'kl-tvbs-poll'],
      ['大地民意（鏡新聞委託）', '2026-10-21', 36.3, 37, 'kl-mirror-poll'],
      ['艾普羅（基隆港務工會理事長委託）', '2026-11-01', 36.1, 35.6, 'kl-ltn-poll1104']],
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '李進勇當選，民進黨首度執政', scene: { vote: '1997' }, blocks: [
        ['fact', '民進黨的李進勇擊敗國民黨提名的劉文雄與無黨籍的許財利，成為基隆首位民進黨籍市長，基隆由國民黨轉為民進黨執政。', ['@vote', 'kl-wiki-1997', 'kl-wiki-lee']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '許財利回歸國民黨當選', scene: { vote: '2001' }, blocks: [
        ['fact', '1997年以無黨籍參選的許財利重回國民黨，擊敗尋求連任的李進勇，基隆由民進黨轉回國民黨。', ['@vote', 'kl-wiki-hsu', 'kl-wiki-2001']]], nums: [
        ['calc', '與1997年相比，國民黨多34,894票，民進黨少1,186票；投票率由67.04%降至63.07%。', ['@1997', '@vote']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '許財利連任', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨的許財利連任，對手包括台聯的陳建銘、親民黨的劉文雄與民進黨的王拓。', ['@vote', 'kl-wiki-2005', 'kl-wiki-hsu']]], nums: [
        ['calc', '與2001年相比，國民黨少23,908票，民進黨少69,441票；投票率由63.07%升至64.05%。', ['@2001', '@vote']]] },
      { id: 'court-2006', date: '2006-09-21', type: 'court', title: '許財利涉公車停車場購地案遭判刑', scene: { outline: true }, blocks: [
        ['fact', '許財利因公車停車場購地圖利案，2006年9月一審被判處有期徒刑七年。公視報導指出，國民黨因此對他停權，馬英九要求他辭職未果。維基百科條目記載，2006年12月國民黨青年團體發起罷免他的連署；他去世後該案不受理。', ['kl-pts-hsu', 'kl-wiki-hsu']],
        ['note', '公視報導稱，許財利在基隆市民中仍獲支持，並肯定他任內將財政赤字由約13億元降至約3億元。', ['kl-pts-hsu']]], impact: [] },
      { id: 'death-2007', date: '2007-02-19', type: 'office', title: '許財利任內逝世，市府由代理市長接任', scene: { outline: true }, blocks: [
        ['fact', '許財利於2007年2月19日在市長官邸被發現，送醫後不治，是國民黨籍市長中唯一連任成功卻未做完第二任的人。基隆市政府主任秘書許清坤先代理市長，3月1日起由內政部派任的陳重光代理，直到補選當選人上任。', ['kl-wiki-hsu', 'kl-wiki-mayors']]], impact: [] },
      { id: 'by-election-2007', date: '2007-05-12', type: 'by', title: '張通榮補選當選', scene: { outline: true }, blocks: [
        ['fact', '國民黨的張通榮在補選中勝過無黨籍的劉文雄與民進黨的施世明。公視報導稱投票率只有約四成，並指這場補選被視為當年底立委選舉與次年總統選舉的指標。', ['kl-pts-bye']],
        ['note', '中選會資料庫列有這次補選（2007年5月12日），但未收錄票數。', ['kl-cec-bel']]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '張通榮連任，林右昌縮小差距', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨的張通榮連任，擊敗民進黨的林右昌。大紀元報導指出，林右昌拿到民進黨在基隆歷來最高的得票率。', ['@vote', 'kl-epoch-2009']]], nums: [
        ['calc', '與2005年相比，國民黨多9,839票，民進黨多62,902票；投票率由64.05%降至53.04%。', ['@2005', '@vote']]] },
      { id: 'referral-2012', date: '2012-10-08', type: 'court', title: '張通榮警局關說案起訴', scene: { outline: true }, blocks: [
        ['fact', '2012年9月，張通榮應市議員請託到安樂分駐所為一名涉酒駕的廖姓女子說情，被指拍桌施壓；10月8日基隆地檢署將他起訴。公視報導說，案發前基隆已在政府施政滿意度調查中排名最後。', ['kl-pts-chang2012', 'kl-wiki-chang']],
        ['note', '維基百科條目記載國民黨隨後對他停權三個月。', ['kl-wiki-chang']]], impact: [] },
      { id: 'impeach-2013', date: '2013-07', type: 'court', title: '一審判刑與監察院彈劾未過', scene: { outline: true }, blocks: [
        ['fact', '2013年7月，一審判處張通榮有期徒刑1年8個月、緩刑5年。監察院同年提出兩次彈劾案，7月第一案以4比8未通過，8月第二案6比6同票，也未通過。2013年6月基隆中山人行陸橋斷落，他對事件的說法反覆也受到批評。', ['kl-wiki-chang']]], impact: [] },
      { id: 'court-2015', date: '2015-10-13', type: 'court', title: '關說案更一審緩刑確定', scene: { outline: true }, blocks: [
        ['fact', '2014年5月高等法院二審維持1年8個月並撤銷緩刑；2015年最高法院發回後，高院於10月更審，改以脅迫罪維持1年8個月、緩刑5年，檢方不上訴而確定。', ['kl-storm-chang2015', 'kl-wiki-chang']]], impact: [] },
      { id: 'party-2014', date: '2014-10', type: 'party', title: '國民黨撤銷黃景泰提名，改徵召謝立功', scene: { outline: true }, blocks: [
        ['fact', '時任市議長黃景泰原獲國民黨提名，因涉嫌圖利建商被調查，黨撤銷其提名與黨籍，他仍參選並被羈押；國民黨改徵召前移民署署長謝立功，形成三方競爭。', ['kl-setn-2014']],
        ['note', '三立報導引用10月自由時報與9月底TVBS民調：林右昌約四成，謝立功約15至16%，黃景泰約11至12%；約22%傾向國民黨的受訪者表示支持林右昌。報導稱選民對張通榮執政八年的不滿也是因素，並與1997年藍營分裂的情形相比。', ['kl-setn-2014']]], impact: [
        ['謝立功', 'KMT', 'down', 'data', '自由時報、TVBS民調（三立整理）', '2014年9月底至10月', '謝立功在傾向國民黨的受訪者中僅獲約37%支持；林右昌在三人民調中領先。', ['kl-setn-2014']],
        ['林右昌', 'DPP', 'up', 'view', '三立新聞網', '選前報導', '報導認為藍營分裂讓民進黨有機會在基隆改變局勢。', ['kl-setn-2014']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '林右昌當選，民進黨重返市府', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨的林右昌擊敗國民黨的謝立功與遭國民黨開除黨籍後仍參選的黃景泰，民進黨睽違13年再度執政。', ['@vote', 'kl-cna-2018']]], nums: [
        ['calc', '與2009年相比，國民黨少33,803票，民進黨多35,337票；投票率由53.04%升至63.92%。', ['@2009', '@vote']]] },
      { id: 'nesat-2017', date: '2017-07-30', type: 'event', title: '颱風前林右昌出訪蒙古', scene: { outline: true }, blocks: [
        ['fact', '2017年7月，林右昌以中華民國童軍會理事長身分赴蒙古參加亞太大露營，尼莎颱風行進加速，他提前於7月30日搭機返國。市府表示出發時依氣象預測，颱風對基隆影響較間接。維基百科條目並記載議員質疑他兩年內出國14次，市府說明其中9次為公務、5次為私人。', ['kl-newtalk-nesat', 'kl-wiki-lin']]], impact: [] },
      { id: 'party-2018', date: '2018-01-28', type: 'party', title: '國民黨初選謝立功險勝宋瑋莉', scene: { outline: true }, blocks: [
        ['fact', '國民黨基隆市長初選民調結果揭曉，謝立功以0.735個百分點的差距勝過市議長宋瑋莉，介文汲居第三；三家民調公司於1月25至27日訪問基隆市民。', ['kl-storm-kmt2018']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '林右昌連任', scene: { vote: '2018' }, blocks: [
        ['fact', '民進黨的林右昌擊敗國民黨的謝立功，成為基隆第一位連任成功的民進黨籍市長。', ['@vote', 'kl-cna-2018', 'kl-wiki-lin']]], nums: [
        ['calc', '與2014年相比，國民黨多34,331票，民進黨多1,157票；投票率由63.92%降至62.45%。', ['@2014', '@vote']]] },
      { id: 'tsai-2020', date: '2020-06-02', type: 'party', title: '傳民進黨內定蔡適應接棒', scene: { outline: true }, blocks: [
        ['fact', '2020年6月網路媒體報導民進黨內定剛連任的立委蔡適應接下林右昌、參選2022年基隆市長；蔡適應辦公室否認，稱這不是事實。', ['kl-ltn-tsai2020']]], impact: [] },
      { id: 'poll-2022', date: '2022-07-28', type: 'poll', title: '選前民調：蔡適應與謝國樑不相上下', scene: { outline: true }, blocks: [
        ['fact', '精確市場研究調查公司受匯流新聞網委託，於2022年7月27至28日訪問1,075名基隆市民：謝國樑29.5%、蔡適應30.3%；林右昌的施政滿意度為74.1%。', ['kl-yam-poll2022']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '謝國樑當選，國民黨重返市府', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨的謝國樑擊敗民進黨的蔡適應，結束民進黨八年執政；同日市議會國民黨席次由16席降為13席，民進黨由7席升至12席。', ['@vote', 'kl-tvbs-2022']]], nums: [
        ['calc', '與2018年相比，國民黨多10,255票，民進黨少30,813票；投票率由62.45%降至60.16%。', ['@2018', '@vote']]] },
      { id: 'scooter-2023', date: '2023-02', type: 'policy', title: '青年電動機車政見改版', scene: { outline: true }, blocks: [
        ['fact', '謝國樑選前提出送就業青年電動機車的政見，2023年2月改為較低價機車補助方案，受到批評。維基百科條目並記載2024年1月他提出的海濱摩天輪構想，是後來罷免行動的原因之一。', ['kl-wiki-hsieh']]], impact: [] },
      { id: 'eastshore-2024', date: '2024-02-01', type: 'event', title: '東岸商場強制點交', scene: { outline: true }, blocks: [
        ['fact', '2024年2月1日凌晨，基隆市府派警力進入東岸商場，由微風集團接手。業者主富（NET）主張2至4樓為其出資興建，指市府夜襲，並於2月2日向基隆地檢署提告，謝國樑等四名官員被列為被告；市府則表示要捍衛市有財產。', ['kl-cna-eastshore', 'kl-pts-eastshore']],
        ['note', '市府的立場是維護市有財產並重新招標。3月4日市議會臨時會上，民進黨與國民黨議員為此衝突。', ['kl-pts-eastshore']]], impact: [
        ['謝國樑', 'KMT', 'down', 'view', '中央社', '2024年10月13日罷免投票日報導', '中央社稱東岸商場爭議是罷免案的導火線。', ['kl-cna-recall2']]] },
      { id: 'recall-launch-2024', date: '2024-02-21', type: 'recall', title: '山海公民拆樑行動成立', scene: { outline: true }, blocks: [
        ['fact', '公民團體「山海公民拆樑行動」於2024年2月21日成立，3月8日開始蒐集連署，4月8日中選會核准，7月8日第二階段連署送件。領銜人為戴璟安，團體稱這是沒有政黨支持的公民行動。', ['kl-wiki-hsieh', 'kl-cna-recall2']]], impact: [] },
      { id: 'recall-2024', date: '2024-10-13', type: 'recall', title: '罷免謝國樑案否決', scene: { outline: true }, blocks: [
        ['fact', '基隆市長謝國樑的罷免案在投票中遭到否決，依法在他本屆任期內不得再被提出罷免。中央社報導不同意票86,014、同意票69,934。中選會資料庫列有此案，但未收錄票數。', ['kl-cna-recall', 'kl-pts-recall', 'kl-cec-rcl']],
        ['note', '投票前一天，報導者指出，國民黨與民眾黨動員反罷免，謝國樑陣營把罷免與捍衛中華民國、立法院連結；報導還提到基隆三十年來的衰退與年輕世代的歸屬感是罷免的背景，並指許多居民認為他「不夠好，但還不到要罷免」。', ['kl-twr-recall']]], impact: [
        ['謝國樑', 'KMT', 'mixed', 'view', '報導者', '2024年投票前報導', '報導者指他的施政評價在縣市調查中名列後段、基隆的衰退感是動員來源。', ['kl-twr-recall']],
        ['民進黨', 'DPP', 'mixed', 'self', '民進黨', '2024年10月13日', '民進黨表示近7萬名市民對謝國樑不滿，聲音不應被忽視；國民黨呼籲對方停止政治鬥爭，民眾黨則指責「綠色新威權」。', ['kl-cna-recall']]] },
      { id: 'nonpros-2025', date: '2025-02-19', type: 'court', title: '東岸商場案檢方不起訴', scene: { outline: true }, blocks: [
        ['fact', '2025年2月19日基隆地檢署認定謝國樑等12人罪嫌不足而不起訴，市府表示這證明點交程序並未違法，主富表示將聲請再議。高檢署發回後，基隆地檢署於8月27日再度不起訴。', ['kl-tvbs-nonpros', 'kl-yam-nonpros2']]], impact: [] },
      { id: 'nomination-2025', date: '2025-12-31', type: 'party', title: '民進黨提名童子瑋', scene: { outline: true }, blocks: [
        ['fact', '民進黨2025年12月31日提名基隆市議長童子瑋挑戰謝國樑；選對會24日已建議徵召他。謝國樑尋求連任。', ['kl-pts-dpp', 'kl-ltn-nom']]], impact: [] },
      { id: 'poll-2026-03', date: '2026-03-26', type: 'poll', title: '國民黨委託民調：謝國樑領先', scene: { outline: true }, blocks: [
        ['fact', 'TVBS受國民黨基隆市黨部委託，於2026年3月19至26日訪問1,086人，在有投票意願者中謝國樑45%、童子瑋30%；另一份未具名的民進黨內參民調（2月26至28日）為39.3%對33.1%。5月自由時報報導的民進黨民調則稱童子瑋知名度升到87%。', ['kl-tvbs-poll', 'kl-udn-poll0313', 'kl-ltn-0514']]], impact: [] },
      { id: 'scooter-2026', date: '2026-07-30', type: 'policy', title: '審計報告檢討電動機車補助', scene: { outline: true }, blocks: [
        ['fact', '基隆市審計部門報告指出，青年電動機車補助原計畫四年5萬輛，僅編列12億元，2026年1月因財政困難暫停，到2025年底補助約2.4萬輛；換電站也不足。市府表示將改善預算管理，財力改善後會考慮恢復。', ['kl-udn-scooter']]], impact: [] },
      { id: 'poll-2026-10', date: '2026-10-21', type: 'poll', title: '十月民調：兩人幾乎平手', scene: { outline: true }, blocks: [
        ['fact', '大地民意受鏡新聞委託，10月18至21日訪問1,075人：童子瑋37.0%、謝國樑36.3%，另有魏造文0.8%。同一調查中，50.7%同意「該換人做做看」，31.0%不同意；10月30日至11月1日艾普羅民調為謝國樑36.1%、童子瑋35.6%。', ['kl-mirror-poll', 'kl-ltn-poll1104']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '謝國樑連任', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨的謝國樑擊敗民進黨的童子瑋，另有無黨籍的魏造文參選，謝國樑連任。', ['@vote', 'kl-ltn-2026res', 'kl-mirror-poll']]], nums: [
        ['calc', '與2022年相比，國民黨多3,131票，民進黨多21,436票；投票率由60.16%升至63.38%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'keelung-mayor/election-1997': { why: [
      ['W', 'view', '維基百科條目', '條目對選舉的描述', '條目把基隆列為泛藍分裂、民進黨因而當選的縣市之一；該屆許財利以無黨籍參選。', ['kl-wiki-1997', 'kl-wiki-lee']]] },
    'keelung-mayor/election-2001': { why: [
      ['L', 'view', '維基百科條目', '條目的人物敘述', '條目稱李進勇連任失敗，原因是國民黨重新整合，加上基隆選民長期支持國民黨。', ['kl-wiki-lee']]] },
    'keelung-mayor/election-2005': { why: [
      ['W', 'view', '維基百科條目', '條目對選舉的描述', '條目稱泛綠由台聯的陳建銘單一出線、民進黨的王拓退讓，劉文雄期待藍營分票讓親民黨勝出，但僅得第三；馬英九因黨紀未替劉文雄助選。', ['kl-wiki-2005']],
      ['W', 'view', '維基百科條目', '許財利條目', '條目稱地方政治人物認為馬英九在最後階段的輔選是許財利勝選的關鍵。', ['kl-wiki-hsu']]] },
    'keelung-mayor/by-election-2007': { facts: [
      ['公視報導指出，補選被視為當年底立委選舉與次年總統選舉的指標；這是對補選意義的描述，不是對勝負的解釋。', ['kl-pts-bye']]], why: [] },
    'keelung-mayor/election-2009': { facts: [
      ['大紀元報導指出，國民黨該年全國得票低於預期；馬英九將其歸因於失業與經濟下滑，蔡英文則稱這是對馬就任一年的不信任。這些是全國層面的說法，報導未給基隆個別原因。', ['kl-epoch-2009']]], why: [] },
    'keelung-mayor/election-2014': { why: [
      ['W', 'view', '三立新聞網', '選前報導', '國民黨提名人黃景泰遭撤銷後仍參選，與謝立功分散藍營票源；報導也提到選民對張通榮八年施政的不滿。', ['kl-setn-2014']]] },
    'keelung-mayor/election-2018': { why: [
      ['W', 'view', '中央社', '選後報導', '報導以政績為主軸描述林右昌的選戰，列舉債務下降、爭取競爭型經費與輕軌構想；謝立功後期對輕軌的攻擊讓他更難爭取游離選民支持。', ['kl-cna-2018']],
      ['W', 'self', '林右昌', '當選感言', '他肯定市府團隊四年來建立起基隆的口碑，並承認民進黨在全國處於慘敗局面。', ['kl-cna-2018']]] },
    'keelung-mayor/election-2022': { facts: [
      ['民進黨林右昌任內施政滿意度在2022年7月民調中為74.1%，但民進黨提名的蔡適應仍落敗；報導未給出明確因果解釋。', ['kl-yam-poll2022', 'kl-tvbs-2022']]], why: [] },
    'keelung-mayor/election-2026': { facts: [
      ['3月TVBS民調謝國樑領先15點，10月鏡新聞與艾普羅民調兩人差距在誤差範圍內；結果謝國樑以七千多票差距勝出。', ['kl-tvbs-poll', 'kl-mirror-poll', 'kl-ltn-poll1104', 'kl-ltn-2026res']]], why: [
      ['L', 'self', '童子瑋', '敗選後受訪', '他說敗選是個人的問題，會調整腳步；報導沒有其他選後分析。', ['kl-ltn-2026res']]] }
  });
  // ---------- 新竹市長 ----------
  Object.assign(window.TS_SOURCES, {
    'hc-cec-rcl': ['中選會選舉資料庫，地方首長罷免案清單', 'https://db.cec.gov.tw/static/elections/list/RCL_C2.json'],
    'hc-cna-indict0814': ['中央社，2023年8月14日', 'https://www.cna.com.tw/news/asoc/202308140095.aspx'],
    'hc-newtalk-resign': ['新頭殼，2022年7月8日', 'https://newtalk.tw/news/view/2022-07-08/782599'],
    'hc-wiki-tsai': ['維基百科條目「蔡仁堅」（2026年12月讀取）', 'https://zh.wikipedia.org/wiki/蔡仁堅'],
    'hc-wiki-lin-tz': ['維基百科條目「林政則」（2026年12月讀取）', 'https://zh.wikipedia.org/wiki/林政則'],
    'hc-wiki-hsu': ['維基百科條目「許明財」（2026年12月讀取）', 'https://zh.wikipedia.org/wiki/許明財'],
    'hc-wiki-linjc': ['維基百科條目「林智堅」（2026年12月讀取）', 'https://zh.wikipedia.org/wiki/林智堅'],
    'hc-wiki-kao': ['維基百科條目「高虹安」（2026年12月讀取）', 'https://zh.wikipedia.org/wiki/高虹安'],
    'hc-wiki-2005': ['維基百科條目「2005年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'hc-wiki-2009': ['維基百科條目「2009年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2009年中華民國縣市長選舉'],
    'hc-wiki-2022': ['維基百科條目「2022年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/wiki/2022年中華民國直轄市長及縣市長選舉'],
    'hc-wiki-2026': ['維基百科條目「2026年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/wiki/2026年中華民國直轄市長及縣市長選舉'],
    'hc-wiki-mayors': ['維基百科條目「新竹市市長」（2026年11月29日版）', 'https://zh.wikipedia.org/wiki/新竹市市長'],
    'hc-setn-2014': ['三立新聞網，2014年10月29日', 'https://www.setn.com/news/48964'],
    'hc-bt-2014': ['今周刊，2014年12月4日', 'https://www.businesstoday.com.tw/article/category/80392/post/201412040040/'],
    'hc-cna-2018': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/firstnews/201811240192.aspx'],
    'hc-pts-lin': ['公視新聞網，2022年8月12日', 'https://news.pts.org.tw/article/594823/amp'],
    'hc-tvbs-2022': ['TVBS新聞網，2022年11月26日', 'https://news.tvbs.com.tw/politics/1967763'],
    'hc-tvbs-gallup': ['TVBS新聞網（中廣／蓋洛普民調），2022年11月12日', 'https://news.tvbs.com.tw/politics/1960365'],
    'hc-pts-2022': ['公視新聞網，2022年11月26日', 'https://news.pts.org.tw/article/762706'],
    'hc-tvbs-susp': ['TVBS新聞網，2023年9月', 'https://news.tvbs.com.tw/politics/2246703'],
    'hc-cna-indict': ['中央社，2023年8月18日', 'https://www.cna.com.tw/news/aloc/202308180340.aspx'],
    'hc-cna-2024': ['中央社，2024年7月26日', 'https://www.cna.com.tw/news/asoc/202407260241.aspx'],
    'hc-newtalk-0504': ['新頭殼，2025年5月4日', 'https://newtalk.tw/news/view/2025-05-04/968976'],
    'hc-cna-recall-prop': ['中央社，2025年7月3日', 'https://www.cna.com.tw/news/aipl/202507035003.aspx'],
    'hc-tvbs-recall': ['TVBS新聞網，2025年7月', 'https://news.tvbs.com.tw/politics/2942077'],
    'hc-twr-recall': ['報導者，2025年8月18日', 'https://www.twreporter.org/a/2025-726-recall-results'],
    'hc-pts-recall': ['公視新聞網，2025年7月', 'https://news.pts.org.tw/article/766098'],
    'hc-tvbs-recall-an': ['TVBS新聞網，2025年7月26日', 'https://news.tvbs.com.tw/politics/2938196'],
    'hc-newtalk-0726': ['新頭殼，2025年7月26日', 'https://newtalk.tw/news/view/2025-07-26/984152'],
    'hc-udn-2ndinst': ['聯合報，2025年12月17日', 'https://udn.com/news/story/124151/9207658'],
    'hc-udn-return': ['聯合報，2025年12月18日', 'https://udn.com/news/story/124151/9210198'],
    'hc-udn-kmt': ['聯合報，2025年12月27日', 'https://udn.com/news/story/124652/9228583'],
    'hc-tvbs-ho': ['TVBS新聞網，2025年12月27日', 'https://news.tvbs.com.tw/politics/3084212'],
    'hc-udn-chuang': ['中央社（經聯合新聞網轉載），2026年4月15日', 'https://udn.com/news/story/124652/9443855'],
    'hc-tvbs-poll26': ['TVBS新聞網，2026年11月5日', 'https://news.tvbs.com.tw/politics/4046219'],
    'hc-ltn-poll26': ['自由時報，2026年11月3日', 'https://news.ltn.com.tw/news/HsinchuCity/breakingnews/5628340'],
    'hc-apple-poll26': ['壹蘋新聞網，2026年9月22日', 'https://news.nextapple.com/politics/20260922/753EEDC721051AE48D322A09F6F468F5'],
    'hc-pts-2026': ['公視新聞網，2026年11月28日', 'https://news.pts.org.tw/article/837805']
  });
  window.TS_STORIES['head/hsinchu-city'] = {
    seat: 'hsinchucity-mayor',
    county: '新竹市',
    title: '新竹市長',
    dek: '新竹市自1997年起由市民直選市長：國民黨長期占優，民進黨的蔡仁堅（1997）與林智堅（2014、2018）兩度執政，2022年民眾黨的高虹安當選，2026年她以無黨籍身分在國民黨未提名下連任。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '蔡仁堅當選首位民進黨市長', scene: { vote: '1997' }, blocks: [
        ['fact', '蔡仁堅在1997年當選新竹市長，12月20日就任；三立新聞網的回顧稱他是新竹市首位、也是（至2014年）唯一的民進黨市長。', ['@vote', 'hc-wiki-tsai', 'hc-setn-2014']]] },
      { id: 'china-2000', date: '2000-10-18', type: 'china', title: '蔡仁堅赴南京出席世界科技城市會議', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，2000年10月18日蔡仁堅赴南京出席第二屆世界科技城市會議。同條目並載他2000至2003年因與聯電有關的回饋金案被起訴，2003年新竹地方法院以證據不足判無罪。', ['hc-wiki-tsai']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '林政則擊敗蔡仁堅', scene: { vote: '2001' }, blocks: [
        ['fact', '國民黨的林政則在2001年12月當選，擊敗尋求連任的蔡仁堅，12月20日就任。', ['@vote', 'hc-wiki-lin-tz', 'hc-wiki-tsai']]], impact: [
        ['蔡仁堅', 'DPP', 'down', 'view', '三立新聞網', '2014年選戰回顧', '報導稱璩美鳳被偷拍事件重挫蔡仁堅形象，時任立委的林政則挑戰成功。', ['hc-setn-2014']]], nums: [
        ['calc', '與1997年相比，國民黨多28,563票，民進黨少12,163票；投票率由63.37%升至63.91%。', ['@1997', '@vote']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '林政則連任', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨籍現任市長林政則連任，對手為民進黨籍市議員鄭貴元。', ['@vote', 'hc-wiki-2005']]], nums: [
        ['calc', '與2001年相比，國民黨多21,641票，民進黨少19,388票；投票率由63.91%降至59.6%。', ['@2001', '@vote']]] },
      { id: 'party-2009', date: '2009-04', type: 'party', title: '國民黨提名許明財', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，國民黨有六人角逐市長提名，許明財在2009年4月獲提名，呂學樟、張祖琰等人退出；民進黨提名劉俊秀，其後林修二以無黨籍登記參選。', ['hc-wiki-2009']]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '許明財當選', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨的許明財在三人競逐中當選，對手為民進黨劉俊秀與無黨籍林修二；12月20日接任。', ['@vote', 'hc-wiki-2009', 'hc-wiki-hsu']]], nums: [
        ['calc', '與2005年相比，國民黨少19,554票，民進黨多19,045票；投票率由59.6%降至56.83%。', ['@2005', '@vote']]] },
      { id: 'qianyuan-2012', date: '2012-06-27', type: 'event', title: '潛園大門門樓遭怪手拆除', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，2012年6月27日潛園大門門樓遭地主僱用的怪手無預警拆除；該處未登錄為文化資產，許明財表示無法阻止，將收集剩下建材，準備異地重建。', ['hc-wiki-hsu']]], impact: [] },
      { id: 'tsai-indep-2014', date: '2014-08-12', type: 'party', title: '蔡仁堅宣布參選、民進黨提名林智堅', scene: { outline: true }, blocks: [
        ['fact', '蔡仁堅2月27日宣布參選並爭取民進黨提名，8月12日表示不退出民進黨、仍將參選；8月13日民進黨提名林智堅；9月27日黨中評會決議開除他。法院後來判決開除無效，最高法院2017年8月11日維持。', ['hc-wiki-tsai']]], impact: [
        ['許明財', 'KMT', 'up', 'view', '三立新聞網', '10月底選情報導', '報導稱「大堅小堅」使綠營票源分裂，許明財有望連任；未來事件交易所民調為國民黨30%、林智堅24%、蔡仁堅14.3%；8月TVBS民調為許明財40%、蔡仁堅20%、林智堅16%。', ['hc-setn-2014']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '林智堅小勝許明財', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨的林智堅當選，許明財落敗，蔡仁堅以無黨籍參選；林智堅時年39歲，為該屆最年輕的縣市首長。', ['@vote', 'hc-bt-2014', 'hc-wiki-hsu']],
        ['note', '維基百科條目載，許明財2014年另因2012年財產申報不實被監察院罰款6萬元。', ['hc-wiki-hsu']]], nums: [
        ['calc', '與2009年相比，國民黨少17,103票，民進黨多7,756票；投票率由56.83%升至62.9%。', ['@2009', '@vote']]] },
      { id: 'nom-2018', date: '2018-01-31', type: 'party', title: '2018年連任戰：國民黨再提名許明財', scene: { outline: true }, blocks: [
        ['fact', '民進黨2017年11月29日提名林智堅尋求連任；國民黨2018年1月31日提名前市長許明財，市議會議長謝文進另以無黨籍宣布參選。', ['hc-wiki-linjc']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '林智堅連任', scene: { vote: '2018' }, blocks: [
        ['fact', '林智堅連任，成為新竹市首位連任成功的民進黨市長；對手為國民黨許明財與無黨籍謝文進。', ['@vote', 'hc-cna-2018']]], nums: [
        ['calc', '與2014年相比，國民黨少15,056票，民進黨多31,034票；投票率由62.9%升至65.44%。', ['@2014', '@vote']]] },
      { id: 'nom-2022', date: '2022-06-22', type: 'party', title: '民進黨徵召沈慧虹、國民黨提名林耕仁', scene: { outline: true }, blocks: [
        ['fact', '2022年6月22日，民進黨徵召沈慧虹，國民黨提名在黨內民調勝出的林耕仁。7月11日民眾黨提名高虹安。', ['hc-wiki-2022']]], impact: [] },
      { id: 'resign-2022', date: '2022-07-08', type: 'office', title: '林智堅請辭，陳章賢代理市長', scene: { outline: true }, blocks: [
        ['fact', '林智堅為參選桃園市長，7月8日正式辭去新竹市長（新頭殼報導；維基百科內文另作7月6日）；副市長沈慧虹7月3日已先請辭參選。市府秘書長陳章賢出任代理市長，至12月25日高虹安就任。', ['hc-newtalk-resign', 'hc-wiki-linjc', 'hc-wiki-mayors']]], impact: [] },
      { id: 'stadium-2022', date: '2022-07-22', type: 'event', title: '新竹棒球場開幕受傷事件', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，整修後的新竹市立棒球場（報導工程費約12億元）未完成驗收即開幕，球員工會曾提出27項缺失；7月22日開幕賽多名球員受傷，富邦悍將林哲瑄左肩盂唇撕裂開刀，林智堅表示願負責醫療費用。', ['hc-wiki-linjc']]], impact: [] },
      { id: 'thesis-2022', date: '2022-08-12', type: 'event', title: '論文風波，林智堅退出桃園市長選舉', scene: { outline: true }, blocks: [
        ['fact', '7月5日國民黨臺北市議員王鴻薇指林智堅的中華大學碩士論文與竹科管理局案雷同；8月9日臺灣大學撤銷其碩士學位，8月24日中華大學亦認定抄襲並撤銷。8月12日民進黨選對會後，林智堅宣布退出桃園市長選舉，改由鄭運鵬接棒，並表示要另一戰場捍衛清白。', ['hc-wiki-linjc', 'hc-pts-lin']],
        ['note', '2023年1月19日教育部駁回中華大學案申訴，2月14日他表示接受並撤回臺大案申訴；2023年6月9日他與檢舉人余正煌和解並捐款30萬元。維基百科條目未記載刑事起訴或判決。', ['hc-wiki-linjc']]], impact: [] },
      { id: 'thesis-kao-2022', date: '2022-09-20', type: 'event', title: '高虹安論文被指涉及抄襲', scene: { outline: true }, blocks: [
        ['fact', '9月20日《鏡週刊》報導高虹安的博士論文涉抄襲資策會的資料；資策會10月25日提出自訴，指她違反著作權法。', ['hc-wiki-kao']]], impact: [
        ['高虹安', 'TPP', 'unclear', 'view', 'TVBS新聞網選後特稿', '2022年11月26日', '特稿稱論文、兼職與助理爭議損及形象，但她的支持度沒有崩盤；文章認為這使反民進黨與忠實支持者集結。', ['hc-tvbs-2022']]] },
      { id: 'poll-2022', date: '2022-11-11', type: 'poll', title: '中廣／蓋洛普民調：三強互有領先', scene: { outline: true }, blocks: [
        ['fact', '中廣與蓋洛普11月8至11日的民調：高虹安25.6%、沈慧虹23.38%、林耕仁17.35%，未表態26.29%。', ['hc-tvbs-gallup']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '高虹安當選，竹市首位民眾黨市長', scene: { vote: '2022' }, blocks: [
        ['fact', '民眾黨的高虹安當選，擊敗民進黨沈慧虹與國民黨林耕仁，成為新竹市首位女市長，12月25日就任。', ['@vote', 'hc-pts-2022', 'hc-wiki-kao']]], nums: [
        ['calc', '與2018年相比，國民黨少21,117票，民進黨少29,848票；投票率由65.44%降至62.94%。', ['@2018', '@vote']]] },
      { id: 'defendant-2022', date: '2022-12-16', type: 'court', title: '助理費案：高虹安被列為被告', scene: { outline: true }, blocks: [
        ['fact', '12月15至16日檢方搜索並約談高虹安，16日她被改列被告，以60萬元交保。', ['hc-wiki-kao']]], impact: [] },
      { id: 'indict-2023', date: '2023-08-14', type: 'court', title: '高虹安被起訴，民眾黨停權', scene: { outline: true }, blocks: [
        ['fact', '臺北地檢署8月14日依貪污治罪條例起訴高虹安與助理等5人，指她在立委任內詐領助理費與加班費。', ['hc-cna-indict0814']],
        ['fact', '民眾黨中評會2023年9月18日決議停權，判決確定無罪前不得申請恢復黨權；高虹安表示她已自請停權。', ['hc-tvbs-susp']]], impact: [] },
      { id: 'verdict-2024', date: '2024-07-26', type: 'court', title: '一審判7年4月，停職並退出民眾黨', scene: { outline: true }, blocks: [
        ['fact', '臺北地方法院判處高虹安7年4個月、褫奪公權4年；內政部依法停止她的市長職務，副市長邱臣遠代理，她宣布即刻退出民眾黨並表示上訴。', ['hc-cna-2024', 'hc-wiki-mayors']]], impact: [] },
      { id: 'recall-2025', date: '2025-07-26', type: 'recall', title: '高虹安罷免案未通過', scene: { outline: true }, blocks: [
        ['fact', '新竹地區罷免團體2025年5月4日送交罷免高虹安的二階連署書5萬1,419份；中央社稱提議人領銜人為戴振博，理由書列出市政滿意度、未完成工程、限制性招標、勞檢進度與涉貪案件等七點，高虹安在答辯書中逐項反駁，並表示未判決確定的案件不應作為罷免理由。', ['hc-newtalk-0504', 'hc-cna-recall-prop']],
        ['fact', '7月26日投票，罷免案未通過。TVBS與公視報導的票數為同意86,291票、不同意124,360票；罷免須同意票多於不同意票，且達選舉人總數四分之一（TVBS列門檻為90,078票）。同日另有24件罷免案（均為國民黨立委）全數未通過。', ['hc-tvbs-recall', 'hc-pts-recall']],
        ['note', '中選會資料庫列有這次罷免案，但未收錄票數。', ['hc-cec-rcl']]], impact: [
        ['高虹安', 'IND', 'up', 'self', '高虹安', '開票後書面聲明（新頭殼）', '她表示多數市民投下不同意票，是對她個人、市府團隊與改革方向的支持；並稱罷免期間的對立與仇恨言論，是她從政以來社會氛圍最令人痛苦的時刻。', ['hc-newtalk-0726', 'hc-twr-recall']],
        ['高虹安', 'IND', 'unclear', 'view', 'TVBS新聞網記者劉庭宇', '7月26日開票前後分析', '分析稱這是她政治生涯的關鍵轉折點，後續是否能在2026年尋求連任，仍取決於助理費案；若貪污案定讞，她將失去參選資格。', ['hc-tvbs-recall-an']]] },
      { id: 'appeal-2025', date: '2025-12-16', type: 'court', title: '二審改判貪污無罪，高虹安復職', scene: { outline: true }, blocks: [
        ['fact', '臺灣高等法院撤銷貪污罪有罪判決，認定無貪污犯意，改依使公務員登載不實判處6個月、得易科罰金；內政部准予復職，高虹安12月18日回市府上班，停職約1年5個月。', ['hc-udn-2ndinst', 'hc-udn-return']],
        ['fact', '高檢署評估上訴，維基百科條目載其於2026年1月提出上訴。她12月17日受訪時表示尚未討論、也沒有思考是否重回民眾黨，先專注市政。', ['hc-udn-2ndinst', 'hc-udn-return', 'hc-wiki-kao']]], impact: [] },
      { id: 'kmt-yield-2025', date: '2025-12-26', type: 'party', title: '國民黨表態禮讓高虹安', scene: { outline: true }, blocks: [
        ['fact', '國民黨副主席兼秘書長李乾龍受訪表示，新竹市長選舉國民黨不推派候選人、禮讓現任的高虹安，並稱這是藍白合作的一環；前國民黨發言人何志勇表示除非民眾黨承諾2028年禮讓，否則不退選，並可能面臨黨紀處分。高虹安對國民黨表達感謝。', ['hc-udn-kmt', 'hc-tvbs-ho']]], impact: [] },
      { id: 'dpp-2026', date: '2026-04-15', type: 'party', title: '民進黨提名莊競程', scene: { outline: true }, blocks: [
        ['fact', '民進黨中執會提名前立委莊競程挑戰高虹安，賴清德主席到場；莊競程說要「重新打穩」竹市市政地基。', ['hc-udn-chuang']]], impact: [] },
      { id: 'poll-2026', date: '2026-11-03', type: 'poll', title: '選前民調：領先幅度差距甚大', scene: { outline: true }, blocks: [
        ['fact', '循證民調（受託於Newtalk）10月28至29日：高虹安38.1%、莊競程36.1%；TVBS民調中心（受託於陳毓麒教授）10月27至31日：高虹安46%、莊競程31%，何志勇2%；匯流新聞網民調9月10至13日三人對決：高虹安49.5%、莊競程25.7%、何志勇6.1%。', ['hc-ltn-poll26', 'hc-tvbs-poll26', 'hc-apple-poll26']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '高虹安以無黨籍連任', scene: { vote: '2026' }, blocks: [
        ['fact', '無黨籍的現任市長高虹安連任，對手為民進黨莊競程；國民黨未提名，前國民黨發言人何志勇以無黨籍參選。她任期自12月25日起，是新竹市首位連任的女市長。', ['@vote', 'hc-pts-2026', 'hc-wiki-mayors', 'hc-wiki-2026']]], nums: [
        ['calc', '與2022年相比，民進黨多11,497票；投票率由62.94%降至62.51%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'hsinchucity-mayor/election-1997': { why: [
      ['W', 'view', '維基百科條目', '條目敘述（未註明評論者）', '條目稱蔡仁堅因獲新黨大老許歷農站臺支持而當選。', ['hc-wiki-2005']]] },
    'hsinchucity-mayor/election-2001': { why: [
      ['W', 'view', '三立新聞網', '2014年選戰回顧', '璩美鳳偷拍事件重挫蔡仁堅形象，林政則得以勝選。', ['hc-setn-2014']]] },
    'hsinchucity-mayor/election-2005': { facts: [
      ['維基百科條目稱，林政則民調全程在五成以上，鄭貴元只有一成多；該年國民黨在23個縣市長席次中贏得14席。條目沒有進一步解釋勝選原因。', ['hc-wiki-2005']]], why: [] },
    'hsinchucity-mayor/election-2009': { facts: [
      ['維基百科條目指林政則支持度頗高，2005年連任獲近七成選票；民進黨提名劉俊秀，林修二以無黨籍參選。TVBS（11月2日）、聯合報（11月4日）與中國時報（10月12日）民調均為許明財領先。', ['hc-wiki-2009']]], why: [] },
    'hsinchucity-mayor/election-2014': { facts: [
      ['三立新聞網10月底報導稱「大堅小堅」使綠營分裂，許明財有望連任，且兩個多月前TVBS民調許明財領先；結果卻由林智堅當選，市長由國民黨轉為民進黨。', ['hc-setn-2014']]], why: [
      ['W', 'view', '《今周刊》', '選後報導', '報導稱媒體多將青年參政歸因於太陽花學運效應、年輕人踴躍投票；臺中市長當選人林佳龍稱馬政府沒辦法體會與回應社會力量，導致選舉時迸發更大能量。', ['hc-bt-2014']]] },
    'hsinchucity-mayor/election-2018': { why: [
      ['W', 'view', '中央社', '開票當晚報導', '報導稱林智堅以優良政績獲得選民認同，主打歡樂正向選戰與「明日新竹」，受年輕選民支持。', ['hc-cna-2018']]] },
    'hsinchucity-mayor/election-2022': { why: [
      ['W', 'view', 'TVBS新聞網特稿', '開票當晚', '特稿稱高虹安獲郭台銘延攬、柯文哲看好，科技背景契合竹科城市形象並吸引年輕選民；民進黨的持續攻擊使她維持曝光，藍白棄保使選情成為「雙虹」對決。同文也指她的競選團隊缺乏經驗、部分民調中沈慧虹曾追近甚至超前。', ['hc-tvbs-2022']]] },
    'hsinchucity-mayor/election-2026': { facts: [
      ['國民黨2025年12月宣布禮讓高虹安、不提名，前國民黨發言人何志勇仍表示要參選；選前三家民調（TVBS、循證、匯流）均顯示高虹安領先，幅度由2到24個百分點不等。我們未找到來源評斷勝選原因。', ['hc-udn-kmt', 'hc-tvbs-ho', 'hc-tvbs-poll26', 'hc-ltn-poll26', 'hc-apple-poll26']]], why: [] }
  });
  // ---------- 新竹縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'hx-wiki-cct': ['維基百科條目「鄭朝方」', 'https://zh.wikipedia.org/wiki/鄭朝方'],
    'hx-wiki-1997': ['維基百科條目「1997年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'hx-wiki-2001': ['維基百科條目「2001年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'hx-wiki-2005': ['維基百科條目「2005年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'hx-wiki-2009': ['維基百科條目「2009年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2009年中華民國縣市長選舉'],
    'hx-wiki-2014': ['維基百科條目「2014年中華民國地方公職人員選舉」', 'https://zh.wikipedia.org/wiki/2014年中華民國地方公職人員選舉'],
    'hx-wiki-2018': ['維基百科條目「2018年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/wiki/2018年中華民國直轄市長及縣市長選舉'],
    'hx-wiki-2022': ['維基百科條目「2022年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/wiki/2022年中華民國直轄市長及縣市長選舉'],
    'hx-wiki-lin': ['維基百科條目「林光華」', 'https://zh.wikipedia.org/wiki/林光華'],
    'hx-wiki-cheng': ['維基百科條目「鄭永金」', 'https://zh.wikipedia.org/wiki/鄭永金'],
    'hx-wiki-chiu': ['維基百科條目「邱鏡淳」', 'https://zh.wikipedia.org/wiki/邱鏡淳'],
    'hx-storm-2014a': ['風傳媒，2014年8月12日', 'https://www.storm.mg/article/34575'],
    'hx-ltn-2014': ['自由時報，2014年9月13日', 'https://news.ltn.com.tw/news/politics/breakingnews/1105287'],
    'hx-setn-2014': ['三立新聞網，2014年11月6日', 'https://www.setn.com/news/48097'],
    'hx-storm-2015': ['風傳媒，2015年9月4日', 'https://www.storm.mg/article/64446'],
    'hx-pts-2018': ['公視新聞網，2018年6月13日', 'https://news.pts.org.tw/article/396752'],
    'hx-storm-2018': ['風傳媒，2018年6月13日', 'https://www.storm.mg/article/448883'],
    'hx-cna-2018': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/firstnews/201811240168.aspx'],
    'hx-bt-2022': ['今周刊（Business Today），2022年11月26日', 'https://www.businesstoday.com.tw/article/category/183015/post/202211220026/'],
    'hx-tvbs-2026jan': ['TVBS，2026年1月6日', 'https://news.tvbs.com.tw/politics/3092764'],
    'hx-udn-primary': ['聯合報，2026年3月28日', 'https://udn.com/news/story/124652/9408965'],
    'hx-udn-apr': ['聯合報，2026年4月（公信力民調）', 'https://udn.com/news/story/124652/9462779'],
    'hx-pts-dpp': ['公視新聞網，2026年6月10日', 'https://news.pts.org.tw/article/812446'],
    'hx-ettoday-dpp': ['ETtoday，2026年6月9日', 'https://www.ettoday.net/news/20260609/3180555.htm'],
    'hx-cna-tpp': ['中央社，2026年9月6日', 'https://cna.com.tw/news/aloc/202609060083.aspx'],
    'hx-newtalk-sep': ['新頭殼，2026年9月21日', 'https://newtalk.tw/news/view/2026-09-21/1061013'],
    'hx-tvbs-nov': ['TVBS，2026年11月（年代民調中心）', 'https://news.tvbs.com.tw/politics/4049548'],
    'hx-storm-nov': ['風傳媒，2026年11月（年代民調）', 'https://www.storm.mg/article/11180991'],
    'hx-ltn-nov': ['自由時報，2026年11月（台灣公共政策研究學會民調）', 'https://news.ltn.com.tw/news/politics/breakingnews/5638307'],
    'hx-cna-oct': ['中央社，2026年10月4日', 'https://cna.com.tw/news/aipl/202610040118.aspx'],
    'hx-bt-2026': ['今周刊（Business Today），2026年11月29日', 'https://www.businesstoday.com.tw/article/category/183027/post/202611280015/']
  });
  window.TS_STORIES['head/hsinchu-county'] = {
    seat: 'hsinchucounty-mayor',
    county: '新竹縣',
    title: '新竹縣長',
    dek: '從1997年民進黨靠藍營分裂奪下縣政，到鄭永金父子在2001年與2026年先後促成政黨輪替，新竹縣長之爭多次與國民黨內部分歧有關。',
    impact: true,
    pollNames: ['鄭朝方', '徐欣瑩'],
    polls: [
      ['美麗島電子報', '2026-01-02', 35.1, 37.2, 'hx-tvbs-2026jan'],
      ['全國公信力民意調查', '2026-04-18', 27.3, 38.7, 'hx-udn-apr'],
      ['年代民調中心', '2026-09-18', 35.1, 28.7, 'hx-newtalk-sep'],
      ['年代民調中心', '2026-11-10', 36.9, 28.6, 'hx-tvbs-nov']],
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '林光華當選，藍營分裂', scene: { vote: '1997' }, blocks: [
        ['fact', '民進黨林光華當選縣長。國民黨提名鄭永金，邱鏡淳脫黨以無黨籍身分參選，另有無黨籍的徐能安。', ['@vote', 'hx-wiki-1997', 'hx-wiki-chiu']]] },
      { id: 'court-2001', date: '2001-01', type: 'court', title: '林光華遭起訴', scene: { outline: true }, blocks: [
        ['fact', '2001年1月，檢方因一所專科學校的告發，以賄賂罪起訴林光華、其妻黃月紅與縣議員鄭美琴。2003年地方法院判決無罪，高等法院駁回檢方上訴，維持無罪。', ['hx-wiki-lin']],
        ['note', '以上為維基百科條目所述，該條目標示需補充可靠來源。', ['hx-wiki-lin']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '鄭永金打敗林光華', scene: { vote: '2001' }, blocks: [
        ['fact', '國民黨立委鄭永金擊敗連任的民進黨縣長林光華，縣長由民進黨轉回國民黨。鄭永金於2001年12月20日就任。', ['@vote', 'hx-wiki-2001', 'hx-wiki-cheng']],
        ['fact', '邱鏡淳條目稱，邱、鄭曾約定由鄭先任一任，邱沒有參選。', ['hx-wiki-chiu']]], nums: [
        ['calc', '與1997年相比，國民黨多48,044票，民進黨多26,541票；投票率由71.81%降至70.38%。', ['@1997', '@vote']]] },
      { id: 'provincial-2004', date: '2004-10', type: 'office', title: '林光華出任省府主席', scene: { outline: true }, blocks: [
        ['fact', '2004年10月，林光華接任第18任臺灣省政府主席，任至2006年1月（條目內文與資訊框日期相差一天）。', ['hx-wiki-lin']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '鄭永金連任', scene: { vote: '2005' }, blocks: [
        ['fact', '鄭永金以國民黨與親民黨聯合提名連任，對手是時任省府主席、民進黨的林光華。', ['@vote', 'hx-wiki-2005']],
        ['fact', '邱鏡淳原探索由民進黨支持挑戰鄭永金，後轉入親民黨謀求參選；親民黨禮讓國民黨後，他為鄭永金站臺，選後隨親民黨立委返回國民黨。', ['hx-wiki-2005', 'hx-wiki-chiu']]], nums: [
        ['calc', '與2001年相比，國民黨多44,417票，民進黨少20,383票；投票率由70.38%升至71.12%。', ['@2001', '@vote']]] },
      { id: 'expel-2009', date: '2009-10-27', type: 'party', title: '鄭永金遭國民黨撤銷黨籍', scene: { outline: true }, blocks: [
        ['fact', '鄭永金與其妻支持脫黨的縣議長張碧琴，而非國民黨提名的邱鏡淳；10月27日國民黨撤銷鄭永金夫婦黨籍，並處分另外34名為張碧琴助選的黨員。', ['hx-wiki-2009', 'hx-wiki-cheng']]], impact: [] },
      { id: 'search-2009', date: '2009-12-01', type: 'court', title: '檢方搜索張碧琴競選總部', scene: { outline: true }, blocks: [
        ['fact', '12月1日，檢方搜索張碧琴競選總部，帶回43人。', ['hx-wiki-2009']],
        ['note', '維基百科條目稱此舉被廣泛視為在投票前最後幾天對張碧琴不利。', ['hx-wiki-2009']]], impact: [
        ['張碧琴', 'IND', 'down', 'view', '維基百科條目', '條目的描述', '條目稱此事被廣泛視為在選前傷害張碧琴，未引用民調。', ['hx-wiki-2009']]] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '邱鏡淳當選', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨提名的邱鏡淳當選。無黨籍的張碧琴由鄭永金夫婦支持，民進黨提名彭紹瑾，另有無黨籍曾錦祥。邱鏡淳於2009年12月20日接任。', ['@vote', 'hx-wiki-2009', 'hx-wiki-chiu']]], nums: [
        ['calc', '與2005年相比，國民黨少59,861票，民進黨多89票；投票率由71.12%降至69.49%。', ['@2005', '@vote']]] },
      { id: 'restore-2011', date: '2011-11', type: 'party', title: '鄭永金黨籍恢復', scene: { outline: true }, blocks: [
        ['fact', '2011年11月，鄭永金出任馬英九、吳敦義與徐欣瑩在新竹縣聯合競選總部的選舉指導委員會會長，國民黨恢復其黨籍。', ['hx-wiki-cheng']]], impact: [] },
      { id: 'leave-2014', date: '2014-08-13', type: 'party', title: '鄭永金脫黨參選', scene: { outline: true }, blocks: [
        ['fact', '據風傳媒8月12日報導，鄭永金將於13日宣布退出國民黨，以無黨籍身分參選縣長，挑戰國民黨籍的現任縣長邱鏡淳，主打恢復發放老人年金。報導引述接近鄭永金的人士稱，曾永權、金溥聰等人曾多次勸退。', ['hx-storm-2014a']],
        ['fact', '9月13日，國民黨新竹縣黨部主委劉敏謙公開批評鄭永金與民進黨結盟，並轉述黨主席馬英九認為應共同唾棄他；鄭陣營要求拿出證據。自由時報稱他執意退黨參選；維基百科鄭永金條目則稱國民黨中常會通過開除他，兩者說法不一。', ['hx-ltn-2014', 'hx-wiki-cheng']]], impact: [] },
      { id: 'campaign-2014', date: '2014-11-06', type: 'policy', title: '年金與債務之爭', scene: { outline: true }, blocks: [
        ['fact', '選前三立報導，鄭永金主張延續並擴大65歲以上每人6000元的敬老津貼，邱鏡淳則主張排除資產500萬元以上者；邱稱接手約422億元債務，鄭永金回應稱邱談債務太多、做事太少，未直接否認數字。民進黨未提名，蔡英文表態支持鄭永金。', ['hx-setn-2014']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '邱鏡淳連任', scene: { vote: '2014' }, blocks: [
        ['fact', '國民黨的邱鏡淳連任，擊敗無黨籍的鄭永金；民進黨未提名，蔡英文表態支持鄭永金。', ['@vote', 'hx-wiki-chiu', 'hx-wiki-2014', 'hx-setn-2014']]], nums: [
        ['calc', '與2009年相比，國民黨多27,158票；投票率由69.49%降至68.76%。', ['@2009', '@vote']]] },
      { id: 'court-2015', date: '2015-09-04', type: 'court', title: '邱鏡淳選罷法案判刑', scene: { outline: true }, blocks: [
        ['fact', '2015年8月3日，監察院彈劾鄭永金（維基百科條目稱，因其任縣長期間持有一家建設公司逾一成股份）。9月4日，新竹地方法院依選罷法判邱鏡淳有期徒刑4月、褫奪公權1年；起因是2014年11月25日政見會上暗指鄭永金收回扣，邱表示將上訴。', ['hx-storm-2015', 'hx-wiki-cheng']]], impact: [] },
      { id: 'dpp-nom-2018', date: '2018-04-25', type: 'party', title: '民進黨提名鄭朝方', scene: { outline: true }, blocks: [
        ['fact', '民進黨於4月25日提名鄭永金之子鄭朝方參選。', ['hx-wiki-2018', 'hx-storm-2018']]], impact: [] },
      { id: 'kmt-nom-2018', date: '2018-06-13', type: 'party', title: '國民黨徵召楊文科，林為洲不服', scene: { outline: true }, blocks: [
        ['fact', '國民黨原定以全民調決定人選，後在中常會改以徵召方式提名副縣長楊文科。領先黨內調查的立委林為洲落選後哽咽，稱制度不公，並表示將自行做民調；後來他退選，藍營整合。', ['hx-pts-2018', 'hx-storm-2018', 'hx-cna-2018']],
        ['fact', '鄭朝方稱楊文科獲提名，代表民國黨主席徐欣瑩成為主要對手。', ['hx-storm-2018']]], impact: [
        ['楊文科', 'KMT', 'unclear', 'self', '楊文科、林為洲、鄭朝方', '2018年6月受訪', '林為洲稱提名不公；鄭朝方稱國民黨未落實民主提名，可能削弱支持者信心；楊文科稱國民黨若參選會參選到底。三人說法均未附調查數據。', ['hx-pts-2018', 'hx-storm-2018']]] },
      { id: 'rice-2018', date: '2018-11', type: 'event', title: '徐欣瑩陣營涉送米賄選', scene: { outline: true }, blocks: [
        ['fact', '中央社報導，投票前一週傳出涉及徐欣瑩的送米賄選疑案，其陣營設法滅火，報導稱看來未影響投票；她在開票時落後。', ['hx-cna-2018']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '楊文科當選', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨的楊文科當選，對手是民國黨的徐欣瑩與民進黨的鄭朝方。楊文科為資深公務員，前任副縣長，首次參選。', ['@vote', 'hx-cna-2018']]], nums: [
        ['calc', '與2014年相比，國民黨少16,432票；投票率由68.76%降至67.95%。', ['@2014', '@vote']]] },
      { id: 'legis-2020', date: '2020-01-11', type: 'event', title: '鄭朝方參選立委落敗', scene: { outline: true }, blocks: [
        ['fact', '2020年1月11日，鄭朝方在新竹縣第2選區參選立委落敗，2022年當選竹北市長。', ['hx-bt-2026', 'hx-wiki-cct']]], impact: [] },
      { id: 'nom-2022', date: '2022-03-30', type: 'party', title: '楊文科獲提名連任，民進黨徵召周江杰', scene: { outline: true }, blocks: [
        ['fact', '國民黨於3月30日提名現任縣長楊文科；民進黨在8月10日徵召周江杰。', ['hx-wiki-2022']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '楊文科連任', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨的楊文科連任，對手包括民進黨的周江杰。', ['@vote', 'hx-bt-2022']]], nums: [
        ['calc', '與2018年相比，國民黨多55,785票，民進黨多5,513票；投票率由67.95%降至58.98%。', ['@2018', '@vote']]] },
      { id: 'lin-withdraw-2026', date: '2026-01-06', type: 'party', title: '林思銘退出，藍營剩徐欣瑩與陳見賢', scene: { outline: true }, blocks: [
        ['fact', 'TVBS報導，楊文科任期屆滿；立委林思銘以黨內團結為由退出，國民黨初選有立委徐欣瑩與副縣長陳見賢等人；民調另測試民進黨推出竹北市長鄭朝方的情境。', ['hx-tvbs-2026jan']],
        ['fact', '美麗島電子報2025年12月30、31日及2026年1月2日調查：徐欣瑩37.2%、鄭朝方35.1%。', ['hx-tvbs-2026jan']]], impact: [
        ['鄭朝方', 'DPP', 'unclear', 'view', '精神科醫師沈政男', 'TVBS報導引述', '他表示差距在誤差範圍內，縣內藍大於綠，國民黨是否團結是關鍵。', ['hx-tvbs-2026jan']]] },
      { id: 'primary-2026', date: '2026-03-28', type: 'party', title: '國民黨初選徐欣瑩險勝', scene: { outline: true }, blocks: [
        ['fact', '國民黨先黨員投票、再參考三份民調，徐欣瑩以50.634%對49.366%勝過陳見賢；陳見賢黨員票較多，但三份民調（艾普羅、公信力、世新大學）均由徐欣瑩領先。楊文科呼籲黨員接受結果、團結。', ['hx-udn-primary']]], impact: [] },
      { id: 'poll-2026apr', date: '2026-04-18', type: 'poll', title: '公信力民調：徐欣瑩領先擴大', scene: { outline: true }, blocks: [
        ['fact', '全國公信力民調（4月16至18日，1072份有效樣本）：徐欣瑩38.7%、鄭朝方27.3%，差距由1月的5.5點擴大為11.4點；未表態者45.2%。聯合報解讀為國民黨初選後整合所致，屬媒體詮釋。', ['hx-udn-apr']]], impact: [
        ['徐欣瑩', 'KMT', 'up', 'view', '聯合報', '對該民調的解讀', '報導認為領先擴大與初選後國民黨整合、與楊文科合作有關。', ['hx-udn-apr']]] },
      { id: 'dpp-nom-2026', date: '2026-06-10', type: 'party', title: '民進黨徵召鄭朝方', scene: { outline: true }, blocks: [
        ['fact', '民進黨於6月10日提名竹北市長鄭朝方，賴清德為他披上背帶。公視稱他遲疑數月、5月下旬才答應；媒體人王瑞德公開質疑放棄竹北、改選縣長的布局。', ['hx-pts-dpp', 'hx-ettoday-dpp']]], impact: [] },
      { id: 'tpp-2026', date: '2026-09', type: 'party', title: '竹縣藍白合破局', scene: { outline: true }, blocks: [
        ['fact', '9月，民眾黨宣布新竹縣各級選舉不再受藍白合作協議約束，稱國民黨與徐欣瑩未履行承諾、傷害互信；國民黨新竹縣黨部稱黨員提醒函為例行規定。起因是竹北市長選舉，國民黨與民眾黨均登記提名人。', ['hx-cna-tpp']],
        ['fact', '年代民調中心11月8至10日調查：鄭朝方獲33%民眾黨支持者、徐欣瑩約26%。', ['hx-storm-nov']]], impact: [
        ['徐欣瑩', 'KMT', 'mixed', 'data', '年代民調中心', '11月8至10日調查1069人', '調查顯示民眾黨支持者的選擇為鄭朝方32.9%、徐欣瑩26.0%；調查未測試破局本身的影響。', ['hx-storm-nov']]] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '鄭朝方當選，政黨輪替', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨的鄭朝方當選，對手為國民黨徐欣瑩與無黨籍朱定瑀。今周刊稱這結束國民黨25年的執政，鄭朝方的父親鄭永金在2001年為國民黨奪回縣長。', ['@vote', 'hx-bt-2026']]], nums: [
        ['calc', '與2022年相比，國民黨少40,877票，民進黨多90,701票；投票率由58.98%升至64.69%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'hsinchucounty-mayor/election-1997': { why: [
      ['W', 'view', '維基百科條目', '條目導言', '條目將新竹縣列為「因泛藍分裂導致民進黨當選」的縣市之一。', ['hx-wiki-1997']]] },
    'hsinchucounty-mayor/election-2001': { facts: [
      ['鄭永金、邱鏡淳曾傳約定鄭先任一任；林光華在選前已遭起訴。這是背景，來源未將其作為勝負的原因。', ['hx-wiki-chiu', 'hx-wiki-lin']]], why: [] },
    'hsinchucounty-mayor/election-2005': { why: [
      ['L', 'view', '維基百科條目「林光華」', '條目內文', '條目將林光華落敗歸因於陳水扁政府聲望不佳，以及失去現任優勢。', ['hx-wiki-lin']]] },
    'hsinchucounty-mayor/election-2009': { facts: [
      ['鄭永金夫婦支持的無黨籍張碧琴與國民黨提名的邱鏡淳分裂藍營，民進黨彭紹瑾得票略高於張碧琴；來源未將此作為勝負原因。', ['hx-wiki-2009']]], why: [] },
    'hsinchucounty-mayor/election-2014': { facts: [
      ['選前爭議包括老人年金與縣府債務；來源沒有選後對勝負原因的分析。', ['hx-setn-2014']]], why: [] },
    'hsinchucounty-mayor/election-2018': { facts: [
      ['中央社指出，楊文科在多數民調落後徐欣瑩，但新竹長期偏藍，國民黨縣黨部主委陳見賢認為藍營若整合集中，勝算很高；中央社同時提到前縣長邱鏡淳任內福利刪減與土地增值稅爭議對楊文科不利。', ['hx-cna-2018']]], why: [
      ['W', 'view', '中央社', '選後報導', '中央社報導藍營在林為洲退選後整合，投票前一週又傳出涉及徐欣瑩的送米賄選疑案，她落後；報導未明確將此列為勝負原因。', ['hx-cna-2018']]] },
    'hsinchucounty-mayor/election-2022': { why: [
      ['W', 'self', '楊文科', '報導訪談', '他稱完成154項政見中的142項，並提及稅收與招商成績，感謝縣民肯定四年施政。', ['hx-bt-2022']]] },
    'hsinchucounty-mayor/election-2026': { facts: [
      ['今周刊報導，國民黨與民眾黨在竹北市長選舉各自提名，民眾黨宣布縣內選舉不受藍白協議約束；但報導並未直接以此解釋縣長結果。', ['hx-bt-2026']]], why: [
      ['W', 'self', '鄭朝方', '勝選談話與競選政見', '他以竹北市長任內政績為模範，強調交通，並提出65歲以上全額補助健保費等政見。今周刊未直接將其歸為勝因。', ['hx-bt-2026', 'hx-cna-oct']]] }
  });
  // ---------- 苗栗縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'ml-wiki-list': ['維基百科條目「苗栗縣縣長」', 'https://zh.wikipedia.org/wiki/苗栗縣縣長'],
    'ml-wiki-1997': ['維基百科條目「1997年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'ml-wiki-2001': ['維基百科條目「2001年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'ml-wiki-2005': ['維基百科條目「2005年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'ml-wiki-fu': ['維基百科條目「傅學鵬」', 'https://zh.wikipedia.org/wiki/傅學鵬'],
    'ml-wiki-liu': ['維基百科條目「劉政鴻」', 'https://zh.wikipedia.org/wiki/劉政鴻'],
    'ml-wiki-hsu': ['維基百科條目「徐耀昌」', 'https://zh.wikipedia.org/wiki/徐耀昌'],
    'ml-wiki-chung': ['維基百科條目「鍾東錦」', 'https://zh.wikipedia.org/wiki/鍾東錦'],
    'ml-wiki-2026': ['維基百科條目「2026年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/wiki/2026年中華民國直轄市長及縣市長選舉'],
    'ml-en-dapu': ['維基百科條目 Dapu incident', 'https://en.wikipedia.org/wiki/Dapu_incident'],
    'ml-tt-2005': ['Taipei Times，2005年12月2日', 'https://www.taipeitimes.com/News/taiwan/archives/2005/12/02/2003282602'],
    'ml-tt-dapu10': ['Taipei Times，2010年6月24日', 'https://www.taipeitimes.com/News/taiwan/archives/2010/06/24/2003476267'],
    'ml-tt-dapu13': ['Taipei Times，2013年9月19日', 'https://www.taipeitimes.com/News/front/archives/2013/09/19/2003572481'],
    'ml-storm-2014': ['風傳媒，2014年12月16日', 'https://www.storm.mg/article/25758'],
    'ml-setn-2014': ['三立新聞網，2014年10月23日', 'https://www.setn.com/news/48958'],
    'ml-cna-2016': ['中央社，2016年10月6日', 'https://www.cna.com.tw/news/firstnews/201610065015.aspx'],
    'ml-pts-2018': ['公視新聞網，2018年5月25日', 'https://news.pts.org.tw/article/395002'],
    'ml-setn-2018': ['三立新聞網，2018年11月18日', 'https://www.setn.com/news/457563'],
    'ml-cna-2018': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/firstnews/201811245008.aspx'],
    'ml-pts-2022a': ['公視新聞網，2022年9月15日', 'https://news.pts.org.tw/article/599995'],
    'ml-pts-2022b': ['公視新聞網，2022年11月18日', 'https://news.pts.org.tw/article/609954'],
    'ml-cna-2022': ['中央社，2022年12月8日', 'https://www.cna.com.tw/news/asoc/202212080202.aspx'],
    'ml-storm-2022': ['風傳媒，2022年11月27日', 'https://www.storm.mg/article/4631924'],
    'ml-pts-2023': ['公視新聞網，2023年7月21日', 'https://news.pts.org.tw/article/647547'],
    'ml-cna-2023': ['中央社，2023年8月22日', 'https://www.cna.com.tw/news/ahel/202308220089.aspx'],
    'ml-cna-2024': ['中央社，2024年8月6日', 'https://www.cna.com.tw/news/aloc/202408060220.aspx'],
    'ml-udn-2026a': ['聯合報，2026年6月8日', 'https://udn.com/news/story/124652/9552868'],
    'ml-ltn-2026': ['自由時報，2026年7月6日', 'https://news.ltn.com.tw/news/politics/breakingnews/5495027'],
    'ml-udn-2026b': ['聯合報，2026年7月22日', 'https://udn.com/news/story/124652/9644053'],
    'ml-pts-2026': ['公視新聞網，2026年11月', 'https://news.pts.org.tw/article/837805']
  });
  window.TS_STORIES['head/miaoli-county'] = {
    seat: 'miaoli-mayor',
    county: '苗栗縣',
    title: '苗栗縣長',
    dek: '苗栗縣長自1997年起先由無黨籍的傅學鵬連任兩屆，其後國民黨籍的劉政鴻、徐耀昌輪流執政，2022年再由遭國民黨開除黨籍、以無黨籍參選的鍾東錦當選，2026年鍾東錦以國民黨籍連任。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '傅學鵬脫黨參選當選', scene: { vote: '1997' }, blocks: [
        ['fact', '傅學鵬曾以國民黨籍當選臺灣省議員，1997年以無黨籍身分參選苗栗縣長，擊敗國民黨提名的何智輝；維基百科條目說，該年脫黨參選並當選的縣市首長有苗栗縣與南投縣。', ['@vote', 'ml-wiki-fu', 'ml-wiki-1997']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '傅學鵬在親民黨支持下連任', scene: { vote: '2001' }, blocks: [
        ['fact', '傅學鵬2000年公開支持宋楚瑜參選總統，其後親民黨將他列入地方選舉的支持名單。2001年他以無黨籍身分連任，國民黨提名徐享崑、民進黨提名魏早炳。', ['@vote', 'ml-wiki-fu', 'ml-wiki-2001']]], nums: [
        ['calc', '與1997年相比，國民黨少36,496票，民進黨多50,064票；投票率由75.17%降至67.25%。', ['@1997', '@vote']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '劉政鴻當選，國民黨重掌縣府', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨提名立法委員劉政鴻，民進黨提名曾任國民黨籍的前苗栗市長邱炳坤，曾任親民黨籍立委的徐耀昌獲親民黨背書、以無黨籍參選。劉政鴻當選，維基百科條目稱他是苗栗首位閩南籍縣長。', ['@vote', 'ml-wiki-2005', 'ml-wiki-list']],
        ['fact', '選前《臺北時報》報導，這場選舉受族群、地理與地方派系影響；傅學鵬支持邱炳坤，劉政鴻的閩南背景與客家為主的選民結構被視為變數。', ['ml-tt-2005']]], nums: [
        ['calc', '與2001年相比，國民黨多71,664票，民進黨多21,952票；投票率由67.25%升至69.45%。', ['@2001', '@vote']]] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '劉政鴻連任', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨籍劉政鴻連任苗栗縣長。', ['@vote', 'ml-wiki-liu', 'ml-wiki-list']]], nums: [
        ['calc', '與2005年相比，國民黨多46,979票，民進黨多11,775票；投票率由69.45%降至68.28%。', ['@2005', '@vote']]] },
      { id: 'dapu-2010', date: '2010-06-09', type: 'event', title: '大埔農地徵收與怪手拆田', scene: { outline: true }, blocks: [
        ['fact', '2010年6月9日凌晨，兩百多名警力包圍苗栗竹南大埔，二十多部怪手毀損距收割約一個月的稻田。縣府秘書長葉芝航表示，縣府依縣議會要求辦理，須保障多數地主，並稱98%地主支持徵收。', ['ml-tt-dapu10']],
        ['fact', '英文維基百科條目稱此事促使當局檢討修訂《土地徵收條例》；劉政鴻條目另記載大埔案引發居民死亡與一連串抗爭。', ['ml-en-dapu', 'ml-wiki-liu']]], impact: [] },
      { id: 'dapu-2013', date: '2013-09-18', type: 'event', title: '大埔拆屋後居民身亡，劉政鴻遭丟鞋', scene: { outline: true }, blocks: [
        ['fact', '大埔居民張森文於2013年9月18日被發現死於住家舊址附近的水圳，縣府當年7月18日下令拆除其住家與藥局。劉政鴻稱之為「意外」並表示哀悼，前往弔唁時遭支持者推擠、被鞋擊中。', ['ml-tt-dapu13']],
        ['fact', '網友與張家支持者指責劉政鴻對死亡負有責任；警方與檢方當時仍在調查死因，該報導說張森文在強制拆屋前，精神與身體已瀕臨崩潰。', ['ml-tt-dapu13']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '徐耀昌當選', scene: { vote: '2014' }, blocks: [
        ['fact', '國民黨提名前立委徐耀昌，民進黨提名不分區立委吳宜臻，另有無黨籍的康世儒參選。徐耀昌當選，12月25日接任劉政鴻。', ['@vote', 'ml-wiki-hsu', 'ml-setn-2014']]], nums: [
        ['calc', '與2009年相比，國民黨少33,709票，民進黨少5,631票；投票率由68.28%升至72.8%。', ['@2009', '@vote']]] },
      { id: 'salary-2015', date: '2015-02-11', type: 'event', title: '縣府發不出年終，財政告急', scene: { outline: true }, blocks: [
        ['fact', '縣府2015年2月表示無法支付年終獎金，向中央求助；維基百科條目記載了這項紀錄。三立新聞網2018年報導則說，徐耀昌任內一度難以發放縣府員工薪資。', ['ml-wiki-liu', 'ml-setn-2018']],
        ['note', '2018年公視報導說，外傳徐耀昌對劉政鴻留下的600多億元債務很不滿；劉政鴻則稱縣庫本就不寬裕、建設是為增加稅收；徐耀昌稱財政問題來自財劃法不公。', ['ml-pts-2018']]], impact: [
        ['徐耀昌', 'KMT', 'unclear', 'self', '徐耀昌', '2018年5月公開表示', '他把縣府財政問題歸因於財劃法不公，並稱接手時對財政確有微詞。', ['ml-pts-2018']]] },
      { id: 'impeach-2016', date: '2016-10-06', type: 'court', title: '監察院彈劾前縣長劉政鴻', scene: { outline: true }, blocks: [
        ['fact', '監察院通過彈劾案，認定劉政鴻任內無視財政明顯惡化，仍大幅擴張支出，逾越法定債限；中央機關曾要求改進，他仍堅持原做法。', ['ml-cna-2016']]], impact: [] },
      { id: 'liu-split-2018', date: '2018-05-25', type: 'party', title: '劉政鴻揚言脫黨，徐耀昌致歉', scene: { outline: true }, blocks: [
        ['fact', '報導指劉政鴻與現任縣長徐耀昌因縣府財政不合；劉政鴻說，若徐耀昌一個月內不表達善意，他將脫黨參選（報導轉述）。徐耀昌公開致歉，國民黨副主席兼秘書長曾永權到苗栗為他輔選，強調團結。', ['ml-pts-2018']],
        ['fact', '三立新聞網報導，選前劉政鴻多次與無黨籍候選人徐定禎同框，部分綠營基層與時代力量為此不滿。', ['ml-setn-2018']]], impact: [
        ['徐定禎', 'IND', 'unclear', 'view', '公視報導引述外界評論', '2018年5月報導', '外界評論認為國民黨分裂可能對民進黨支持的徐定禎有利；徐定禎說他靠自己的政績與基本盤。', ['ml-pts-2018']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '徐耀昌連任，雙徐對決', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨籍徐耀昌連任；民進黨未提名，禮讓無黨籍的頭份市長徐定禎，另有無黨籍朱泰平、黃玉燕參選。徐定禎在晚間約6時自行宣布敗選。', ['@vote', 'ml-setn-2018', 'ml-cna-2018']]], nums: [
        ['calc', '與2014年相比，國民黨多28,209票；投票率由72.8%降至70.74%。', ['@2014', '@vote']]] },
      { id: 'chung-kmt-2018', date: '2018-12-12', type: 'party', title: '鍾東錦入黨並當選議長', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目記載，無黨籍的苗栗縣議員鍾東錦在2018年12月12日申請加入國民黨，12月25日當選縣議會議長。', ['ml-wiki-chung']]], impact: [] },
      { id: 'nomination-2022', date: '2022-09-02', type: 'party', title: '國民黨提名謝福弘，鍾東錦仍登記參選', scene: { outline: true }, blocks: [
        ['fact', '國民黨在立委徐志榮不參選後提名謝福弘，國民黨籍的縣議會議長鍾東錦仍於9月2日登記參選。2022年7月，劉政鴻受國民黨任命擔任苗栗縣黨部主委，輔選謝福弘。', ['ml-pts-2022a', 'ml-cna-2022', 'ml-wiki-liu']]], impact: [] },
      { id: 'expel-2022', date: '2022-09-14', type: 'party', title: '國民黨開除鍾東錦黨籍', scene: { outline: true }, blocks: [
        ['fact', '國民黨中央開除鍾東錦（公視報導稱為14日）。主席朱立倫說，黨員如家人，但為團結與勝選必須維持黨紀。鍾東錦競選團隊隨後對黨秘書長黃健庭提告，並提出確認黨籍訴訟；鍾東錦團隊律師稱，黃健庭關於防彈衣的言論暗指他與黑道有關。', ['ml-pts-2022a']]], impact: [
        ['鍾東錦', 'IND', 'unclear', 'self', '鍾東錦競選團隊', '2022年9月15日聲明', '發言人稱選舉才剛開始就遭「莫須有的指控抹黑」。', ['ml-pts-2022a']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '鍾東錦無黨籍當選，國民黨敗選', scene: { vote: '2022' }, blocks: [
        ['fact', '無黨籍的鍾東錦擊敗國民黨提名的謝福弘與民進黨的徐定禎，另有時代力量的宋國鼎參選。謝福弘在開票初期即宣布敗選，風傳媒稱這結束了國民黨在苗栗約70年的縣長執政。', ['@vote', 'ml-storm-2022']],
        ['fact', '中央社2023年報導稱，國民黨籍的徐耀昌等人在2022年力挺鍾東錦，許多鄉鎮市長與縣議員也跟進以無黨籍參選。', ['ml-cna-2023']]], nums: [
        ['calc', '與2018年相比，國民黨少143,730票；投票率由70.74%降至67.2%。', ['@2018', '@vote']]] },
      { id: 'voidance-2023', date: '2023-07-21', type: 'court', title: '當選無效之訴遭駁回', scene: { outline: true }, blocks: [
        ['fact', '檢方針對大湖鄉賄選案，對鍾東錦提起當選無效之訴。2023年7月21日，苗栗地方法院駁回；法官認為涉案女子是個人自發行為，並無對價關係。同案的大湖鄉代表謝見德與大湖村長傅顯榮則被判當選無效。', ['ml-pts-2023']],
        ['fact', '維基百科條目記載，臺中高分院2024年3月駁回檢方上訴，鍾東錦當選確定。', ['ml-wiki-chung']]], impact: [] },
      { id: 'hsu-leaves-2023', date: '2023-08-22', type: 'party', title: '前縣長徐耀昌退出國民黨', scene: { outline: true }, blocks: [
        ['fact', '徐耀昌2023年8月宣布退出國民黨；此前他在郭台銘造勢場合喊出「下架國民黨」，並與苗栗市長邱鎮軍爭取國民黨立委提名。苗栗縣議員曾玟學稱，以鍾東錦為首的無黨籍勢力正在集結。', ['ml-cna-2023']]], impact: [] },
      { id: 'debt-2024', date: '2024-08-06', type: 'policy', title: '債務管理考評連三年全國最低', scene: { outline: true }, blocks: [
        ['fact', '中央社報導，苗栗縣112年度債務管理考評連續三年全國最低，且為唯一丙等；審計部指出公共債務比率仍超過法定上限。鍾東錦稱這是「數字魔術」，認為債務基數大使減債比率偏低，並說縣府自2016年起每年至少償還11億至12億元。', ['ml-cna-2024']]], impact: [
        ['鍾東錦', 'IND', 'unclear', 'self', '鍾東錦', '2024年8月回應', '他說該排名是「制度產生的問題」，並稱縣府仍在兼顧建設、福利與還債。', ['ml-cna-2024']]] },
      { id: 'restore-2025', date: '2025-09-14', type: 'party', title: '鍾東錦恢復國民黨籍', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目記載，鍾東錦2024年因輔選總統與立委選舉，開除處分改為停權三年，2025年9月14日恢復黨籍。', ['ml-wiki-chung']]], impact: [] },
      { id: 'nomination-2026', date: '2026-07-22', type: 'party', title: '國民黨提名鍾東錦連任，民進黨提名陳品安', scene: { outline: true }, blocks: [
        ['fact', '國民黨中常會2026年7月22日通過提名鍾東錦連任，為當日六名現任縣市長之一。', ['ml-udn-2026b']],
        ['fact', '民進黨2025年11月26日徵召苗栗縣議員陳品安參選。', ['ml-wiki-2026']]], impact: [] },
      { id: 'campaign-2026', date: '2026-07-06', type: 'debate', title: '財政與生育補助成為選戰議題', scene: { outline: true }, blocks: [
        ['fact', '陳品安接受《自由時報》訪問時說，民進黨政府對苗栗的挹注近2200億元，並稱苗栗財政在2014年崩壞時，馬英九政府未予協助；她要求鍾東錦「勿以政治話術來情勒中央」。', ['ml-ltn-2026']],
        ['fact', '2026年6月，陳品安提出生育補助，第二胎以上補助5萬元；鍾東錦表示將採納，並說這是「量財力而為，絕對不是因某人提」。', ['ml-udn-2026a']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '鍾東錦以國民黨籍連任', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨籍的鍾東錦擊敗民進黨的陳品安，連任縣長。公視指出，與2022年相比，國民黨在苗栗的得票上升最多，鍾東錦是八名連任的現任者之一。', ['@vote', 'ml-wiki-2026', 'ml-pts-2026']]], nums: [
        ['calc', '與2022年相比，國民黨多144,891票，民進黨多16,201票；投票率由67.2%降至65.02%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'miaoli-mayor/election-1997': { facts: [
      ['維基百科條目指出，1997年苗栗與南投是脫黨參選卻當選的兩個縣市；這是對結果的描述，不是原因。', ['ml-wiki-1997']]], why: [] },
    'miaoli-mayor/election-2001': { facts: [
      ['維基百科條目指出傅學鵬在2001年獲親民黨支持；這是描述，沒有任何來源說明這是當選原因。', ['ml-wiki-2001']]], why: [] },
    'miaoli-mayor/election-2005': { why: [
      ['W', 'view', '維基百科條目', '選後歸納', '客家候選人票源分散在邱炳坤、徐耀昌與陳秀龍之間，有利劉政鴻；藍營選民在「馬效應」下回流；他在後龍一帶得票約七成。', ['ml-wiki-2005']]] },
    'miaoli-mayor/election-2009': { why: [] },
    'miaoli-mayor/election-2014': { why: [
      ['W', 'view', '三立新聞網', '2014年10月選前報導', '報導稱國民黨派系整合支持徐耀昌，無黨籍的康世儒分散了泛綠票源。', ['ml-setn-2014']]] },
    'miaoli-mayor/election-2018': { facts: [
      ['三立新聞網選前報導指出，苗栗自1950年起除傅學鵬外都是國民黨籍縣長，並稱前任留下約600億元負債是綠營批評縣政的主要焦點之一。', ['ml-setn-2018']]], why: [
      ['W', 'view', '三立新聞網', '2018年11月選前報導', '報導把整合列為徐定禎的難題；徐定禎說「沒有整合，我是沒辦法贏的」，呼籲綠藍支持者都支持他。徐耀昌陣營則有黃派的傅學鵬任榮譽主任委員。', ['ml-setn-2018']]] },
    'miaoli-mayor/election-2022': { why: [
      ['W', 'view', '風傳媒', '選舉夜報導', '記者敘述說鍾東錦雖有黑道及殺人未遂案傳聞，選戰期間在民調中仍一路領先；外界曾視藍營分裂為民進黨的機會，最終鍾東錦當選。', ['ml-storm-2022']],
      ['L', 'view', '風傳媒', '選舉夜報導', '國民黨提名謝福弘後，鍾東錦仍堅持參選，被開除黨籍，形成藍營內戰。', ['ml-storm-2022']]] },
    'miaoli-mayor/election-2026': { facts: [
      ['公視的選後比較指出，國民黨在苗栗的得票上升最多，鍾東錦也在連任者中催票率增加最多；這是描述，不是對原因的解釋。', ['ml-pts-2026']]], why: [] }
  });
  // ---------- 彰化縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'ch-wiki-list': ['維基百科「彰化縣縣長」條目', 'https://zh.wikipedia.org/wiki/彰化縣縣長'],
    'ch-wiki-ruan': ['維基百科「阮剛猛」條目', 'https://zh.wikipedia.org/wiki/阮剛猛'],
    'ch-wiki-weng': ['維基百科「翁金珠」條目', 'https://zh.wikipedia.org/wiki/翁金珠'],
    'ch-wiki-cho': ['維基百科「卓伯源」條目', 'https://zh.wikipedia.org/wiki/卓伯源'],
    'ch-wiki-wei': ['維基百科「魏明谷」條目', 'https://zh.wikipedia.org/wiki/魏明谷'],
    'ch-wiki-wang': ['維基百科「王惠美」條目', 'https://zh.wikipedia.org/wiki/王惠美'],
    'ch-wiki-2001': ['維基百科「2001年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'ch-wiki-2005': ['維基百科「2005年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'ch-wiki-2009': ['維基百科「2009年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2009年中華民國縣市長選舉'],
    'ch-pts-cho2013': ['公視新聞網，2013年1月15日', 'https://news.pts.org.tw/article/230975'],
    'ch-dpp-2013': ['民主進步黨新聞中心，2013年12月11日', 'https://www.dpp.org.tw/media/contents/5646'],
    'ch-pts-2014primary': ['公視新聞網，2014年5月3日', 'https://news.pts.org.tw/article/268217'],
    'ch-storm-2014': ['風傳媒，2014年10月29日', 'https://www.storm.mg/article/22149'],
    'ch-storm-cho2015': ['風傳媒，2015年2月7日', 'https://www.storm.mg/article/41452'],
    'ch-storm-meranti': ['風傳媒（引台灣好新聞），2016年9月14日', 'https://www.storm.mg/article/166377'],
    'ch-cna-wei2017': ['中央社，2017年12月2日', 'https://www.cna.com.tw/news/aloc/201712020128.aspx'],
    'ch-ltn-poll2018': ['自由時報，2018年9月15日', 'https://news.ltn.com.tw/amp/news/politics/breakingnews/2551782'],
    'ch-pts-2018': ['公視新聞網，2018年11月25日', 'https://news.pts.org.tw/article/414091'],
    'ch-newtalk-2022': ['新頭殼，2022年10月12日', 'https://newtalk.tw/news/view/2022-10-12/830380'],
    'ch-tvbs-2022': ['TVBS新聞網，2022年11月29日', 'https://news.tvbs.com.tw/politics/1974652'],
    'ch-cna-cho2024': ['中央社，2024年9月7日', 'https://www.cna.com.tw/news/aipl/202409070039.aspx'],
    'ch-ltn-0405': ['自由時報，2026年4月5日', 'https://news.ltn.com.tw/news/politics/breakingnews/5394307'],
    'ch-ltn-0509': ['自由時報，2026年5月9日', 'https://news.ltn.com.tw/news/politics/breakingnews/5431483'],
    'ch-ettoday-0513': ['ETtoday新聞雲，2026年5月13日', 'https://www.ettoday.net/news/20260513/3165461.htm'],
    'ch-udn-0523': ['聯合新聞網，2026年5月23日', 'https://udn.com/news/story/124652/9521235'],
    'ch-udn-0531': ['聯合新聞網，2026年5月31日', 'https://udn.com/news/story/124652/9536839'],
    'ch-udn-0726': ['聯合新聞網，2026年7月26日', 'https://udn.com/news/story/124652/9651835'],
    'ch-cna-0902': ['中央社，2026年9月2日', 'https://cna.com.tw/news/aipl/202609020181.aspx'],
    'ch-wj-poll': ['世界新聞網（轉載聯合報系民調），2026年10月19日', 'https://www.worldjournal.com/wj/story/121218/9823489'],
    'ch-pts-2026': ['公視新聞網，2026年11月28日前後', 'https://news.pts.org.tw/article/837816']
  });
  window.TS_STORIES['head/changhua-county'] = {
    seat: 'changhua-mayor',
    county: '彰化縣',
    title: '彰化縣長',
    dek: '彰化縣長自1997年起，國民黨與民進黨輪流執政：民進黨籍的翁金珠、魏明谷各當一任，國民黨的阮剛猛、卓伯源、王惠美連任；2026年民進黨陳素月當選。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '阮剛猛連任，險勝翁金珠', scene: { vote: '1997' }, blocks: [
        ['fact', '國民黨籍的阮剛猛尋求連任，對手是民進黨提名的翁金珠，另有無黨籍的張榮昌。阮剛猛獲勝。', ['@vote', 'ch-wiki-ruan']],
        ['note', '維基百科條目稱兩人票差約5000票，並說阮剛猛在選戰期間民調一路領先，最後僅小勝。', ['ch-wiki-ruan']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '翁金珠當選，民進黨拿下彰化', scene: { vote: '2001' }, blocks: [
        ['fact', '民進黨籍的翁金珠當選，國民黨提名葉金鳳，親民黨提名鄭秀珠，另有兩名無黨籍候選人。彰化縣長由國民黨轉為民進黨。', ['@vote', 'ch-wiki-2001']],
        ['fact', '翁金珠於2001年12月20日就任，是彰化縣第二位女縣長、第二位民進黨籍縣長。', ['ch-wiki-weng']]], nums: [
        ['calc', '與1997年相比，國民黨少32,831票，民進黨多16,526票；投票率由69.51%降至68.14%。', ['@1997', '@vote']]] },
      { id: 'blue-unity-2005', date: '2005', type: 'party', title: '藍營整合：卓伯源出線', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目稱，2005年泛藍陣營整合：卓伯源贏得國民黨初選，馬英九說服初選落敗的蕭景田退讓，前親民黨立委謝章捷也在泛藍整合後退出。卓伯源另獲數位農漁會領袖支持。', ['ch-wiki-2005']]], impact: [
        ['卓伯源', 'KMT', 'up', 'view', '維基百科條目', '條目綜述', '條目認為泛藍在2005年沒有像2001年那樣分裂，並將之列為翁金珠落選的背景。', ['ch-wiki-2005']]] },
      { id: 'gakucho-2005', date: '2005', type: 'event', title: '「學長」競選文宣爭議', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目稱，卓伯源2005年的競選文宣使用日本藝人照片，民進黨批評涉及智慧財產權與肖像權；卓伯源陣營則說那是吸引讀者的視覺手法。', ['ch-wiki-cho']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '卓伯源擊敗翁金珠', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨籍的卓伯源擊敗尋求連任的民進黨籍翁金珠，另有無黨籍的陳進丁參選。', ['@vote', 'ch-wiki-2005']]], nums: [
        ['calc', '與2001年相比，國民黨多113,286票，民進黨少30,635票；投票率由68.14%升至71.16%。', ['@2001', '@vote']]] },
      { id: 'weng-cca-2007', date: '2007-05-21', type: 'office', title: '翁金珠出任文建會主委', scene: { outline: true }, blocks: [
        ['fact', '翁金珠敗選後，於2007年5月21日起在張俊雄內閣出任行政院文化建設委員會主委，至2008年初；其後再以民進黨不分區名單回任立法委員。', ['ch-wiki-weng']]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '卓伯源連任，再勝翁金珠', scene: { vote: '2009' }, blocks: [
        ['fact', '卓伯源尋求連任，對手仍是前縣長、前立委翁金珠，另有無黨籍的張春男。卓伯源獲勝。', ['@vote', 'ch-wiki-2009']],
        ['note', '維基百科條目列出的各項選前調查均顯示卓伯源領先約15至30個百分點，例如聯合報系11月20日公布47%對17%、旺旺中時10月14日公布46%對31%（條目所列為調查日期，未註明是否為田野日期）。條目沒有對勝負作出解釋。', ['ch-wiki-2009']]], nums: [
        ['calc', '與2005年相比，國民黨少22,449票，民進黨多5,948票；投票率由71.16%降至65.56%。', ['@2005', '@vote']]] },
      { id: 'council-votebuying-2010', date: '2010-01', type: 'court', title: '五名縣議員候選人賄選訴訟', scene: { outline: true }, blocks: [
        ['fact', '2010年1月，檢方就2009年縣議員選舉聲請宣告五人當選無效，法院陸續判決，其中白玉如、楊淑鳳於2010年9月至12月間確定當選無效。', ['ch-wiki-2009']]], impact: [] },
      { id: 'term-2010', date: '2010-12-25', type: 'policy', title: '縣市長任期延至2014年', scene: { outline: true }, blocks: [
        ['fact', '維基百科「彰化縣縣長」條目稱，卓伯源的第二任任期延長，以配合縣市長選舉合併舉行；他的任期至2014年12月25日。', ['ch-wiki-list', 'ch-wiki-cho']]], impact: [] },
      { id: 'cho-brother-2013', date: '2013-01', type: 'court', title: '卓伯源胞弟卓伯仲遭羈押', scene: { outline: true }, blocks: [
        ['fact', '2013年1月，卓伯源的弟弟卓伯仲因涉嫌介入縣府台灣燈會環保袋採購案遭羈押，另涉溪湖鎮公所月曆印製標案；縣府一名課長與一名廠商也遭羈押。1月15日卓伯源公開露面，稱自己完全不知情，請檢方儘快傳喚他。', ['ch-pts-cho2013']],
        ['fact', '卓伯仲後來另案因侵占馬英九、吳敦義彰化競選總部經費，被判2年10月，2024年定讞，再審聲請遭駁回。', ['ch-cna-cho2024']]], impact: [
        ['卓伯源', 'KMT', 'down', 'view', '風傳媒引述彰化在地人士', '2015年補選後報導', '報導說，涉及其弟的採購案據稱傷及他的地方支持。', ['ch-storm-cho2015']],
        ['國民黨彰化選情', 'KMT', 'unclear', 'self', '林滄敏', '2014年5月初選後受訪', '他說這件事不會嚴重影響國民黨的選情。', ['ch-pts-2014primary']]] },
      { id: 'dpp-primary-2013', date: '2013-12-11', type: 'party', title: '魏明谷贏得民進黨初選', scene: { outline: true }, blocks: [
        ['fact', '民進黨彰化縣長初選以民調方式進行，魏明谷勝出，其餘四名參選人隨後公開表態支持。魏明谷表示要爭取縣長與更多鄉鎮市長、縣議員席次。', ['ch-dpp-2013']]], impact: [] },
      { id: 'kmt-primary-2014', date: '2014-05-03', type: 'party', title: '林滄敏勝出國民黨初選', scene: { outline: true }, blocks: [
        ['fact', '國民黨立委林滄敏在黨內初選以平均支持率38.7%勝過副縣長柯呈枋的31.3%；柯呈枋陣營質疑民調與其自身調查差異大。魏明谷說大環境對在野黨有利。', ['ch-pts-2014primary']],
        ['fact', '10月底風傳媒報導，林陣營在北彰化請朱立倫、郝龍斌等站台，南彰化倚靠農水利會與立法院長王金平；同篇相關報導稱林、魏民調互有領先且在誤差範圍內，未表態者因食安事件由約三成升至四成。', ['ch-storm-2014']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '魏明谷當選，民進黨再取彰化', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨籍立委魏明谷擊敗國民黨籍立委林滄敏，另有無黨籍候選人參選。', ['@vote', 'ch-wiki-wei', 'ch-storm-2014']]], nums: [
        ['calc', '與2009年相比，國民黨少63,603票，民進黨多109,508票；投票率由65.56%升至72.93%。', ['@2009', '@vote']]] },
      { id: 'legco-by-2015', date: '2015-02-07', type: 'event', title: '卓伯源參選立委補選落敗', scene: { outline: true }, blocks: [
        ['fact', '2015年2月7日，卓伯源以國民黨身分參加彰化第4選區立委補選，敗給民進黨的陳素月。', ['ch-storm-cho2015']],
        ['note', '風傳媒報導引述在地人士與國民黨人，稱他與地方民代少有往來，其弟採購案也傷及支持，且在地人相信他在2014年11月地方選舉中暗助對手。這些說法來自未具名人士與記者分析。', ['ch-storm-cho2015']]], impact: [
        ['卓伯源', 'KMT', 'down', 'view', '風傳媒引述彰化在地人士', '補選後報導', '地方認為補選落敗是他個人的失敗，不是國民黨整體受挫。', ['ch-storm-cho2015']]] },
      { id: 'meranti-2016', date: '2016-09-14', type: 'event', title: '颱風假「放個毛」回覆風波', scene: { outline: true }, blocks: [
        ['fact', '莫蘭蒂颱風來襲前，彰化縣宣布未達停班停課標準。民眾詢問縣長魏明谷是否放假，他的臉書回覆「放個毛」。魏明谷說事前不知情，事後得知是秘書就讀高中的兒子用母親手機誤回，並道歉、表示將檢討網路帳號管理。', ['ch-storm-meranti']]], impact: [
        ['魏明谷', 'DPP', 'down', 'view', '部分縣議員（風傳媒引述）', '事件發生當時', '議員批評這不只是管理疏失，也顯示縣府團隊整體有問題。', ['ch-storm-meranti']]] },
      { id: 'wei-rerun-2017', date: '2017-12-02', type: 'party', title: '魏明谷宣布爭取連任', scene: { outline: true }, blocks: [
        ['fact', '民進黨彰化縣黨部舉辦團結大會，魏明谷說他的第一任奠定基礎，以「起厝起一半，師傅不能換」請求再給四年；他說連任將打破民進黨縣長從未連任成功的「魔咒」。', ['ch-cna-wei2017']]], impact: [] },
      { id: 'kmt-primary-2017', date: '2017-12-16', type: 'party', title: '王惠美贏得國民黨初選', scene: { outline: true }, blocks: [
        ['fact', '國民黨籍立委王惠美於2017年12月16日勝出黨內彰化縣長初選。', ['ch-wiki-wang']]], impact: [] },
      { id: 'poll-2018', date: '2018-09-15', type: 'poll', title: '自由時報民調：兩人僅差一個百分點以內', scene: { outline: true }, blocks: [
        ['fact', '自由時報2018年9月15日報導該報民調：魏明谷31.31%、王惠美30.52%，無黨籍黃文玲2.29%。報導未載田野日期；王惠美陣營指執政黨濫用行政資源，黃文玲稱這是刻意邊緣化她的策略性民調。', ['ch-ltn-poll2018']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '王惠美當選，魏明谷連任失利', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨籍的王惠美擊敗尋求連任的魏明谷，魏明谷在開票未完成前即宣布敗選。', ['@vote', 'ch-pts-2018', 'ch-wiki-wang']]], nums: [
        ['calc', '與2014年相比，國民黨多93,057票，民進黨少103,136票；投票率由72.93%降至70.9%。', ['@2014', '@vote']]] },
      { id: 'offshore-wind-2019', date: '2019-01-19', type: 'policy', title: '離岸風電同意函爭議', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目稱，內政部2018年12月21日核准七個離岸風電案後，彰化縣府未在2019年1月2日期限前出具業者需要的同意函；1月14日縣府表示無涉縣府職權、未表示同意或不同意，1月19日沃旭能源子公司停止合約。1月21日王惠美受訪稱風電卡關是中央與費率問題，說「中央有需要在意我小小一個彰化縣府的意見嗎？」', ['ch-wiki-wang']]], impact: [] },
      { id: 'dpp-nomination-2022', date: '2022-06', type: 'party', title: '民進黨拖到六月才提名黃秀芳', scene: { outline: true }, blocks: [
        ['fact', '新頭殼報導，民進黨提名在前縣長魏明谷與前彰化市長邱建富之間僵持，到6月下旬由蔡英文選定黃秀芳，距投票約五個月；王惠美競選總部則在投票前約一個月成立。', ['ch-newtalk-2022']]], impact: [
        ['黃秀芳', 'DPP', 'down', 'self', '輔選人士（新頭殼）', '新頭殼選前報導', '輔選人士透露「時間才是真正的劣勢」。', ['ch-newtalk-2022']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '王惠美連任', scene: { vote: '2022' }, blocks: [
        ['fact', '王惠美擊敗民進黨籍立委黃秀芳，成為彰化第一位連任的女縣長。', ['@vote', 'ch-wiki-wang', 'ch-tvbs-2022']]], nums: [
        ['calc', '與2018年相比，國民黨少8,662票，民進黨少10,452票；投票率由70.9%降至64.9%。', ['@2018', '@vote']]] },
      { id: 'dpp-chen-2026', date: '2026-04-05', type: 'party', title: '民進黨提名陳素月，藍營未定', scene: { outline: true }, blocks: [
        ['fact', '民進黨已提名立委陳素月；國民黨尚未定案，傳出謝衣鳯、柯呈枋、洪榮章等人選。王惠美任期屆滿不能續任，陳素月說彰化藍大於綠的結構未變，約十萬中間選民將決定勝負。', ['ch-ltn-0405']],
        ['fact', '5月9日自由時報報導，陳素月經黨內初選勝出並獲黨中央徵召；國民黨有「五搶一」局面，包括謝衣鳯、柯呈枋、洪榮章、魏平政與新北副市長劉和然，報導稱王惠美據傳支持劉和然，但劉說無意參選。', ['ch-ltn-0509']]], impact: [] },
      { id: 'kmt-wei-2026', date: '2026-05-13', type: 'party', title: '國民黨徵召魏平政', scene: { outline: true }, blocks: [
        ['fact', '國民黨中常會徵召律師、前考紀會主委魏平政參選，未辦初選；謝衣鳯、柯呈枋、洪榮章均未出席，謝衣鳯稱此為「肥皂劇」，柯呈枋說「無法接受」。同日前民眾黨立委蔡壁如宣布參選。陳素月指魏平政的地方人脈與她重疊，並點名前全國農會理事長蕭景田為其操盤手。', ['ch-ettoday-0513']]], impact: [
        ['魏平政', 'KMT', 'mixed', 'view', '莊伯仲、賴祥蔚（聯合新聞網專家分析）', '5月23日', '莊伯仲說魏平政樹敵少，可整合藍營；賴祥蔚說他起步晚、知名度低，但若整合藍白可贏。兩人都說需爭取王惠美與謝衣鳯等派系支持。', ['ch-udn-0523']],
        ['陳素月', 'DPP', 'up', 'view', '劉兆隆、莊伯仲（聯合新聞網學者分析）', '5月31日', '劉兆隆說若民進黨不分裂，陳素月機會大；莊伯仲說若魏平政與蔡壁如都參選，藍白分裂對綠營明顯有利。報導亦載謝衣鳯因家族考量無法參選。', ['ch-udn-0531']]] },
      { id: 'poll-2026-name', date: '2026-07-26', type: 'poll', title: '綠營民調：陳素月知名度領先', scene: { outline: true }, blocks: [
        ['fact', '聯合報7月26日報導，綠營人士稱最新知名度調查中陳素月約50%至60%、無黨籍邱建富約30%至35%、魏平政約20%；報導未載調查單位與日期，也未給支持度數字。', ['ch-udn-0726']]], impact: [] },
      { id: 'register-2026', date: '2026-09-02', type: 'event', title: '候選人登記', scene: { outline: true }, blocks: [
        ['fact', '陳素月於9月2日登記，口號「團結勝選，彰化加速」；魏平政與邱建富預定9月3日登記，無黨籍縣議員陳重嘉已登記。魏平政稱讚王惠美八年施政，說相信她最終會支持他。', ['ch-cna-0902']]], impact: [] },
      { id: 'poll-2026-udn', date: '2026-10-15', type: 'poll', title: '聯合報民調：陳素月32%、魏平政16%', scene: { outline: true }, blocks: [
        ['fact', '聯合報系民調中心10月13日至15日訪問1003名彰化縣選民（抽樣誤差±3.1個百分點）：陳素月32%、魏平政16%、邱建富10%，約42%未表態；國民黨支持者中59%挺魏平政。王惠美施政獲58%肯定，被問王惠美較支持誰，18%認為是魏平政、12%認為是陳素月、69%不清楚。', ['ch-wj-poll']]], impact: [
        ['陳素月', 'DPP', 'up', 'data', '聯合報系民調中心', '10月13至15日調查1003名選民', '支持度領先魏平政16個百分點；但報導指她的支持尚未過35%，領先並不穩固。', ['ch-wj-poll']]] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '陳素月當選，民進黨奪回彰化', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨籍立委陳素月擊敗國民黨籍的魏平政，另有無黨籍的邱建富與陳重嘉參選；陳素月宣布勝選，彰化與臺中同為民進黨翻轉的縣市。陳素月將於2026年12月25日就任。', ['@vote', 'ch-pts-2026', 'ch-wiki-list']]], nums: [
        ['calc', '與2022年相比，國民黨少103,647票，民進黨多28,112票；投票率由64.9%升至65.89%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'changhua-mayor/election-1997': { facts: [
      ['維基百科條目稱，國民黨在1993年自民進黨手中奪回彰化縣長，距上次失去已12年。', ['ch-wiki-ruan']]], why: [] },
    'changhua-mayor/election-2001': { facts: [
      ['維基百科條目稱，這是陳水扁2000年就任後的首次全國性選舉，被廣泛視為對其政府的信任投票；該條目沒有說明彰化結果的原因。', ['ch-wiki-2001']],
      ['維基百科2005年選舉條目稱，泛藍在2001年分裂，2005年才整合。', ['ch-wiki-2005']]], why: [] },
    'changhua-mayor/election-2005': { facts: [
      ['條目稱彰化長期是國民黨優勢縣，泛藍基本盤略大於泛綠。', ['ch-wiki-2005']]], why: [
      ['W', 'view', '維基百科條目', '條目綜述', '泛藍在2005年整合，加上馬英九的人氣與民進黨中央接連弊案，削弱了翁金珠的選情。', ['ch-wiki-2005']]] },
    'changhua-mayor/election-2009': { facts: [
      ['維基百科條目稱，這場選舉中卓伯源是現任，翁金珠與他2005年位置互換，條目沒有給出勝負原因。', ['ch-wiki-2009']]], why: [] },
    'changhua-mayor/election-2014': { facts: [
      ['卓伯仲案在2013年已發生，林滄敏在初選後說不會嚴重影響國民黨選情。', ['ch-pts-2014primary']]], why: [
      ['L', 'view', '風傳媒引述彰化在地人士', '2015年補選後報導', '在地人相信卓伯源在2014年11月地方選舉中暗助對手，對國民黨鄉鎮市候選人少有出力。這是未具名人士的看法，並非調查結果。', ['ch-storm-cho2015']],
      ['W', 'self', '魏明谷', '2014年5月國民黨初選後', '他認為大環境對在野黨有利。', ['ch-pts-2014primary']]] },
    'changhua-mayor/election-2018': { why: [
      ['L', 'view', '公視新聞網', '選後報導', '報導將民進黨在多縣市敗北歸因於不利的大環境、年金改革與「韓流」，並未針對彰化另作分析。', ['ch-pts-2018']],
      ['L', 'self', '魏明谷', '敗選感言', '他說敗因是自己努力不夠，並說相信新縣長能帶領彰化更好。', ['ch-pts-2018']]] },
    'changhua-mayor/election-2022': { facts: [
      ['TVBS報導，王惠美在26個鄉鎮市中只在芬園鄉落後。', ['ch-tvbs-2022', 'ch-wiki-wang']]], why: [
      ['L', 'view', 'TVBS新聞網', '選後報導', '民進黨提名晚，黃秀芳在彰化南部知名度有限。', ['ch-tvbs-2022']],
      ['W', 'view', '銘傳大學廣電系主任杜聖聰（TVBS）', '選後報導', '王惠美曾任立委，與選民直接接觸，較了解民意；網友則提到她常出席婚喪場合與地方組織、樁腳的作用。後者是網路說法，非調查結果。', ['ch-tvbs-2022']]] },
    'changhua-mayor/election-2026': { facts: [
      ['王惠美任期屆滿不能續任；國民黨原擬人選謝衣鳯因家族考量未參選，國民黨改徵召魏平政。', ['ch-ltn-0405', 'ch-udn-0531', 'ch-ettoday-0513']]], why: [
      ['W', 'self', '陳素月', '勝選受訪', '她說勝選來自民進黨在地方的長期耕耘。', ['ch-pts-2026']],
      ['L', 'self', '魏平政', '敗選受訪', '他說很多人認為他的努力不夠，應歸咎於自己，會深刻檢討。', ['ch-pts-2026']]] }
  });
  // ---------- 南投縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'nt2-pts-2023by': ['公視新聞網，2023年3月4日', 'https://news.pts.org.tw/article/625749'],
    'nt2-wp-list': ['維基百科條目「南投縣縣長」', 'https://zh.wikipedia.org/wiki/南投縣縣長'],
    'nt2-wp-peng': ['維基百科條目「彭百顯」', 'https://zh.wikipedia.org/wiki/彭百顯'],
    'nt2-wp-lee': ['維基百科條目「李朝卿」', 'https://zh.wikipedia.org/wiki/李朝卿'],
    'nt2-wp-lintn': ['維基百科條目「林宗男 (政治人物)」', 'https://zh.wikipedia.org/wiki/林宗男_(政治人物)'],
    'nt2-wp-linmc': ['維基百科條目「林明溱」', 'https://zh.wikipedia.org/wiki/林明溱'],
    'nt2-wp-hsu': ['維基百科條目「許淑華 (1975年)」', 'https://zh.wikipedia.org/wiki/許淑華_(1975年)'],
    'nt2-wp-2001': ['維基百科條目「2001年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'nt2-wp-2022': ['維基百科條目「2022年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/wiki/2022年中華民國直轄市長及縣市長選舉'],
    'nt2-wp-2026': ['維基百科條目「2026年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/wiki/2026年中華民國直轄市長及縣市長選舉'],
    'nt2-bt-peng00': ['今周刊，2000年11月30日', 'https://www.businesstoday.com.tw/article/category/80392/post/200011300004/'],
    'nt2-tt-921': ['Taipei Times，2000年9月21日', 'https://www.taipeitimes.com/News/921/archives/2000/09/21/0000054310'],
    'nt2-tt-peng0011': ['Taipei Times，2000年11月14日', 'https://www.taipeitimes.com/News/front/archives/2000/11/14/0000061391'],
    'nt2-tt-peng0101': ['Taipei Times，2001年1月13日', 'https://www.taipeitimes.com/News/front/archives/2001/01/13/0000069559'],
    'nt2-fta-2012': ['Focus Taiwan（中央社），2012年11月30日', 'https://focustaiwan.tw/politics/201211300035'],
    'nt2-tt-2012': ['Taipei Times，2012年12月1日', 'https://taiwantt.org.tw/taipeitimes/2012/12/20121201-03.htm'],
    'nt2-eco-2012': ['環境資訊中心（引中央社），2012年11月30日', 'https://www.e-info.org.tw/node/82289'],
    'nt2-pts-2013jan': ['公視新聞，2013年1月18日', 'https://news.pts.org.tw/article/231277'],
    'nt2-pts-2013mar': ['公視新聞，2013年3月27日', 'https://news.pts.org.tw/article/236370'],
    'nt2-pts-2014mar': ['公視新聞，2014年3月10日', 'https://news.pts.org.tw/article/263873'],
    'nt2-ltn-2014': ['自由時報，2014年1月15日', 'https://news.ltn.com.tw/news/politics/paper/746945'],
    'nt2-fta-2015': ['Focus Taiwan（中央社），2015年8月31日', 'https://focustaiwan.tw/politics/201508310028'],
    'nt2-setn-2018': ['三立新聞網，2018年9月25日', 'https://www.setn.com/news/433808'],
    'nt2-pts-2018oct': ['公視新聞，2018年10月19日', 'https://news.pts.org.tw/article/410318'],
    'nt2-pts-roof': ['公視新聞，2018年10月23日', 'https://news.pts.org.tw/article/410671'],
    'nt2-cna-2018': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/aipl/201811240139.aspx'],
    'nt2-storm-2021': ['風傳媒（引中央社），2021年3月24日', 'https://www.storm.mg/article/3560632'],
    'nt2-cna-2022a': ['中央社，2022年11月24日', 'https://www.cna.com.tw/news/aipl/202211240265.aspx'],
    'nt2-cna-2022b': ['中央社，2022年11月28日', 'https://www.cna.com.tw/news/aipl/202211280127.aspx'],
    'nt2-tvbs-2026': ['TVBS新聞網，2026年2月7日', 'https://news.tvbs.com.tw/politics/3122638'],
    'nt2-udn-2026': ['聯合報，2026年4月19日', 'https://udn.com/news/story/124652/9450282'],
    'nt2-cna-2026reg': ['中央社，2026年8月31日', 'https://cna.com.tw/news/aipl/202608310138.aspx'],
    'nt2-pts-2026': ['公視新聞，2026年11月29日', 'https://news.pts.org.tw/article/837816'],
    'nt2-now-2026': ['NOWnews，2026年11月29日', 'https://www.nownews.com/news/6896588']
  });
  window.TS_STORIES['head/nantou-county'] = {
    seat: 'nantou-mayor',
    county: '南投縣',
    title: '南投縣長',
    dek: '南投縣1997年以來的縣長，從脫黨的彭百顯、首位民進黨籍的林宗男，到兩位涉貪或受審的前縣長，再到國民黨連任至今的林明溱與許淑華，焚化爐與貪瀆案是選戰的反覆主題。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '彭百顯以無黨籍當選', scene: { vote: '1997' }, blocks: [
        ['fact', '彭百顯離開民進黨，以無黨籍身分參選，擊敗國民黨的許惠祐與民進黨提名的林宗男。', ['@vote', 'nt2-wp-peng', 'nt2-bt-peng00']]] },
      { id: 'quake-1999', date: '1999-09-21', type: 'event', title: '921地震與重建爭議', scene: { outline: true }, blocks: [
        ['fact', 'Taipei Times於2000年9月報導，埔里等地居民震後一年仍住在臨時住屋；文章稱國民黨掌控的縣議會與縣長彭百顯長期不和，批評者認為此衝突（含罷免行動）拖延了重建。', ['nt2-tt-921']],
        ['fact', '維基百科條目稱，彭百顯為爭取重建經費，在2000年總統選舉支持連戰。', ['nt2-wp-peng']]], impact: [] },
      { id: 'peng-detention-2000', date: '2000-11-13', type: 'court', title: '彭百顯遭搜索羈押', scene: { outline: true }, blocks: [
        ['fact', '2000年11月13日，檢方搜索縣長辦公室、住所與他擔任董事長的基金會，並將他列為被告，指控涉及921賑災捐款挪用及兩棟震後建物的工程圖利特定廠商；彭百顯稱之為「政治迫害」。', ['nt2-tt-peng0011', 'nt2-bt-peng00']],
        ['fact', '2001年1月12日，南投地檢署起訴，求處20年徒刑；Taipei Times稱他已被羈押兩個月。維基百科縣長列表載副縣長賴英芳自2000年11月4日起代理縣長，至2001年1月13日；此日期早於11月13日的搜索，本站找不到新聞來源證實。', ['nt2-tt-peng0101', 'nt2-wp-list']],
        ['fact', '維基百科條目載，彭百顯2001年1月13日獲保釋後回任。', ['nt2-wp-peng']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '林宗男代表民進黨當選', scene: { vote: '2001' }, blocks: [
        ['fact', '民進黨的林宗男當選，是該黨首位南投縣長；親民黨的陳振盛、國民黨的林明溱與無黨籍的彭百顯同場競爭，彭百顯未能連任。', ['@vote', 'nt2-wp-2001', 'nt2-wp-list']]], nums: [
        ['calc', '與1997年相比，國民黨少19,223票，民進黨多17,942票；投票率由67.27%升至67.32%。', ['@1997', '@vote']]] },
      { id: 'peng-acquit-2004', date: '2004-11', type: 'court', title: '彭百顯二審獲判無罪', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，台灣高等法院於2004年11月下旬判彭百顯無罪；最高法院於2011年7月14日讓921重建貪瀆相關案件的無罪判決確定。', ['nt2-wp-peng']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '李朝卿當選、林宗男脫黨未果', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨籍的李朝卿當選。現任縣長林宗男在黨內初選落敗後退出民進黨，以無黨籍身分參選，未當選。', ['@vote', 'nt2-wp-lee', 'nt2-wp-lintn']]], nums: [
        ['calc', '與2001年相比，國民黨多69,034票，民進黨少11,128票；投票率由67.32%升至70.48%。', ['@2001', '@vote']]] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '李朝卿連任', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨的李朝卿連任。維基百科條目載，林宗男曾考慮再爭取民進黨提名，後因健康因素放棄。', ['@vote', 'nt2-wp-lee', 'nt2-wp-lintn']]], nums: [
        ['calc', '與2005年相比，國民黨多12,174票，民進黨多23,520票；投票率由70.48%降至67.75%。', ['@2005', '@vote']]] },
      { id: 'lin-death-2010', date: '2010-11-19', type: 'event', title: '前縣長林宗男病逝', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，林宗男於2010年11月19日因肺腺癌過世。', ['nt2-wp-lintn']]], impact: [] },
      { id: 'lee-detained-2012', date: '2012-11-30', type: 'court', title: '李朝卿涉貪遭羈押停職', scene: { outline: true }, blocks: [
        ['fact', '檢方指控南投縣颱風水災後道路修復工程有回扣；縣長室查獲裝有30萬元現金的茶葉罐禮盒（中央社：李朝卿稱不知情）。南投地方法院裁定羈押李朝卿，內政部依地方制度法將他停職，國民黨考紀會停止其黨權。李朝卿否認涉案。', ['nt2-eco-2012', 'nt2-tt-2012', 'nt2-fta-2012']],
        ['fact', '維基百科條目載，副縣長陳志清自2012年11月30日起代理縣長，至2014年12月25日。', ['nt2-wp-lee', 'nt2-wp-list']]], impact: [] },
      { id: 'lee-indicted-2013', date: '2013-03-26', type: 'court', title: '李朝卿遭起訴、交保、被彈劾', scene: { outline: true }, blocks: [
        ['fact', '2013年1月，李朝卿的妻舅簡瑞祺遭法院裁定收押禁見；檢方指簡涉向廠商收取10%至15%回扣。3月26日南投地檢署起訴李朝卿，指控他在逾120件採購與117件以上工程收取約3173萬元回扣；法院裁定2千萬元交保。內政部其後移送監察院，監察院9月以11比1彈劾。', ['nt2-pts-2013jan', 'nt2-pts-2013mar', 'nt2-pts-2014mar', 'nt2-wp-lee']]], impact: [] },
      { id: 'primary-2014', date: '2014-01-14', type: 'party', title: '國民黨初選林明溱出線', scene: { outline: true }, blocks: [
        ['fact', '國民黨以兩場電話民調決定縣長人選：立委林明溱勝過立委馬文君與南投市長許淑華，馬、許公開表態支持林。民調對綠營比較佔85%、黨內比較佔15%，平均支持度林36.386%、馬34.252%、許29.361%；對綠營比較題約四成受訪者未表態。', ['nt2-ltn-2014']]], impact: [
        ['國民黨（李文忠陣營說法）', 'KMT', 'down', 'self', '民進黨提名人李文忠', '初選結果公布後說法', '李文忠表示馬英九總統應向南投鄉親道歉並提名新人，理由是馬曾為後來停職的李朝卿站台。', ['nt2-ltn-2014']]] },
      { id: 'reinstate-2014', date: '2014-03-10', type: 'office', title: '李朝卿陳情要求復職', scene: { outline: true }, blocks: [
        ['fact', '2014年3月10日，李朝卿帶著5萬多份連署與約500名支持者到內政部要求復職；他主張依地方制度法他應可復職，並以彭百顯為先例。公視載內政部已將案件移送監察院，監察院前一年9月通過彈劾，內政部未准復職。', ['nt2-pts-2014mar']]], impact: [
        ['林明溱', 'KMT', 'unclear', 'view', '公視新聞', '2014年3月報導', '公視指李朝卿爭取復職可能影響已獲提名的立委林明溱的選情，但影響程度尚不明朗。', ['nt2-pts-2014mar']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '林明溱當選', scene: { vote: '2014' }, blocks: [
        ['fact', '國民黨的林明溱擊敗民進黨前立委李文忠，當選縣長，同年12月25日就任。', ['@vote', 'nt2-wp-linmc', 'nt2-wp-list']]], nums: [
        ['calc', '與2009年相比，國民黨多12,410票，民進黨多36,696票；投票率由67.75%升至73.11%。', ['@2009', '@vote']]] },
      { id: 'lee-30yrs-2015', date: '2015-08-31', type: 'court', title: '李朝卿一審判30年', scene: { outline: true }, blocks: [
        ['fact', '南投地方法院判處李朝卿30年徒刑、褫奪公權10年，認定他在2005年12月至2012年11月任內向廠商收取回扣。', ['nt2-fta-2015']]], impact: [] },
      { id: 'campaign-2018', date: '2018-09-25', type: 'debate', title: '2018選戰：財政、交通與兩岸', scene: { outline: true }, blocks: [
        ['fact', '民進黨提名草屯鎮長洪國浩挑戰現任的林明溱；三立報導，雙方爭點包括臺中捷運延伸南投、觀光、縣債與兩岸關係；三立報導林明溱任內約三年減債約40億元。', ['nt2-setn-2018']]], impact: [] },
      { id: 'lee-final-2018', date: '2018-10-18', type: 'court', title: '李朝卿8案定讞、入監', scene: { outline: true }, blocks: [
        ['fact', '2018年10月18日最高法院駁回李朝卿8案上訴，各處12至14年；仍有103案發回更審。公視報導，兩黨候選人都表示此案對選情影響不大。林明溱說，彭百顯、林宗男等前縣長也曾受調查，這是他想改縣府屋頂的原因之一，但風水不是主因。', ['nt2-pts-2018oct', 'nt2-pts-roof']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '林明溱連任', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨的林明溱連任，擊敗民進黨的洪國浩；中央社報導林明溱在全縣13個鄉鎮市得票都勝過洪國浩。', ['@vote', 'nt2-cna-2018']]], nums: [
        ['calc', '與2014年相比，國民黨多46,024票，民進黨少46,259票；投票率由73.11%降至72.75%。', ['@2014', '@vote']]] },
      { id: 'lee-2021', date: '2021-03-24', type: 'court', title: '李朝卿再有9案定讞', scene: { outline: true }, blocks: [
        ['fact', '最高法院2021年3月24日駁回李朝卿9案上訴，每案12年，另94案發回更審。中央社稿載，他自2018年10月起入監服刑。', ['nt2-storm-2021']]], impact: [] },
      { id: 'party-2022', date: '2022-05-25', type: 'party', title: '兩黨提名：許淑華對蔡培慧', scene: { outline: true }, blocks: [
        ['fact', '許淑華2021年10月在國民黨內協調民調勝出，2022年5月25日獲國民黨提名；民進黨於3月30日提名蔡培慧。', ['nt2-wp-hsu', 'nt2-wp-2022']]], impact: [] },
      { id: 'thesis-2022', date: '2022-10', type: 'event', title: '許淑華碩士論文引用爭議', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，許淑華論文2020年相似度檢測為32%；逢甲大學2022年10月認定引用不當但未達撤銷學位程度，她修正後於2023年1月獲校方接受。競選期間蔡培慧質疑其有黑道背景，許淑華回應父親是更生人，請民進黨不要針對80歲的老人。', ['nt2-wp-hsu']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '許淑華當選首位女縣長', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨立委許淑華擊敗民進黨的蔡培慧當選，12月25日就任，是南投首位女縣長。她的主打政策為數位身分，目標是「將外人變成自己人」。', ['@vote', 'nt2-cna-2022b', 'nt2-cna-2022a', 'nt2-wp-list']]], nums: [
        ['calc', '與2018年相比，國民黨少41,129票，民進黨多20,533票；投票率由72.75%降至69.08%。', ['@2018', '@vote']]] },
      { id: 'by-legis-2023', date: '2023-03-04', type: 'event', title: '立委補選：林明溱敗給蔡培慧', scene: { outline: true }, blocks: [
        ['fact', '許淑華當選縣長後空出的南投第二選區立委席次，2023年3月4日補選。國民黨籍卸任縣長林明溱以43,293票對45,218票、差1,925票輸給民進黨的蔡培慧（公視），表示接受落選，並退出政壇。選戰期間出現其碩士論文抄襲指控。這是立委補選，不是縣長選舉。', ['nt2-pts-2023by', 'nt2-wp-linmc', 'nt2-cna-2022b']]], impact: [] },
      { id: 'party-2026', date: '2026-01-12', type: 'party', title: '2026提名：温世政對許淑華', scene: { outline: true }, blocks: [
        ['fact', '民進黨選對會於2026年1月12日提議提名牙醫師温世政，國民黨中常會7月22日提名現任許淑華。', ['nt2-wp-2026']]], impact: [] },
      { id: 'incinerator-2026', date: '2026-02-07', type: 'policy', title: '名間焚化爐成為選戰焦點', scene: { outline: true }, blocks: [
        ['fact', 'TVBS報導，南投縣沒有焚化爐，縣府規劃在名間鄉設置日處理500噸的焚化爐，茶農擔心影響茶產業；賴清德總統2月7日到南投，接見名間自救會。許淑華表示不會把垃圾問題留給下一任。', ['nt2-tvbs-2026']],
        ['fact', '聯合報訪問載，許淑華稱縣內累積垃圾超過30萬噸、每日新增約260噸，並自稱八成縣民支持興建，報導未附調查。', ['nt2-udn-2026']]], impact: [
        ['許淑華', 'KMT', 'unclear', 'view', 'TVBS新聞網', '2026年2月報導', 'TVBS稱垃圾戰「勢必成為2026南投縣長選戰的攻防焦點」，未評估對選情的影響。', ['nt2-tvbs-2026']],
        ['温世政', 'DPP', 'unclear', 'view', 'TVBS新聞網', '2026年2月報導', 'TVBS載賴清德赴南投為温世政站台並接見名間自救會；報導未評估效果。', ['nt2-tvbs-2026']]] },
      { id: 'register-2026', date: '2026-08-31', type: 'event', title: '温世政登記，許淑華加碼午餐補助', scene: { outline: true }, blocks: [
        ['fact', '温世政於8月31日完成登記，提出老人假牙補助、育兒補助與高科技園區，並稱檢討不當工程可省80億元以上；同日許淑華宣布自2027年2月起營養午餐每餐補助增加10元。', ['nt2-cna-2026reg']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '許淑華連任', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨的許淑華連任，擊敗民進黨的温世政，公視稱她一路領先、晚間自行宣布當選。維基百科條目載，她在13個鄉鎮市中只輸名間鄉，該條目將之與焚化爐爭議連結。', ['@vote', 'nt2-pts-2026', 'nt2-wp-hsu']],
        ['fact', '議會37席中無黨籍16席、國民黨13席、民進黨8席；NOWnews稱無黨籍16席為最大群體但未過半，縣府與議會的協調與法案推動「仍值得關注」。', ['nt2-now-2026']]], nums: [
        ['calc', '與2022年相比，國民黨多15,649票，民進黨少16,035票；投票率由69.08%升至69.14%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'nantou-mayor/election-1997': { facts: [
      ['彭百顯離開民進黨後以無黨籍參選，與民進黨提名的林宗男分屬不同陣營。這是背景，不是勝負原因。', ['nt2-bt-peng00', 'nt2-wp-peng']]], why: [] },
    'nantou-mayor/election-2001': { facts: [
      ['維基百科條目的選舉表顯示，這一屆有國民黨、親民黨、民進黨與前任縣長彭百顯四組人馬競逐。這是選舉結構，不是勝負原因。', ['nt2-wp-2001']]], why: [] },
    'nantou-mayor/election-2005': { facts: [
      ['現任縣長林宗男因黨內初選失利脫黨參選，民進黨陣營分裂。這是背景，本文所讀來源未有人明說它是勝負原因。', ['nt2-wp-lintn']]], why: [] },
    'nantou-mayor/election-2009': { why: [] },
    'nantou-mayor/election-2014': { facts: [
      ['公視報導，李朝卿停職案發生在選前，李朝卿仍在爭取復職。這是背景，不是勝負原因。', ['nt2-pts-2014mar']]], why: [] },
    'nantou-mayor/election-2018': { why: [
      ['W', 'self', '林明溱', '選後受訪', '四年來走遍縣內各角落，勘查數百條產業道路、野溪與市區道路，讓縣民有感。', ['nt2-cna-2018']],
      ['W', 'self', '國民黨南投縣黨部主委洪榮章', '選後受訪', '大環境、韓流效應及中央改革措施未獲選民認同，加上林明溱勤跑基層的形象。', ['nt2-cna-2018']],
      ['L', 'self', '洪國浩', '敗選後受訪', '自認努力不足、競選宣傳不夠，政策未讓民眾充分了解。', ['nt2-cna-2018']]] },
    'nantou-mayor/election-2022': { facts: [
      ['許淑華原為國民黨立委，她當選縣長後須補選其立委席次。這是背景，不是勝負原因。', ['nt2-cna-2022b']]], why: [] },
    'nantou-mayor/election-2026': { facts: [
      ['NOWnews報導未說明選民為何如此投票。', ['nt2-now-2026']]], why: [] }
  });
  // ---------- 雲林縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'yl-wiki-1997': ['維基百科條目「1997年中華民國縣市長選舉」', 'https://zh.wikipedia.org/zh-tw/1997年中華民國縣市長選舉'],
    'yl-wiki-1999': ['維基百科條目「1999年雲林縣縣長補選」', 'https://zh.wikipedia.org/zh-tw/1999年雲林縣縣長補選'],
    'yl-wiki-2001': ['維基百科條目「2001年中華民國縣市長選舉」', 'https://zh.wikipedia.org/zh-tw/2001年中華民國縣市長選舉'],
    'yl-wiki-2005': ['維基百科條目「2005年中華民國縣市長選舉」', 'https://zh.wikipedia.org/zh-tw/2005年中華民國縣市長選舉'],
    'yl-wiki-2009': ['維基百科條目「2009年中華民國縣市長選舉」', 'https://zh.wikipedia.org/zh-tw/2009年中華民國縣市長選舉'],
    'yl-wiki-2018': ['維基百科條目「2018年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/zh-tw/2018年中華民國直轄市長及縣市長選舉'],
    'yl-wiki-2022': ['維基百科條目「2022年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/zh-tw/2022年中華民國直轄市長及縣市長選舉'],
    'yl-wiki-heads': ['維基百科條目「雲林縣縣長」', 'https://zh.wikipedia.org/zh-tw/雲林縣縣長'],
    'yl-wiki-cjw': ['維基百科條目「張榮味」', 'https://zh.wikipedia.org/zh-tw/張榮味'],
    'yl-wiki-cls': ['維基百科條目「張麗善」', 'https://zh.wikipedia.org/zh-tw/張麗善'],
    'yl-wiki-lcy': ['維基百科條目「李進勇」', 'https://zh.wikipedia.org/zh-tw/李進勇'],
    'yl-wiki-su': ['English Wikipedia, "Su Chih-fen"', 'https://en.wikipedia.org/wiki/Su_Chih-fen'],
    'yl-bt-1999': ['今周刊（Business Today），1999年11月', 'https://www.businesstoday.com.tw/article/category/80392/post/199911250025/'],
    'yl-mm-2018': ['鏡週刊，2018年7月4日', 'https://www.mirrormedia.mg/story/amp/20180704inv005'],
    'yl-tt-2018': ['Taipei Times，2018年7月5日', 'https://www.taipeitimes.com/News/taiwan/archives/2018/07/05/2003696120'],
    'yl-pts-prison': ['公視新聞網，2018年7月10日', 'https://news.pts.org.tw/article/399279'],
    'yl-tt-su13': ['Taipei Times，2013年1月26日（張國財專欄）', 'https://www.taipeitimes.com/News/editorials/archives/2013/01/26/2003553451'],
    'yl-nn-su': ['NOWnews，2021年12月1日', 'https://www.nownews.com/news/5460233'],
    'yl-setn-2014': ['三立新聞網，2014年10月21日', 'https://www.setn.com/news/48082'],
    'yl-tt-2014': ['Taipei Times，2014年11月30日', 'https://taipeitimes.com/News/taiwan/archives/2014/11/30/2003605655'],
    'yl-ft-2014': ['Focus Taiwan，2014年11月29日', 'https://focustaiwan.tw/politics/201411290048'],
    'yl-pts-2017': ['公視新聞網，2017年11月27日', 'https://news.pts.org.tw/article/378071'],
    'yl-pts-incin': ['公視新聞網，2018年11月30日', 'https://news.pts.org.tw/article/414701'],
    'yl-storm-lee': ['風傳媒，2018年12月1日', 'https://www.storm.mg/article/670022'],
    'yl-cna-2022': ['中央社，2022年11月26日', 'https://www.cna.com.tw/news/aipl/202211260149.aspx'],
    'yl-storm-poll22': ['風傳媒（台灣指標民調），2022年8月', 'https://www.storm.mg/article/4467898'],
    'yl-ltn-pledge22': ['自由時報，2022年11月16日', 'https://news.ltn.com.tw/news/politics/breakingnews/4125464'],
    'yl-pts-mailiao': ['公視新聞網，2025年4月11日', 'https://news.pts.org.tw/article/746487'],
    'yl-ltn-nov25': ['自由時報，2025年11月6日', 'https://news.ltn.com.tw/news/politics/breakingnews/5236331'],
    'yl-yahoo-dpp25': ['中天新聞網（雅虎新聞轉載），2025年12月3日', 'https://tw.news.yahoo.com/%E6%B0%91%E9%80%B2%E9%BB%A8%E5%BE%B5%E5%8F%AC%E5%8A%89%E5%BB%BA%E5%9C%8B%E5%87%BA%E6%88%B0%E9%9B%B2%E6%9E%97%E7%B8%A3%E9%95%B7-%E5%BC%B5%E5%98%89%E9%83%A1-%E5%B9%B3%E5%B8%B8%E5%BF%83%E7%9C%8B%E5%BE%85-101251110.html'],
    'yl-udn-kmt25': ['聯合報，2025年12月13日', 'https://udn.com/news/story/124652/9200996'],
    'yl-setn-liu': ['三立新聞網，2026年1月8日', 'https://www.setn.com/ampnews/1777796'],
    'yl-ltn-debate': ['自由時報，2026年11月9日', 'https://news.ltn.com.tw/news/politics/breakingnews/5634208'],
    'yl-pts-final': ['公視新聞網，2026年11月27日', 'https://news.pts.org.tw/article/837636'],
    'yl-udn-night': ['聯合報，2026年11月28日開票夜', 'https://udn.com/news/story/124652/9908144'],
    'yl-pts-result': ['公視新聞網，2026年11月29日', 'https://news.pts.org.tw/article/837820'],
    'yl-cna-2026': ['中央社，2026年11月29日', 'https://cna.com.tw/news/aipl/202611290002.aspx'],
    'yl-ft-2026': ['Focus Taiwan，2026年11月29日', 'https://focustaiwan.tw/politics/202611290001'],
    'yl-ltn-recount': ['自由時報，2026年11月30日', 'https://news.ltn.com.tw/news/politics/breakingnews/5658067'],
    'yl-pts-miss': ['公視新聞網，2026年11月30日', 'https://news.pts.org.tw/article/837931'],
    'yl-pts-recount': ['公視新聞網，2026年11月29日', 'https://news.pts.org.tw/article/837867'],
    'yl-cna-1211': ['中央社，2026年12月11日', 'https://cna.com.tw/news/aloc/202612110229.aspx'],
    'yl-ltn-1212': ['自由時報，2026年12月12日', 'https://news.ltn.com.tw/news/politics/breakingnews/5670545'],
    'yl-pts-1211': ['公視新聞網，2026年12月11日', 'https://news.pts.org.tw/article/839568']
  });
  window.TS_STORIES['head/yunlin-county'] = {
    seat: 'yunlin-mayor',
    county: '雲林縣',
    title: '雲林縣長',
    dek: '自1999年補選起，雲林縣長多由張榮味、其妹張麗善與民進黨人選輪流出任；張榮味因貪瀆案入獄。2026年張麗善的姪女張嘉郡與民進黨劉建國僅差173票，法院驗票至12月12日仍在進行。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '蘇文雄當選', scene: { vote: '1997' }, blocks: [
        ['fact', '國民黨提名的蘇文雄當選縣長，對手包括無黨籍的前縣議長張榮味、民進黨的廖大林與無黨籍的歐明憲。', ['@vote', 'yl-wiki-1997']]] },
      { id: 'death-1999', date: '1999-08-12', type: 'office', title: '蘇文雄病逝，李學聰代理', scene: { outline: true }, blocks: [
        ['fact', '縣長蘇文雄因肝癌於1999年8月12日去世。', ['yl-wiki-1999']],
        ['fact', '行政院派李學聰代理縣長，任期自8月12日至11月6日。', ['yl-wiki-heads']]], impact: [] },
      { id: 'by-election-1999', date: '1999-11-06', type: 'by', title: '張榮味脫黨參選補選勝出', scene: { outline: true }, blocks: [
        ['fact', '縣長補選有國民黨張正雄、民進黨林中禮與無黨籍張榮味等人參選，張榮味當選。', ['yl-wiki-1999']],
        ['fact', '今周刊報導，李登輝到場為張正雄助選；陳水扁為林中禮造勢，民進黨主張政黨輪替可終結國民黨54年的執政；張榮味為無黨籍、無政黨奧援；宋楚瑜的核心幕僚（含立委與苗栗縣長傅學鵬）公開支持他，43名縣議員中約20位也支持他，宋本人未到場。報導稱張正雄與張榮味的差距為五千至一萬票。', ['yl-bt-1999']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '張榮味以國民黨籍連任', scene: { vote: '2001' }, blocks: [
        ['fact', '張榮味以國民黨籍參選連任，對手為民進黨林樹山，張榮味當選。', ['@vote', 'yl-wiki-2001']]], nums: [
        ['calc', '與1997年相比，國民黨多80,124票，民進黨多23,976票；投票率由69.59%降至63.39%。', ['@1997', '@vote']]] },
      { id: 'incinerator-2004', date: '2004-12', type: 'court', title: '林內焚化爐案：張榮味遭羈押', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目稱，張榮味在2004年立委選舉前一天入獄，內政部停止其職務，並派李進勇代理縣長。', ['yl-wiki-2005']],
        ['fact', '鏡週刊整理，檢方2005年起訴張榮味，指他2000年10月與林內焚化廠業者約定收取3,000萬元賄款。', ['yl-mm-2018']],
        ['note', '各維基百科條目對停職時間說法不一：「張榮味」條目稱2004年8月停職，由副縣長張清良代理；「2005年縣市長選舉」條目稱入獄後才由內政部停職。本站未能以新聞原文釐清。', ['yl-wiki-cjw', 'yl-wiki-2005']]], impact: [] },
      { id: 'removal-2005', date: '2005-03-22', type: 'office', title: '張榮味定讞去職，李進勇代理', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目稱，最高法院2005年3月就張榮味1994年議長選舉的賄選案判處徒刑1年確定，他因此去職。', ['yl-wiki-cjw']],
        ['fact', '李進勇自2005年3月22日至12月20日出任代理縣長。', ['yl-wiki-lcy']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '蘇治芬成為首位民進黨縣長', scene: { vote: '2005' }, blocks: [
        ['fact', '民進黨蘇治芬當選，對手為國民黨許舒博與無黨籍林佳瑜。蘇治芬是雲林首位民進黨籍縣長。', ['@vote', 'yl-wiki-2005']]], nums: [
        ['calc', '與2001年相比，國民黨少37,810票，民進黨多72,717票；投票率由63.39%升至69.73%。', ['@2001', '@vote']]] },
      { id: 'su-detention-2008', date: '2008-11-04', type: 'court', title: '蘇治芬涉貪遭羈押', scene: { outline: true }, blocks: [
        ['fact', '蘇治芬因涉嫌在掩埋場案中收受500萬元賄款遭逮捕（英文維基百科條目作11月3日）；Taipei Times專欄稱她於2008年11月4日在未經傳喚下遭羈押，檢方曾求刑15年。', ['yl-wiki-su', 'yl-tt-su13']],
        ['fact', '英文維基百科記載的逮捕日期為11月3日，與Taipei Times的11月4日不同。', ['yl-wiki-su']],
        ['fact', '副縣長李應元提出辭呈後，仍主動擔任代理縣長，守住縣府並參與營救；維基百科縣長列表載他代理至11月17日。', ['yl-nn-su', 'yl-wiki-heads']],
        ['fact', '羈押期間，她曾絕食表明清白。', ['yl-nn-su', 'yl-tt-su13']]], impact: [] },
      { id: 'kmt-nomination-2009', date: '2009-10-07', type: 'party', title: '國民黨提名風波，吳威志倉促出戰', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目稱，張麗善與許舒博爭取國民黨提名，許舒博6月退讓後國民黨提名張麗善；張麗善9月29日因立委第二選區補選後的黨內紛擾退出，國民黨10月7日改提吳威志，已在登記期間。', ['yl-wiki-2009']]], impact: [
        ['國民黨', 'KMT', 'down', 'view', '維基百科條目', '綜述媒體解讀', '條目稱吳威志起步較晚，聲勢始終落後現任的蘇治芬；9月第二選區立委補選國民黨大敗，條目稱媒體普遍視為選民唾棄派系及馬英九政績不佳。', ['yl-wiki-2009']]] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '蘇治芬連任', scene: { vote: '2009' }, blocks: [
        ['fact', '民進黨籍現任縣長蘇治芬連任，對手為國民黨吳威志。', ['@vote', 'yl-wiki-2009']]], nums: [
        ['calc', '與2005年相比，國民黨少45,858票，民進黨多28,766票；投票率由69.73%降至64.61%。', ['@2005', '@vote']]] },
      { id: 'su-acquittal-2011', date: '2011-04-28', type: 'court', title: '蘇治芬貪污案一審無罪', scene: { outline: true }, blocks: [
        ['fact', '蘇治芬貪污案一審於2011年4月28日判決無罪，二審於2012年8月31日維持，最高法院2013年1月10日駁回檢方上訴。', ['yl-tt-su13']],
        ['note', 'Taipei Times專欄作者張國財認為檢察官常先羈押再找證據，是「為政治目的辦事的司法打手」，並說檢方保護偏好政黨的案件、公開對手的案件；這是作者的意見，不是法院認定。專欄未討論此案對她政治生涯的影響。', ['yl-tt-su13']]], impact: [] },
      { id: 'cstpa-2013', date: '2013-06-21', type: 'china', title: '蘇治芬拒絕執行服貿協議', scene: { outline: true }, blocks: [
        ['fact', '兩岸服務貿易協議2013年6月21日在上海簽署，蘇治芬表示不承認也不會在雲林縣執行。', ['yl-wiki-su']]], impact: [] },
      { id: 'dpp-primary-2013', date: '2013-10-30', type: 'party', title: '民進黨初選李進勇出線', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目稱，李進勇於2013年10月30日勝出民進黨2014年縣長初選。', ['yl-wiki-lcy']],
        ['fact', '三立報導指，李進勇與立委李應元、劉建國在提名上有內部衝突。', ['yl-setn-2014']]], impact: [] },
      { id: 'poll-2014', date: '2014-10-21', type: 'poll', title: '李進勇、張麗善「代理人戰爭」', scene: { outline: true }, blocks: [
        ['fact', '三立報導把這場選舉稱為「代理人戰爭」：一邊是民進黨延續執政，一邊是張榮味家族擴大影響力。報導說張榮味2004年入獄，張麗善因此以代打方式從政。', ['yl-setn-2014']],
        ['fact', '同篇報導引述一項未載明機構與調查日期的民調，李進勇33%、張麗善27%，未表態約四成（同篇另有52%之說）。', ['yl-setn-2014']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '李進勇擊敗張麗善', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨李進勇當選，國民黨張麗善落敗。李進勇是前法務部政務次長。', ['@vote', 'yl-tt-2014']]], nums: [
        ['calc', '與2009年相比，國民黨多54,030票，民進黨多2,942票；投票率由64.61%升至74.09%。', ['@2009', '@vote']]] },
      { id: 'nominations-2018', date: '2017-11-26', type: 'party', title: '張麗善再戰，李進勇尋求連任', scene: { outline: true }, blocks: [
        ['fact', '2017年11月26日，國民黨不分區立委張麗善宣布參選縣長。她表示雲林幸福指數墊底、連垃圾問題都無法解決；李進勇表示尊重。', ['yl-pts-2017']],
        ['fact', '維基百科條目稱，民進黨2017年11月29日提名現任縣長李進勇，國民黨2018年1月31日徵召張麗善。', ['yl-wiki-2018']]], impact: [] },
      { id: 'prison-2018', date: '2018-07-10', type: 'court', title: '張榮味林內焚化爐案入監', scene: { outline: true }, blocks: [
        ['fact', '最高法院2018年7月4日駁回上訴，張榮味因林內焚化爐案確定判處有期徒刑8年、褫奪公權4年，共犯前林內鄉長陳河山同判。', ['yl-tt-2018', 'yl-mm-2018']],
        ['fact', '張榮味7月10日入監。張麗善與張嘉郡陪同，張麗善稱此案是「司法追殺」。', ['yl-pts-prison']],
        ['fact', 'Taipei Times稱，評論者認為張家主導雲林政壇約20年。', ['yl-tt-2018']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '張麗善擊敗現任李進勇', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨張麗善擊敗尋求連任的民進黨李進勇，雲林由綠轉藍。', ['@vote', 'yl-wiki-2018']],
        ['fact', '李進勇敗選後表示將結束政治生涯。', ['yl-wiki-lcy']]], nums: [
        ['calc', '與2014年相比，國民黨多34,908票，民進黨少69,575票；投票率由74.09%降至71.57%。', ['@2014', '@vote']]] },
      { id: 'garbage-2018', date: '2018-11-30', type: 'policy', title: '張麗善面對林內焚化爐與垃圾問題', scene: { outline: true }, blocks: [
        ['fact', '當選後，張麗善表示是否啟用林內焚化爐須審慎，優先聽取民意、再看專家環評；林內鄉長張維錚反對啟用，理由是水源、空氣與農作物污染。', ['yl-pts-incin']]], impact: [] },
      { id: 'su-liu-2021', date: '2021-12-01', type: 'party', title: '蘇治芬、劉建國被視為民進黨未來人選', scene: { outline: true }, blocks: [
        ['fact', 'NOWnews報導，蘇治芬與劉建國被視為民進黨下一屆縣長可能人選，李應元去世後蘇治芬與他2008年的舊事再被提起。', ['yl-nn-su']]], impact: [] },
      { id: 'nominations-2022', date: '2022-04-27', type: 'party', title: '劉建國對上現任張麗善', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目稱，民進黨2022年4月27日第三波提名劉建國，國民黨提名現任縣長張麗善。', ['yl-wiki-2022']]], impact: [] },
      { id: 'poll-2022', date: '2022-08-10', type: 'poll', title: '台灣指標民調：張麗善領先', scene: { outline: true }, blocks: [
        ['fact', '台灣指標民調受風傳媒委託，8月8至10日訪問1,070名雲林縣20歲以上居民：張麗善40.5%、劉建國24.6%，未明確表態29.9%。受訪者對張麗善三年施政滿意度68.2%、不滿意13.0%。', ['yl-storm-poll22']]], impact: [
        ['張麗善', 'KMT', 'up', 'data', '台灣指標調查研究公司', '2022年8月8至10日調查', '民調顯示張麗善領先，且施政滿意度高於不滿意度。', ['yl-storm-poll22']]] },
      { id: 'pledge-2022', date: '2022-11-16', type: 'policy', title: '環團邀候選人簽空污與氣候承諾書', scene: { outline: true }, blocks: [
        ['fact', '13個團體在縣府廣場邀三位縣長候選人簽署氣候與空污治理承諾書。張麗善前一天已簽，但未到場；劉建國與林佳瑜出席並簽署。', ['yl-ltn-pledge22']],
        ['fact', '縣府環保局長張喬維表示縣府已陸續推動，但進度較慢；環團要求2027年完成汽電共生廠脫煤，他認為光是天然氣接氣站完工就約需4年，期程過於理想化。', ['yl-ltn-pledge22']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '張麗善連任', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨籍現任縣長張麗善連任，擊敗民進黨立委劉建國。', ['@vote', 'yl-cna-2022', 'yl-setn-liu']]], nums: [
        ['calc', '與2018年相比，國民黨少3,251票，民進黨少10,705票；投票率由71.57%降至67.35%。', ['@2018', '@vote']]] },
      { id: 'mailiao-2025', date: '2025-04-11', type: 'policy', title: '麥寮汽電廠燃煤機組除役', scene: { outline: true }, blocks: [
        ['fact', '公視報導，麥寮汽電廠三部燃煤機組中，一部2024年底停止運轉，另兩部預計2025年9月與年底停止；全數除役後，每年約少排1,000萬噸二氧化碳。', ['yl-pts-mailiao']],
        ['fact', '縣府表示將改為天然氣機組，但可能要到約2030年才能供電；環保團體要求六輕的其他廠區也要減污。', ['yl-pts-mailiao']]], impact: [] },
      { id: 'nominations-2026', date: '2025-12-03', type: 'party', title: '劉建國獲民進黨提名，張嘉郡被視為國民黨人選', scene: { outline: true }, blocks: [
        ['fact', '民進黨選對會2025年12月3日建議徵召立委劉建國；同日張嘉郡表示以平常心看待。', ['yl-yahoo-dpp25']],
        ['fact', '聯合報12月13日報導，國民黨尚未正式提名，組發會表示沒有意外、人選是張嘉郡。張嘉郡是張榮味之女、張麗善之姪女。', ['yl-udn-kmt25', 'yl-ltn-nov25']],
        ['fact', '劉建國2026年1月接受訪問說，上屆敗選第一個要檢討的是候選人；當時選舉環境及氛圍對民進黨比較不利；競選策略也有調整空間。他說張家會傾全力拚這場選戰，能否傳承要看個人特質。', ['yl-setn-liu']]], impact: [
        ['劉建國', 'DPP', 'unclear', 'self', '劉建國', '2026年1月受訪', '他自己認為2022年的落敗有候選人、國民黨整體環境與策略三項因素。', ['yl-setn-liu']]] },
      { id: 'debate-2026', date: '2026-11-09', type: 'debate', title: '四位候選人錄製政見會', scene: { outline: true }, blocks: [
        ['fact', '縣長候選人張嘉郡、劉建國與無黨籍林佳瑜、吳炳輝錄製政見會。劉建國批評張麗善提出的「9+1」產業園區八年未動工，並拿雲林與嘉義比較；他強調自己是受人民託付，而非延續家族政治生命。張嘉郡主打老農津貼提高到1.5萬元。', ['yl-ltn-debate']],
        ['note', '自由時報稿件反映候選人的競選主張，報導未獨立查證。', ['yl-ltn-debate']]], impact: [] },
      { id: 'final-2026', date: '2026-11-27', type: 'event', title: '選前最後一天與互告贈品', scene: { outline: true }, blocks: [
        ['fact', '11月26日，兩陣營就競選贈品（含牙膏）互相提告，雲林地檢署開始調查。11月27日，張麗善陪同張嘉郡車隊掃街，韓國瑜到斗六站台；劉建國強調斗六近70年未出縣長。', ['yl-pts-final']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '劉建國與張嘉郡差距極小，雙方先後宣布當選', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨劉建國對上國民黨張嘉郡，開票結果差距極小，兩人先後宣布當選；中選會的計票結果為劉建國多173票。張嘉郡表示將聲請驗票。', ['@vote', 'yl-pts-result', 'yl-cna-2026']],
        ['fact', '聯合報稱，晚間約8時25分張嘉郡一度領先，約五分鐘後有消息指劉建國超前。', ['yl-udn-night']],
        ['fact', '張嘉郡的理由是中選會結果與陣營統計不同，且廢票偏多。', ['yl-cna-2026', 'yl-pts-result']]], impact: [
        ['劉建國', 'DPP', 'unclear', 'self', '劉建國', '競選期間主張', '劉建國主張雲林發展落後需要新領導，並要結束家族政治。這是競選說法，不是對結果的調查。', ['yl-ft-2026']]], nums: [
        ['calc', '與2022年相比，國民黨少29,335票，民進黨多25,737票；投票率由67.35%降至67.31%。', ['@2022', '@vote']]] },
      { id: 'recount-2026', date: '2026-12-07', type: 'court', title: '雲林地院驗票', scene: { outline: true }, blocks: [
        ['fact', '張嘉郡11月29日向雲林地院聲請驗票，法院封存638個投開票所的票匭，預計20日內完成。', ['yl-ltn-recount', 'yl-pts-recount']],
        ['fact', '封存時發現有選舉人名冊與用餘票遺失，縣選委會表示可能放錯袋。', ['yl-pts-miss']],
        ['fact', '驗票自12月7日起進行。中央社12月11日報導，已驗564個票匭、剩74個，預計12日完成；自由時報12月12日上午稱，法院複核驗票紀錄後將函送中選會，最快12月14日由中選會公告。至12月12日上午，法院與中選會均未公布驗票後的票數。國民黨陣營說差距曾縮小，民進黨陣營說劉建國仍領先；這些是陣營說法。', ['yl-cna-1211', 'yl-ltn-1212', 'yl-pts-1211']]], impact: [] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'yunlin-mayor/election-1997': { facts: [
      ['維基百科條目稱，國民黨長期在雲林執政、派系強大，但近年泛綠得票多略大於泛藍；1997年蘇文雄以些微差距險勝無黨籍張榮味。', ['yl-wiki-2009', 'yl-wiki-1997']]], why: [] },
    'yunlin-mayor/by-election-1999': { facts: [
      ['張榮味當時以無黨籍身分參選，在補選前已脫離國民黨。這是背景，不是勝負原因。', ['yl-wiki-cjw']]], why: [] },
    'yunlin-mayor/election-2001': { facts: [
      ['維基百科條目稱，2003年底宋楚瑜曾就中央削減雲林預算向張榮味致歉，並稱張榮味在2004年總統選舉的表態被指與他害怕被調查有關。這是背景，不是2001年的原因。', ['yl-wiki-2005']]], why: [] },
    'yunlin-mayor/election-2005': { facts: [
      ['維基百科條目稱，兩位主要候選人都曾探視入獄的張榮味，但他沒有公開支持任何一方。', ['yl-wiki-2005']]], why: [] },
    'yunlin-mayor/election-2009': { facts: [
      ['維基百科條目稱，國民黨提名延至10月7日才確定吳威志，登記已經開始。', ['yl-wiki-2009']]], why: [
      ['L', 'view', '維基百科條目', '綜述媒體解讀', '條目稱吳威志起步較晚，聲勢始終落後現任的蘇治芬；9月第二選區立委補選國民黨大敗，條目稱媒體普遍視為選民唾棄派系及馬英九政績不佳。', ['yl-wiki-2009']]] },
    'yunlin-mayor/election-2014': { facts: [
      ['Taipei Times稱，張麗善2009年原被國民黨提名，但因黨內鬥爭在選前約60天退出；報導未將此與2014年結果連結。', ['yl-tt-2014']]], why: [
      ['W', 'view', 'Focus Taiwan', '選後報導', '全國選民對國民黨與中央政府的強烈不滿，是民進黨這次勝選的原因之一。', ['yl-ft-2014']]] },
    'yunlin-mayor/election-2018': { why: [
      ['L', 'self', '李進勇', '敗選後民進黨雲林座談會（2018-12-01）', '他自稱「雲林縣頭號戰犯」，說自己沒有完成黨交付的任務，也不夠打拚。', ['yl-storm-lee']]] },
    'yunlin-mayor/election-2022': { facts: [
      ['2022年8月台灣指標民調顯示張麗善領先，且施政滿意度高。', ['yl-storm-poll22']]], why: [
      ['W', 'view', '中央社地方報導', '張麗善連任當晚報導', '報導列出張麗善延攬前嘉義縣長張花冠時代的一級主管、施政獲獎、推動高齡政策、走訪20鄉鎮，以及強調「我就是我」、與家族保持距離。這些是報導的說法，且文章形式偏向施政宣傳，並非獨立調查。', ['yl-cna-2022']],
      ['L', 'self', '劉建國', '2026年1月受訪', '他說上屆敗選第一個要檢討的是候選人，當時選舉環境及氛圍對民進黨比較不利，競選策略也有調整空間。', ['yl-setn-liu']]] },
    'yunlin-mayor/election-2026': { facts: [
      ['中央社英文稿稱，劉建國若勝，將終結國民黨在雲林的八年執政，並使張麗善無法把縣長位置交給姪女。', ['yl-ft-2026']],
      ['結果仍待法院驗票後函送中選會公告；法院尚未公布驗票結果，中選會公告的173票差距仍是現有官方數字。', ['yl-ltn-1212']]], why: [] }
  });
  // ---------- 嘉義市長 ----------
  Object.assign(window.TS_SOURCES, {
    'cy-wiki-1997': ['維基百科條目「1997年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'cy-wiki-2001': ['維基百科條目「2001年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'cy-wiki-2005': ['維基百科條目「2005年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'cy-wiki-chang': ['維基百科條目「張博雅」', 'https://zh.wikipedia.org/wiki/張博雅'],
    'cy-wiki-chen': ['維基百科條目「陳麗貞」', 'https://zh.wikipedia.org/wiki/陳麗貞'],
    'cy-wiki-huang': ['維基百科條目「黃敏惠」', 'https://zh.wikipedia.org/wiki/黃敏惠'],
    'cy-wiki-tu': ['維基百科條目「涂醒哲」', 'https://zh.wikipedia.org/wiki/涂醒哲'],
    'cy-wiki-wang': ['維基百科條目「王美惠」', 'https://zh.wikipedia.org/wiki/王美惠'],
    'cy-wiki-mayors': ['維基百科條目「嘉義市市長」', 'https://zh.wikipedia.org/wiki/嘉義市市長'],
    'cy-tt-2005': ['Taipei Times，2005年11月28日', 'https://www.taipeitimes.com/News/taiwan/archives/2005/11/28/2003282067'],
    'cy-epoch-2009': ['大紀元，2009年12月5日', 'https://www.epochtimes.com/b5/9/12/5/n2745225.htm'],
    'cy-tt-2014': ['Taipei Times，2014年9月8日', 'https://www.taipeitimes.com/News/taiwan/archives/2014/09/08/2003599268'],
    'cy-pts-2014': ['公視，2014年12月31日（涂醒哲當選）', 'https://news.pts.org.tw/article/284880'],
    'cy-pts-2014b': ['公視，2014年12月31日（開票）', 'https://news.pts.org.tw/article/284831'],
    'cy-tvbs-poll2018': ['TVBS民調中心，2018年10月14日', 'https://news.tvbs.com.tw/politics/1010151'],
    'cy-pts-2018': ['公視，2018年11月13日', 'https://news.pts.org.tw/article/412954'],
    'cy-storm-2018': ['風傳媒，2018年11月24日', 'https://www.storm.mg/article/649976'],
    'cy-pts-2018win': ['公視，2018年11月25日', 'https://news.pts.org.tw/article/414137'],
    'cy-pts-2018suit': ['公視，2018年12月7日', 'https://news.pts.org.tw/article/415526'],
    'cy-tvbs-2022-lee': ['TVBS，2022年12月18日（民進黨敗選）', 'https://news.tvbs.com.tw/politics/1988126'],
    'cy-tvbs-2022-win': ['TVBS，2022年12月18日（黃敏惠勝選）', 'https://news.tvbs.com.tw/politics/1989455'],
    'cy-tvbs-2022-death': ['TVBS，2022年11月2日', 'https://news.tvbs.com.tw/politics/1951282'],
    'cy-pts-2022-post': ['公視，2022年11月3日', 'https://news.pts.org.tw/article/607732'],
    'cy-tt-2022': ['Taipei Times，2022年12月19日', 'https://taipeitimes.com/News/taiwan/archives/2022/12/19/2003790992'],
    'cy-udn-2026-0407': ['聯合報，2026年4月7日', 'https://udn.com/news/story/124652/9426025'],
    'cy-pts-2026-0407': ['公視，2026年4月7日', 'https://news.pts.org.tw/article/802486'],
    'cy-udn-2026-0408': ['聯合報，2026年4月8日', 'https://udn.com/news/story/124652/9427851'],
    'cy-udn-2026-poll': ['聯合報，2026年5月5日（TVBS民調）', 'https://udn.com/news/story/124652/9481969'],
    'cy-tvbs-2026-poll': ['TVBS新聞網，2026年5月4日', 'https://news.tvbs.com.tw/politics/3194938'],
    'cy-tcpt-2026-07': ['警政時報，2026年7月20日', 'https://www.tcpttw.com/political/2026/07/20/292342/'],
    'cy-pts-2026-result': ['公視，2026年11月29日', 'https://news.pts.org.tw/article/837812']
  });
  window.TS_STORIES['head/chiayi-city'] = {
    seat: 'chiayicity-mayor',
    county: '嘉義市',
    title: '嘉義市長',
    dek: '嘉義市長由許世賢家族與無黨籍系統主導，2005年起國民黨黃敏惠連任兩屆，2014年民進黨涂醒哲短暫翻轉，黃敏惠2018年回任並創下四度當選紀錄，2026年民進黨王美惠勝出。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '張博雅以無黨籍當選', scene: { vote: '1997' }, blocks: [
        ['fact', '無黨籍的張博雅當選嘉義市長，國民黨江義雄居次，民進黨與建國黨也有候選人。', ['@vote', 'cy-wiki-1997']],
        ['note', '張博雅是已故市長許世賢之女，姊姊張文英也曾任嘉義市長；維基百科條目稱母女三人都當過嘉義市長。', ['cy-wiki-chang']]] },
      { id: 'chang-minister-2000', date: '2000-05-20', type: 'office', title: '張博雅入閣，陳麗貞代理市長', scene: { outline: true }, blocks: [
        ['fact', '2000年5月20日，張博雅辭去市長，出任陳水扁政府的內政部長，由副市長陳麗貞代理市長。', ['cy-wiki-chang', 'cy-wiki-chen']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '陳麗貞以無黨籍當選', scene: { vote: '2001' }, blocks: [
        ['fact', '代理市長陳麗貞以無黨籍參選並當選；國民黨江清馦居次，民進黨黃正男與另外兩名無黨籍人士也參選。', ['@vote', 'cy-wiki-2001', 'cy-wiki-chen']]], nums: [
        ['calc', '與1997年相比，國民黨少7,937票，民進黨多8,089票；投票率由66.93%降至65.08%。', ['@1997', '@vote']]] },
      { id: 'chen-dpp-2003', date: '2003-03-30', type: 'party', title: '陳麗貞加入民進黨', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，陳麗貞自2003年3月30日起具民進黨黨籍，此前為無黨籍；該條目未說明轉換原因。', ['cy-wiki-chen']],
        ['note', '2005年《臺北時報》報導稱，陳麗貞從「許家班」走向民進黨，削弱了該派系的影響力。', ['cy-tt-2005']]], impact: [
        ['陳麗貞', 'DPP', 'unclear', 'view', 'Taipei Times', '2005年選前報導', '報導認為她轉入民進黨後，許家班的影響力下降；沒有說明這對選票的實際影響。', ['cy-tt-2005']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '黃敏惠為國民黨奪回市長', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨籍立委黃敏惠擊敗民進黨籍的現任市長陳麗貞，維基百科條目稱她是嘉義市升格為省轄市後的第一位國民黨籍市長。', ['@vote', 'cy-wiki-huang', 'cy-wiki-2005']],
        ['note', '選前一週《臺北時報》描述選情接近，並稱國民黨已23年未執政嘉義市。', ['cy-tt-2005']]], nums: [
        ['calc', '與2001年相比，國民黨多33,172票，民進黨多47,683票；投票率由65.08%升至70.77%。', ['@2001', '@vote']]] },
      { id: 'tu-nominated-2009', date: '2009-01-21', type: 'party', title: '民進黨提名涂醒哲', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，民進黨於2009年1月21日提名涂醒哲參選第八屆嘉義市長，對手是尋求連任的國民黨市長黃敏惠。', ['cy-wiki-tu']]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '黃敏惠連任', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨黃敏惠擊敗民進黨涂醒哲，連任嘉義市長。', ['@vote', 'cy-epoch-2009', 'cy-wiki-tu']],
        ['note', '大紀元稱嘉義市是藍軍在南部少數執政的縣市，黃敏惠穩住市長寶座，但「贏面不如預期」。', ['cy-epoch-2009']]], nums: [
        ['calc', '與2005年相比，國民黨少4,824票，民進黨少854票；投票率由70.77%降至66.96%。', ['@2005', '@vote']]] },
      { id: 'chen-nominated-2014', date: '2014-09-08', type: 'party', title: '國民黨推出陳以真', scene: { outline: true }, blocks: [
        ['fact', '國民黨提名的陳以真時年37歲，為記者出身、曾任青輔會主委，《臺北時報》稱有人臆測她受總統馬英九與金溥聰青睞，她否認。批評者質疑她的年齡與缺乏地方行政經歷。', ['cy-tt-2014']],
        ['note', '民進黨已於2014年4月23日再度提名涂醒哲。', ['cy-wiki-tu']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '涂醒哲翻轉嘉義市', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨涂醒哲擊敗國民黨陳以真，當選嘉義市長；公視稱他是嘉義市31年來第一位男性市長，並使嘉義市由藍轉綠。', ['@vote', 'cy-pts-2014', 'cy-pts-2014b']]], nums: [
        ['calc', '與2009年相比，國民黨少3,854票，民進黨多13,430票；投票率由66.96%升至70.96%。', ['@2009', '@vote']]] },
      { id: 'acting-kmt-chair-2016', date: '2016-01-18', type: 'office', title: '黃敏惠代理國民黨主席', scene: { outline: true }, blocks: [
        ['fact', '卸任市長的黃敏惠在朱立倫辭去黨主席後，於2016年1月18日至3月30日代理國民黨主席；隨後黨主席補選中她名列第二，落後洪秀柱。', ['cy-wiki-huang']]], impact: [] },
      { id: 'health-bureau-2017', date: '2017', type: 'event', title: '衛生局長去職風波', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，2017年衛生局長黃維民離職，公開稱自己是被迫離職，並指涂醒哲在人事與疫苗採購上有不當指示；涂醒哲否認並提告誹謗，嘉義地檢署作出不起訴處分。該條目頂部有宣傳性內容、過度細節與偏重特定爭議的維護標籤。', ['cy-wiki-tu']]], impact: [] },
      { id: 'poll-2018', date: '2018-10-14', type: 'poll', title: '三強鼎立的選前民調', scene: { outline: true }, blocks: [
        ['fact', '公視報導，國民黨籍市議會議長蕭淑麗脫黨參選，與黃敏惠同屬藍營，可能分票；蔡英文為涂醒哲站台。', ['cy-pts-2018']],
        ['fact', 'TVBS民調（2018年10月10至14日，803份有效樣本）原始支持度為黃敏惠35%、涂醒哲29%、蕭淑麗15%、未決定20%；以判別分析推估涂醒哲42%、黃敏惠41%。涂醒哲施政滿意度43%、不滿意32%。', ['cy-tvbs-poll2018']]], impact: [
        ['涂醒哲', 'DPP', 'mixed', 'data', 'TVBS民調', '2018年10月10至14日調查803人', '推估與黃敏惠僅差1個百分點，施政滿意度43%、不滿意32%，喜好度為32%喜歡、34%不喜歡，黃敏惠為47%喜歡、20%不喜歡。', ['cy-tvbs-poll2018']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '黃敏惠回任，涂醒哲一任', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨黃敏惠以2,302票之差勝過尋求連任的民進黨涂醒哲，公視形容為「驚險」；無黨籍的蕭淑麗也參選。', ['@vote', 'cy-pts-2018win', 'cy-storm-2018']]], nums: [
        ['calc', '與2014年相比，國民黨少7,550票，民進黨少18,442票；投票率由70.96%降至67.91%。', ['@2014', '@vote']]] },
      { id: 'invalidation-suit-2018', date: '2018-12-06', type: 'court', title: '支持者提選舉無效之訴', scene: { outline: true }, blocks: [
        ['fact', '涂醒哲的支持者、嘉義市果菜市場總經理陳火川於2018年12月6日提起選舉無效之訴，理由包括公投與選舉同日舉行造成排隊過長、壓低投票率。涂醒哲說尊重並感謝支持者提告；黃敏惠說尊重人民權利，但希望勿浪費社會資源。', ['cy-pts-2018suit']]], impact: [] },
      { id: 'lee-nominated-2022', date: '2022-07-06', type: 'party', title: '民進黨徵召李俊俋', scene: { outline: true }, blocks: [
        ['fact', '民進黨於2022年7月6日徵召前立委、總統府副秘書長李俊俋參選嘉義市長；他曾在2019年立委初選中輸給王美惠。', ['cy-tvbs-2022-lee', 'cy-wiki-wang']]], impact: [
        ['李俊俋', 'DPP', 'down', 'view', 'TVBS特稿', '選後評論', '報導稱民進黨提名時間偏晚、黨內紛爭尚未平息，李俊俋回嘉義時起步較晚。', ['cy-tvbs-2022-win']]] },
      { id: 'death-2022', date: '2022-11-02', type: 'event', title: '候選人黃紹聰病逝，選舉停止', scene: { outline: true }, blocks: [
        ['fact', '無黨籍候選人黃紹聰於11月初凌晨過世，依《公職人員選舉罷免法》第30條，中選會公告嘉義市長選舉停止，並將重行選舉。公視報導死因為心肌梗塞；當時已登記的候選人共6人，其餘人須重新登記、抽籤。', ['cy-tvbs-2022-death', 'cy-pts-2022-post', 'cy-tt-2022']],
        ['note', 'TVBS報導寫為11月1日，與公視、臺北時報的11月2日不同；TVBS稿件發布日為11月2日，應是筆誤。', ['cy-tvbs-2022-death', 'cy-pts-2022-post', 'cy-tt-2022']]], impact: [] },
      { id: 'postponed-2022', date: '2022-11-03', type: 'event', title: '重行選舉訂於12月18日', scene: { outline: true }, blocks: [
        ['fact', '中選會訂重行選舉投票日為12月18日，11月8至12日重新受理登記。公視稱這是2007年修法後首次因縣市長候選人死亡而重行選舉。黃敏惠表示社會成本難以估計；李俊俋宣布先暫停選舉活動，全力輔選民進黨議員候選人。', ['cy-pts-2022-post']],
        ['note', '中山大學教授廖達琪指出，里長選舉組織綿密，里長會催票，也連動議員選情。', ['cy-pts-2022-post']]], impact: [] },
      { id: 'election-2022', date: '2022-12-18', type: 'election', vote: '2022', title: '黃敏惠第四度當選', scene: { vote: '2022' }, blocks: [
        ['fact', '延後至12月18日投票的嘉義市長選舉，國民黨黃敏惠擊敗民進黨李俊俋與三名無黨籍候選人，連任。維基百科條目稱她是嘉義市首位四度當選的市長。', ['@vote', 'cy-tt-2022', 'cy-tvbs-2022-win', 'cy-wiki-huang']],
        ['note', '《臺北時報》與TVBS都指出投票率只有四成多；TVBS稱創歷年新低。', ['cy-tt-2022', 'cy-tvbs-2022-win']]], nums: [
        ['calc', '與2018年相比，國民黨多1,316票，民進黨少23,466票；投票率由67.91%降至43.99%。', ['@2018', '@vote']]] },
      { id: 'wang-nominated-2025', date: '2025-10', type: 'party', title: '民進黨提名王美惠', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，民進黨於2025年10月提名立委王美惠參選2026年嘉義市長。', ['cy-wiki-wang']]], impact: [] },
      { id: 'bluewhite-poll-2026', date: '2026-04-07', type: 'party', title: '藍白合民調由張啓楷出線', scene: { outline: true }, blocks: [
        ['fact', '國民黨與民眾黨於4月2至4日進行整合民調，4月7日公布由民眾黨前立委張啓楷勝過國民黨的翁壽良，成為共同提名人；雙方未公布具體數字。黃敏惠表示支持共同提名人。', ['cy-pts-2026-0407', 'cy-udn-2026-0408']],
        ['note', '聯合報分析認為，張啓楷勝出的原因包括知名度與媒體經驗、承諾延續黃敏惠施政、柯文哲擔任競選總幹事；翁壽良依賴傳統地面戰，黃敏惠的站台未見明顯加分。', ['cy-udn-2026-0407']]], impact: [
        ['張啓楷', 'TPP', 'up', 'view', '聯合報分析', '藍白合民調後', '報導列出三項關鍵：知名度與空戰優勢、定位為延續黃敏惠路線、柯文哲多次到嘉義助選。', ['cy-udn-2026-0407']],
        ['國民黨', 'KMT', 'down', 'view', '聯合報分析', '藍白合民調後', '報導稱國民黨基層與議員面臨選區規劃壓力，民眾黨在東區提名議員也擠壓國民黨空間。', ['cy-udn-2026-0407']]] },
      { id: 'poll-2026-04', date: '2026-04-30', type: 'poll', title: 'TVBS民調：王美惠領先6點', scene: { outline: true }, blocks: [
        ['fact', 'TVBS民調（2026年4月24至30日，948名20歲以上市民，誤差±3.2個百分點）顯示王美惠43%、張啓楷37%，約兩成未決定；張啓楷在20至29歲族群領先，東區也領先，西區與40歲以上則王美惠領先。', ['cy-udn-2026-poll', 'cy-tvbs-2026-poll']]], impact: [
        ['王美惠', 'DPP', 'up', 'data', 'TVBS民調', '2026年4月24至30日調查948人', '領先張啓楷6個百分點；民進黨支持者九成支持她，中立選民41%比23%領先。', ['cy-tvbs-2026-poll']],
        ['張啓楷', 'TPP', 'mixed', 'data', 'TVBS民調', '2026年4月24至30日調查948人', '年輕選民與東區領先，但整體落後。', ['cy-udn-2026-poll']]] },
      { id: 'poll-2026-07', date: '2026-07-20', type: 'poll', title: '張啓楷稱差距縮至3.5點', scene: { outline: true }, blocks: [
        ['fact', '警政時報報導，張啓楷說商傳媒民調顯示他與王美惠的差距由TVBS民調的6點縮小為3.5點；報導未載該民調的支持率、樣本與調查日期，數字出自張啓楷說法，未見獨立查證。', ['cy-tcpt-2026-07']]], impact: [
        ['張啓楷', 'TPP', 'up', 'self', '張啓楷', '2026年7月受訪', '他說差距縮小，兩次民調都顯示40歲以下偏向他。', ['cy-tcpt-2026-07']]] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '王美惠當選，嘉義市轉綠', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨王美惠擊敗國民黨與民眾黨共推的張啓楷，當選嘉義市長；嘉義市是全臺唯一的藍白合示範區。', ['@vote', 'cy-pts-2026-result']]], nums: [
        ['calc', '與2022年相比，民進黨多37,025票；投票率由43.99%升至61.41%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'chiayicity-mayor/election-1997': { facts: [
      ['公開來源未對這次選舉的勝負提出解釋；維基百科條目僅列出得票表。', ['cy-wiki-1997']]], why: [] },
    'chiayicity-mayor/election-2001': { facts: [
      ['維基百科條目只列結果，未說明陳麗貞勝選原因；該條目導言稱她獲民進黨支持，但民進黨另有候選人黃正男參選，本稿未採信此說。', ['cy-wiki-2001']]], why: [] },
    'chiayicity-mayor/election-2005': { facts: [
      ['《臺北時報》選前報導稱國民黨已23年未執政嘉義市，民進黨自己的民調顯示陳麗貞落後約3點；這是選前形勢描述，不是勝負原因。', ['cy-tt-2005']]], why: [] },
    'chiayicity-mayor/election-2009': { facts: [
      ['大紀元稱黃敏惠「贏面不如預期」，並稱各界普遍把藍綠得票消長解讀為馬英九執政一年的警訊；這是全國層次的描述，並非針對嘉義市的原因分析。', ['cy-epoch-2009']]], why: [] },
    'chiayicity-mayor/election-2014': { facts: [
      ['公視稱涂醒哲是嘉義市31年來第一位男性市長，傳統國民黨票倉東區也由他小勝。報導未分析原因。', ['cy-pts-2014b']]], why: [
      ['L', 'self', '陳以真', '敗選當晚談話', '她說「是以真努力不夠，沒完成大家的期待」；支持者被問為何落選時多答不知道。', ['cy-pts-2014b', 'cy-pts-2014']]] },
    'chiayicity-mayor/election-2018': { facts: [
      ['公視報導，涂醒哲表示連任後將以鐵路高架化為首要推動政策；黃敏惠說嘉義市這幾年停滯。', ['cy-pts-2018']]], why: [
      ['W', 'view', '風傳媒', '開票當晚報導', '黃敏惠任內政績受肯定，出身政治世家、父親黃永欽曾任省議員，在雲嘉南藍綠兩派都有人脈；蕭淑麗分票使勝選相當驚險。', ['cy-storm-2018']],
      ['L', 'view', '公視', '選前報導', '部分市民對涂醒哲施政有批評；公視並指出藍營的黃敏惠與蕭淑麗可能分票。', ['cy-pts-2018']],
      ['L', 'self', '涂醒哲支持者陳火川', '提選舉無效之訴時', '他們主張公投與選舉同日舉行造成排隊過長、壓低投票率；法院未見於本稿資料，此為一方主張。', ['cy-pts-2018suit']]] },
    'chiayicity-mayor/election-2022': { facts: [
      ['選舉因候選人黃紹聰過世，由11月26日延至12月18日；《臺北時報》與TVBS都指出投票率只有四成多。', ['cy-tt-2022', 'cy-tvbs-2022-win']]], why: [
      ['W', 'view', 'TVBS特稿', '選後評論', '黃敏惠任市長約13年，被視為雲嘉地區重量級人物；對手提名較晚；11月26日九合一選舉中選民對中央政府不滿，原本預期嘉義藍綠基本盤五五開，但選民對中央政府不滿，環境不利民進黨；延期後選情偏冷，外地年輕人未返鄉，年長在地選民成為關鍵。', ['cy-tvbs-2022-win']],
      ['L', 'view', 'TVBS引述在地綠營人士與觀察者', '選後報導', '黃家在嘉義影響力深厚，黃敏惠從未輸過市長或立委選舉；李俊俋形象被認為較不親民；民進黨幹部助選效果有限；延期被形容為延後一場注定的敗選。', ['cy-tvbs-2022-lee']],
      ['L', 'self', '李俊俋', '敗選談話', '他說自己的意志力已到極限，願意承擔責任，並承諾繼續努力。', ['cy-tvbs-2022-lee', 'cy-tt-2022']]] },
    'chiayicity-mayor/election-2026': { facts: [
      ['公視稱，儘管有藍白整合與執政優勢，嘉義市仍由藍轉綠。', ['cy-pts-2026-result']]], why: [
      ['L', 'self', '張啓楷', '敗選談話', '他說自己兩年多的拚命，比不上對手22年的深耕，向支持者致歉並承認基層經營不足。', ['cy-pts-2026-result']],
      ['W', 'self', '民進黨市議員林煒軒', '選前聯合報報導', '他說這是在地深耕對上空降；報導轉述他稱在嘉義22年的王美惠熟悉嘉義的街區。', ['cy-udn-2026-0408']]] }
  });
  // ---------- 嘉義縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'cyx-wiki-mag': ['維基百科條目「嘉義縣縣長」', 'https://zh.wikipedia.org/wiki/嘉義縣縣長'],
    'cyx-wiki97': ['維基百科條目「1997年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'cyx-wiki01': ['維基百科條目「2001年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'cyx-wiki-chen': ['維基百科條目「陳明文」', 'https://zh.wikipedia.org/wiki/陳明文'],
    'cyx-wiki-chang': ['維基百科條目「張花冠」', 'https://zh.wikipedia.org/wiki/張花冠'],
    'cyx-wiki-weng': ['維基百科條目「翁章梁」', 'https://zh.wikipedia.org/wiki/翁章梁'],
    'cyx-tt-2008': ['Taipei Times，2008年11月15日', 'https://www.taipeitimes.com/News/front/archives/2008/11/15/2003428672'],
    'cyx-storm-2008': ['風傳媒「歷史新新聞」', 'https://www.storm.mg/article/5190015'],
    'cyx-epoch-2009': ['大紀元，2009年12月5日', 'https://www.epochtimes.com/b5/9/12/5/n2745225.htm'],
    'cyx-pts-2013': ['公視新聞網，2013年8月16日', 'https://news.pts.org.tw/article/247889'],
    'cyx-ltn-2014': ['自由時報，2014年11月20日', 'https://news.ltn.com.tw/news/local/paper/831703'],
    'cyx-nownews-2017': ['NOWnews，2017年9月24日', 'https://www.nownews.com/news/2612782'],
    'cyx-nownews-2017b': ['NOWnews，2017年9月25日', 'https://www.nownews.com/news/2613272'],
    'cyx-tvbs-2017': ['TVBS，2017年9月17日', 'https://news.tvbs.com.tw/politics/771517'],
    'cyx-newtalk-2018a': ['新頭殼，2018年3月6日', 'https://newtalk.tw/news/view/2018-03-06/116399'],
    'cyx-newtalk-2018b': ['新頭殼，2018年10月8日', 'https://newtalk.tw/news/view/2018-10-08/149997'],
    'cyx-cna-2018': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/firstnews/201811245009.aspx'],
    'cyx-cna-2018v': ['中央社，2018年12月13日', 'https://www.cna.com.tw/news/firstnews/201812130218.aspx'],
    'cyx-pts-2022': ['公視新聞網，2022年', 'https://news.pts.org.tw/article/612558'],
    'cyx-cna-2022': ['中央社，2022年11月28日', 'https://www.cna.com.tw/news/aipl/202211280145.aspx'],
    'cyx-ltn-2026a': ['自由時報，2026年1月', 'https://news.ltn.com.tw/news/politics/breakingnews/5309367'],
    'cyx-ltn-2026b': ['自由時報，2026年5月26日', 'https://news.ltn.com.tw/news/ChiayiCounty/breakingnews/5450524'],
    'cyx-udn-2026': ['聯合新聞網，2026年5月26日', 'https://udn.com/news/story/124652/9527155'],
    'cyx-cna-2026': ['中央社，2026年9月3日', 'https://cna.com.tw/news/aipl/202609030072.aspx'],
    'cyx-nownews-2026': ['NOWnews，2026年11月29日', 'https://www.nownews.com/news/6896590']
  });
  window.TS_STORIES['head/chiayi-county'] = {
    seat: 'chiayicounty-mayor',
    county: '嘉義縣',
    title: '嘉義縣長',
    dek: '嘉義縣長自1951年起由縣民直選；民進黨自2001年陳明文當選後連續執政，2026年由民進黨蔡易餘對上國民黨支持的無黨籍吳品叡。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '李雅景連任縣長', scene: { vote: '1997' }, blocks: [
        ['fact', '國民黨籍的現任縣長李雅景擊敗民進黨提名的何嘉榮，連任。維基百科條目稱李雅景是「黃派」掌門人。', ['@vote', 'cyx-wiki97']],
        ['note', '同一條目說，1997年全國23個縣市長中民進黨贏12席、國民黨8席，並稱這場選舉被視為對李登輝政府的信任投票。', ['cyx-wiki97']]] },
      { id: 'party-2000', date: '2000', type: 'party', title: '陳明文退出國民黨', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，陳明文於2000年未獲國民黨提名而離開該黨，2001年加入民進黨並辭去立委職務，轉而參選縣長。', ['cyx-wiki-chen']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '陳明文當選，首度政黨輪替', scene: { vote: '2001' }, blocks: [
        ['fact', '民進黨籍的陳明文在國民黨提名的翁重鈞等候選人之間勝出，嘉義縣由國民黨轉為民進黨執政。', ['@vote', 'cyx-wiki01']]], nums: [
        ['calc', '與1997年相比，國民黨少19,253票，民進黨多5,258票；投票率由65.01%降至64.76%。', ['@1997', '@vote']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '陳明文連任', scene: { vote: '2005' }, blocks: [
        ['fact', '陳明文代表民進黨連任縣長。', ['@vote', 'cyx-wiki-chen']]], nums: [
        ['calc', '與2001年相比，國民黨少7,716票，民進黨多58,719票；投票率由64.76%升至71.64%。', ['@2001', '@vote']]] },
      { id: 'detain-2008', date: '2008-10-28', type: 'court', title: '陳明文因民雄污水案遭羈押', scene: { outline: true }, blocks: [
        ['fact', '陳明文涉及民雄污水下水道工程案，被指洩漏底標。嘉義地方法院先裁定交保，檢方抗告後，台南高分院發回，更裁後改為羈押禁見。', ['cyx-storm-2008', 'cyx-cna-2018v']],
        ['fact', '據《台北時報》2008年11月15日報導，他在羈押中持續絕食抗議；時任民進黨團總召張花冠稱絕食是「最溫和、也最嚴厲」的抗議（《台北時報》英文原句的中譯），其妻向檢方陳情加速偵辦或放人。', ['cyx-tt-2008']],
        ['fact', '維基百科「嘉義縣縣長」條目記載，這段期間由副縣長黃癸楠代理縣長，至12月9日陳明文復職；維基百科「陳明文」條目載他11月21日交保。兩條目對停職與復職日期的寫法不完全相同。', ['cyx-wiki-mag', 'cyx-wiki-chen']],
        ['fact', '一審嘉義地院判無罪；2017年9月台南高分院改判洩密罪成立，處有期徒刑6個月，2018年12月13日最高法院駁回上訴定讞。', ['cyx-cna-2018v']]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '張花冠當選，首位女縣長', scene: { vote: '2009' }, blocks: [
        ['fact', '民進黨籍的張花冠在選前數日卸下立委職務，對上國民黨的翁重鈞。維基百科條目稱她是嘉義縣首位女縣長。', ['@vote', 'cyx-wiki-chang']]], nums: [
        ['calc', '與2005年相比，國民黨多19,781票，民進黨少6,143票；投票率由71.64%升至75.29%。', ['@2005', '@vote']]] },
      { id: 'dapu-2012', date: '2012-07-31', type: 'court', title: '大埔美案搜索縣府', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，檢方於2012年7月31日搜索縣政府和縣長官邸等61處，並傳訊她，她以300萬元交保；2013年8月檢方起訴她涉收受廠商賄款。', ['cyx-wiki-chang']],
        ['fact', '公視新聞網網頁標題顯示，嘉義地檢署於2013年8月16日起訴張花冠並求處重刑。', ['cyx-pts-2013']]], impact: [] },
      { id: 'acquit-2014', date: '2014-04-03', type: 'court', title: '大埔美案一審無罪', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，嘉義地方法院於2014年4月3日判張花冠無罪。', ['cyx-wiki-chang']]], impact: [] },
      { id: 'debate-2014', date: '2014-11-20', type: 'debate', title: '縣長候選人政見會', scene: { outline: true }, blocks: [
        ['fact', '據自由時報報導，現任的張花冠主打「嘉義新時代」，並稱大埔、馬稠後兩個產業園區將帶來每年約1200億元產值與3.5萬個工作機會。', ['cyx-ltn-2014']],
        ['fact', '第三度挑戰縣長的國民黨立委翁重鈞，引述媒體調查說嘉義縣在經濟、就業與財政競爭力排名全國最後，主張換人做。', ['cyx-ltn-2014']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '張花冠連任', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨籍的張花冠連任，對手為國民黨的翁重鈞與無黨籍候選人。', ['@vote', 'cyx-ltn-2014', 'cyx-wiki-chang']]], nums: [
        ['calc', '與2009年相比，國民黨少24,485票，民進黨多16,066票；投票率由75.29%降至74.19%。', ['@2009', '@vote']]] },
      { id: 'court-2017', date: '2017-07-28', type: 'court', title: '張花冠二審洩密案有罪', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，高雄高分院於2017年7月28日就大埔美第二期案認定張花冠違反保密規定，處1年10月，得易科罰金，貪污部分證據不足。', ['cyx-wiki-chang']]], impact: [] },
      { id: 'feud-2017', date: '2017-09-20', type: 'event', title: '花文之爭：張花冠控陳明文', scene: { outline: true }, blocks: [
        ['fact', '據NOWnews報導，張花冠指陳明文9月13日深夜在廟會中摟她的肩（陳明文稱只是在她耳邊說話），9月20日向警方報案；23日她在臉書稱，他說案子已處理好，宣判後「會讓我死的很難看」。', ['cyx-nownews-2017']],
        ['fact', '陳明文表示張花冠前後說法不一，自請民進黨廉政委員會調查，並辭去中央選對會召集人。張花冠希望陳明文支持其弟媳王蘭芬接任縣長；陳明文說政黨提名須經公開初選，無法指定接班人。', ['cyx-nownews-2017b']],
        ['fact', 'TVBS 9月17日報導，兩人對接班人意見不合：陳明文支持翁章梁，張花冠支持副縣長吳芳銘。報導指出，民進黨已在嘉義縣執政16年，國民黨幾乎沒有機會。', ['cyx-tvbs-2017']]], impact: [] },
      { id: 'primary-2018', date: '2018-03-06', type: 'party', title: '民進黨初選翁章梁勝出', scene: { outline: true }, blocks: [
        ['fact', '民進黨公布初選民調，前農委會副主委翁章梁得43.77%，縣議長張明達得35.36%。據新頭殼，翁章梁險勝，蔡英文出面調和。', ['cyx-newtalk-2018a', 'cyx-wiki-weng', 'cyx-newtalk-2018b']],
        ['fact', '據新頭殼，張花冠腿部受傷，由副縣長吳芳銘代為主持縣政。吳芳銘其後脫黨參選。', ['cyx-newtalk-2018b']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '翁章梁當選', scene: { vote: '2018' }, blocks: [
        ['fact', '民進黨提名的翁章梁，對手包括國民黨的吳育仁、脫黨參選的副縣長吳芳銘，以及無黨籍的林國龍；翁章梁當選。', ['@vote', 'cyx-newtalk-2018b', 'cyx-cna-2018']]], nums: [
        ['calc', '與2014年相比，國民黨少20,245票，民進黨少48,111票；投票率由74.19%降至70.75%。', ['@2014', '@vote']]] },
      { id: 'verdict-2018', date: '2018-12-13', type: 'court', title: '陳明文洩密案定讞', scene: { outline: true }, blocks: [
        ['fact', '最高法院駁回陳明文上訴，他因洩漏民雄污水工程底標，被處有期徒刑6個月，得易科罰金。陳明文表示偵查蒐證有瑕疵，將尋求其他救濟。', ['cyx-cna-2018v']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '翁章梁連任', scene: { vote: '2022' }, blocks: [
        ['fact', '民進黨籍的翁章梁連任，對手為國民黨的王育敏。公視新聞網報導，他以約7萬票的差距勝出，無效票率3.9%，高於全國平均的2.5%。', ['@vote', 'cyx-pts-2022', 'cyx-cna-2022']]], nums: [
        ['calc', '與2018年相比，國民黨多17,274票，民進黨多26,489票；投票率由70.75%降至67.32%。', ['@2018', '@vote']]] },
      { id: 'primary-2026', date: '2026-01-14', type: 'party', title: '蔡易餘出線代表民進黨', scene: { outline: true }, blocks: [
        ['fact', '民進黨1月14日公布初選民調，立委蔡易餘以約26個百分點的差距勝過縣議員黃榮利。當時假設的對手是國民黨立委王育敏，三家民調、1200份有效樣本的結果：蔡易餘64.8135%、王育敏14.2338%；黃榮利對王育敏為38.1949%比16.3175%。', ['cyx-ltn-2026a']]], impact: [] },
      { id: 'kmt-2026', date: '2026-05-26', type: 'party', title: '國民黨禮讓無黨籍吳品叡', scene: { outline: true }, blocks: [
        ['fact', '據聯合報與自由時報5月26日報導，國民黨縣黨部主委王育敏表示，將以「在野大聯盟」方式，禮讓無黨籍朴子市長吳品叡參選；自由時報稱此案當時仍在討論，聯合報稱仍待國民黨中央同意。', ['cyx-udn-2026', 'cyx-ltn-2026b']]], impact: [] },
      { id: 'register-2026', date: '2026-09-03', type: 'event', title: '蔡易餘、吳品叡登記', scene: { outline: true }, blocks: [
        ['fact', '中央社稱此為「另類藍綠對決」。蔡易餘登記時由縣長翁章梁等民進黨人士陪同；吳品叡自稱無黨籍，由國民黨支持，並說嘉義縣已有25年未輪替，她的參選能讓選民有新選擇。', ['cyx-cna-2026']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '蔡易餘當選', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨的蔡易餘接替任期屆滿的翁章梁，對上國民黨支持的無黨籍吳品叡，由蔡易餘勝出，民進黨續掌嘉義縣。', ['@vote', 'cyx-nownews-2026', 'cyx-cna-2026']]], nums: [
        ['calc', '與2022年相比，民進黨少22,737票；投票率由67.32%降至66.58%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'chiayicounty-mayor/election-1997': { facts: [
      ['維基百科條目稱1997年選舉被視為對李登輝政府的信任投票，這是對選舉意義的描述，不是對嘉義縣勝負的解釋。', ['cyx-wiki97']]], why: [] },
    'chiayicounty-mayor/election-2001': { facts: [
      ['陳明文2000年未獲國民黨提名而離開該黨，2001年以民進黨籍參選。這是背景，來源未把它當作勝選原因。', ['cyx-wiki-chen']]], why: [] },
    'chiayicounty-mayor/election-2005': { why: [] },
    'chiayicounty-mayor/election-2009': { why: [] },
    'chiayicounty-mayor/election-2014': { why: [] },
    'chiayicounty-mayor/election-2018': { facts: [
      ['吳芳銘脫黨參選，使民進黨內部分裂；來源未評估這對結果的影響。', ['cyx-cna-2018', 'cyx-newtalk-2018b']]], why: [
      ['W', 'view', '中央社報導', '勝選當晚報導', '翁章梁在初選中得到立委與農會支持，競選由陳明文主導。', ['cyx-cna-2018']]] },
    'chiayicounty-mayor/election-2022': { facts: [
      ['公視引述中正大學教授蔡榮祥的看法，無效票偏高可能反映選民對民進黨與挑戰的國民黨都不滿；這是對無效票的解讀，不是對勝負的解釋。', ['cyx-pts-2022']]], why: [
      ['L', 'self', '王育敏', '選後車掃感謝', '她稱選戰批評了縣府的全國競爭力末段、托育不足等問題，並表示國民黨會繼續深耕嘉義。', ['cyx-cna-2022']]] },
    'chiayicounty-mayor/election-2026': { why: [] }
  });
  // ---------- 屏東縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'pt-wiki-list': ['維基百科「屏東縣縣長」條目', 'https://zh.wikipedia.org/wiki/屏東縣縣長'],
    'pt-wiki-1997': ['維基百科「1997年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'pt-wiki-2001': ['維基百科「2001年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'pt-wiki-wu': ['維基百科「伍澤元」條目', 'https://zh.wikipedia.org/wiki/伍澤元'],
    'pt-wiki-su': ['維基百科「蘇嘉全」條目', 'https://zh.wikipedia.org/wiki/蘇嘉全'],
    'pt-wiki-tsao': ['維基百科「曹啟鴻」條目', 'https://zh.wikipedia.org/wiki/曹啟鴻'],
    'pt-wiki-pan': ['維基百科「潘孟安」條目', 'https://zh.wikipedia.org/wiki/潘孟安'],
    'pt-wiki-2014': ['維基百科「2014年中華民國地方公職人員選舉」條目', 'https://zh.wikipedia.org/wiki/2014年中華民國地方公職人員選舉'],
    'pt-wiki-2022': ['維基百科「2022年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2022年中華民國縣市長選舉'],
    'pt-bt-2004': ['今周刊（Business Today），2004年4月15日', 'https://www.businesstoday.com.tw/article/category/80392/post/200404150023/'],
    'pt-pts-2005': ['公視新聞網，選前報導（頁面標示日期為2011年8月2日，內容為2005年縣長選戰）', 'https://news.pts.org.tw/article/74055'],
    'pt-tvbs-2008': ['TVBS，2008年1月12日', 'https://news.tvbs.com.tw/politics/157220'],
    'pt-tt-morakot1': ['Taipei Times，2009年8月9日', 'https://www.taipeitimes.com/News/front/archives/2009/08/09/2003450722'],
    'pt-tt-morakot2': ['Taipei Times，2009年8月11日', 'https://www.taipeitimes.com/News/front/archives/2009/08/11/2003450892'],
    'pt-wiki-2009': ['維基百科「2009年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2009年中華民國縣市長選舉'],
    'pt-ltn-aolanbi': ['自由時報，2014年5月10日', 'https://news.ltn.com.tw/amp/news/local/paper/777837'],
    'pt-epoch-2009': ['大紀元，2009年12月5日', 'https://www.epochtimes.com/b5/9/12/5/n2745225.htm'],
    'pt-ltn-morakot': ['自由時報，2019年8月12日', 'https://news.ltn.com.tw/news/life/paper/1309922'],
    'pt-storm-2014': ['風傳媒，2014年9月21日（洪耀南觀點）', 'https://www.storm.mg/article/23619'],
    'pt-cna-2018-05': ['中央社，2018年5月24日', 'https://www.cna.com.tw/news/aipl/201805240254.aspx'],
    'pt-ltn-2018-10': ['自由時報，2018年10月20日', 'https://news.ltn.com.tw/news/focus/paper/1240748'],
    'pt-storm-2018-poll': ['風傳媒，2018年10月24日（台灣指標民調）', 'https://www.storm.mg/article/567506'],
    'pt-cna-2018-11': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/firstnews/201811240202.aspx'],
    'pt-tvbs-2022-primary': ['TVBS，2022年4月7日', 'https://news.tvbs.com.tw/politics/1760298'],
    'pt-pts-2022-11a': ['公視新聞網，2022年11月10日', 'https://news.pts.org.tw/article/608790'],
    'pt-pts-2022-su': ['公視新聞網，2022年11月13日前後', 'https://news.pts.org.tw/article/609171'],
    'pt-cna-2022-recount': ['中央社，2022年11月28日', 'https://www.cna.com.tw/news/aipl/202211280103.aspx'],
    'pt-pts-2022-suit': ['公視新聞網，2022年12月2日', 'https://news.pts.org.tw/article/612302'],
    'pt-ltn-2025-court': ['自由時報，2025年1月19日', 'https://news.ltn.com.tw/news/politics/breakingnews/4928070'],
    'pt-udn-2025-kmt': ['聯合新聞網，2025年12月24日', 'https://udn.com/news/story/124652/9224644'],
    'pt-udn-2026-scholar': ['聯合新聞網，2026年1月8日', 'https://udn.com/news/story/124652/9253013'],
    'pt-udn-2026-dpp': ['聯合新聞網，2026年2月4日', 'https://udn.com/news/story/124652/9308795'],
    'pt-udn-2026-reg': ['聯合新聞網，2026年9月4日', 'https://money.udn.com/money/story/7307/9735280'],
    'pt-ltn-2026-reg': ['自由時報，2026年9月4日', 'https://news.ltn.com.tw/news/politics/breakingnews/5563571'],
    'pt-ltn-2026-forum': ['自由時報，2026年11月19日', 'https://news.ltn.com.tw/news/politics/paper/1779063'],
    'pt-pts-2026': ['公視新聞網，2026年11月29日', 'https://news.pts.org.tw/article/837812']
  });
  window.TS_STORIES['head/pingtung-county'] = {
    seat: 'pingtung-mayor',
    county: '屏東縣',
    title: '屏東縣長',
    dek: '屏東縣長自1997年起由民進黨連續執政，國民黨在2018、2022與2026年三度提名同一人蘇清泉挑戰；2022年落敗後蘇清泉提訴，法院判決他敗訴。',
    impact: true,
    steps: [
      { id: 'wu-1997', date: '1997-10', type: 'court', title: '前縣長伍澤元涉案遭停職', scene: { outline: true }, blocks: [
        ['fact', '縣長名錄條目指出，國民黨籍的伍澤元（1993年就任）在1997年遭停職羈押，張滿泉自10月15日起代理縣長至12月20日；該條目註記他涉嫌收賄600萬元。伍澤元個人條目說該案（板橋四汴頭抽水站弊案）於1996年爆發、收受賄款600萬元，並稱他的任期結束日在條目內兩處寫法不一（1996年與1997年）。', ['pt-wiki-list', 'pt-wiki-wu']],
        ['fact', '伍澤元個人條目說，一審判無期徒刑，二審改判15年，之後交保就醫，最高法院發回更審；他仍在1998年當選立法委員。', ['pt-wiki-wu']]], impact: [] },
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '蘇嘉全當選，民進黨首度執政屏東', scene: { vote: '1997' }, blocks: [
        ['fact', '民進黨的蘇嘉全擊敗國民黨的曾永權與無黨籍的李景雯。維基百科條目把屏東列為此屆由國民黨轉到民進黨的縣市之一。蘇嘉全於12月20日就任。', ['@vote', 'pt-wiki-1997', 'pt-wiki-su']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '蘇嘉全連任', scene: { vote: '2001' }, blocks: [
        ['fact', '民進黨的蘇嘉全尋求連任，擊敗國民黨的王進士與無黨籍的李景雯。這場選舉與立法委員選舉同日舉行。', ['@vote', 'pt-wiki-2001']]], nums: [
        ['calc', '與1997年相比，國民黨多5,430票，民進黨多11,778票；投票率由65.85%升至66.81%。', ['@1997', '@vote']]] },
      { id: 'wu-2003', date: '2003-11', type: 'court', title: '伍澤元出走並遭通緝', scene: { outline: true }, blocks: [
        ['fact', '伍澤元2001年12月競選立委連任落選，之後前往中國大陸；2002年臺灣高等法院發布通緝，2003年11月行政院將他列為十大通緝要犯。他於2008年9月22日在上海病逝。', ['pt-wiki-wu']]], impact: [] },
      { id: 'minister-2004', date: '2004-04-08', type: 'office', title: '蘇嘉全轉任內政部長，吳應文代理', scene: { outline: true }, blocks: [
        ['fact', '蘇嘉全於2004年4月8日卸任縣長，4月9日出任內政部長；副縣長吳應文代理縣長至2005年12月。今周刊報導，陳水扁在總統選舉前已承諾延攬他入閣，並稱他創下屏東縣長二十年來唯一連任紀錄。', ['pt-wiki-su', 'pt-wiki-list', 'pt-bt-2004']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '曹啟鴻當選', scene: { vote: '2005' }, blocks: [
        ['fact', '民進黨提名曾任兩屆立委的曹啟鴻，與國民黨籍的屏東市長王進士、無黨籍縣議員宋麗華競爭。曹啟鴻當選，於12月20日就任。選前公視報導說蘇嘉全任內八年推動觀光，曹啟鴻稱遊客人數從約300萬增至約700萬。', ['@vote', 'pt-pts-2005', 'pt-wiki-tsao']]], nums: [
        ['calc', '與2001年相比，國民黨多20,344票，民進黨少23,084票；投票率由66.81%升至70.68%。', ['@2001', '@vote']]] },
      { id: 'legislative-2008', date: '2008-01-12', type: 'event', title: '立委選舉：屏東三席藍綠二比一', scene: { outline: true }, blocks: [
        ['fact', 'TVBS報導，2008年1月12日立法委員選舉全國區域席次國民黨61席、民進黨13席；屏東縣三個選區由民進黨蘇震清（第一選區）、國民黨王進士（第二選區）、民進黨潘孟安（第三選區）當選。王進士是2005年縣長選舉的國民黨候選人，潘孟安後來在2014年當選縣長。', ['pt-tvbs-2008']],
        ['note', '來源只列出席次，沒有評估這個結果對縣長曹啟鴻的影響。', []]], impact: [] },
      { id: 'morakot-2009', date: '2009-08-08', type: 'event', title: '莫拉克風災襲擊林邊、佳冬', scene: { outline: true }, blocks: [
        ['fact', 'Taipei Times報導，莫拉克颱風期間屏東尾寮山累積雨量2,051毫米，為全國最高；佳冬、塭豐淹水深達兩層樓，五座主要橋梁封閉，農委會表示屏東縣符合農業天然災害救助條件。自由時報後來報導林邊溪潰堤，林邊、佳冬成為一片汪洋，政府與民間約花兩個月才大致恢復原狀。', ['pt-tt-morakot1', 'pt-ltn-morakot']],
        ['fact', '8月11日Taipei Times引述聯合晚報：屏東縣政府說林邊、佳冬未被列入撤離警告，中央應變中心只要求撤離霧台三村；行政院發言人蘇俊賓說劃定撤離範圍是地方政府的責任，並舉屏東為問題地區，馬英九總統也說部分地方反應太慢、地方應負完全責任。這是中央與縣府互相說法不一的紀錄，報導未提曹啟鴻本人。', ['pt-tt-morakot2']],
        ['note', '來源沒有評估此事對曹啟鴻選情的影響。', []]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '曹啟鴻連任', scene: { vote: '2009' }, blocks: [
        ['fact', '維基百科條目列出，民進黨的曹啟鴻連任，對手是國民黨籍、時任縣議會議長周典論；條目列出聯合報（11月21日，曹40%對周24%）與旺旺中時（11月18日，曹51%對周26%）民調均顯示曹啟鴻領先，且他在除原住民山地鄉與琉球鄉外各鄉鎮市得票率都超過周典論。同日全國17縣市長中，國民黨贏12席，民進黨贏宜蘭、雲林、嘉義、屏東4席。', ['@vote', 'pt-wiki-2009']]], nums: [
        ['calc', '與2005年相比，國民黨少10,544票，民進黨多54,202票；投票率由70.68%降至68.09%。', ['@2005', '@vote']]] },
      { id: 'su-2010', date: '2010-11-27', type: 'event', title: '蘇嘉全轉戰臺中市長落選', scene: { outline: true }, blocks: [
        ['fact', '前縣長蘇嘉全於2010年11月27日參選臺中市長，以些微差距落敗；他曾兩度出任民進黨祕書長（2009年12月至2010年5月、2010年12月至2012年6月），2011年9月接受蔡英文邀請搭檔，2012年1月14日副總統選舉落敗。', ['pt-wiki-su']],
        ['note', '來源只說明他的個人經歷，未評估對屏東縣政局的影響。', []]], impact: [] },
      { id: 'aolanbi-2012', date: '2012', type: 'policy', title: '縣府公告阿塱壹古道海岸為自然保留區', scene: { outline: true }, blocks: [
        ['fact', '自由時報2014年5月報導，縣府在2012年將旭海至觀音鼻海岸公告為縣級自然保留區、禁止開發；曹啟鴻堅持保護立場，推動台26線通車的地方團體仍持續訴求，任期將屆也讓政策能否延續受關注。', ['pt-ltn-aolanbi']],
        ['note', '來源沒有評估此事對縣長或兩黨的政治影響。公告的月日報導未載。', []]], impact: [] },
      { id: 'chien-2014', date: '2014-09-17', type: 'party', title: '簡太郎辭政委返鄉參選', scene: { outline: true }, blocks: [
        ['fact', '國民黨提名的簡太郎於9月17日宣布辭去行政院政務委員，返鄉參選縣長；他在餿水油事件後批評民進黨執政的屏東縣府執法不力。', ['pt-storm-2014']],
        ['fact', '維基百科曹啟鴻條目說，曹啟鴻在任內承認縣府在餿水油事件中的行政稽查有疏漏，並表示將檢討；縣府另被指把衛福部有關頂新的稽查公文送給該公司。', ['pt-wiki-tsao']]], impact: [
        ['簡太郎', 'KMT', 'down', 'view', '風傳媒專欄作者洪耀南（未來事件交易所）', '9月21日選前評論', '他認為簡太郎長期不在地方政壇、靠過去中央職務的人脈，勝算很低；預測市場給潘孟安約88%的勝率。這是預測市場與評論，不是民調。', ['pt-storm-2014']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '潘孟安當選', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨的潘孟安擊敗國民黨的簡太郎，12月25日就任。', ['@vote', 'pt-wiki-2014', 'pt-wiki-pan']]], nums: [
        ['calc', '與2009年相比，國民黨少3,357票，民進黨多38,551票；投票率由68.09%升至73.53%。', ['@2009', '@vote']]] },
      { id: 'dpp-2018', date: '2018-05-24', type: 'party', title: '民進黨提名潘孟安連任，國民黨徵召蘇清泉', scene: { outline: true }, blocks: [
        ['fact', '2018年5月24日，民進黨提名潘孟安尋求連任，競選主軸為「安居樂業」，報導說他面臨年金改革與低薪對執政黨的壓力。', ['pt-cna-2018-05']],
        ['fact', '自由時報說，國民黨起初難以找到人選，最後徵召醫師出身的前不分區立委蘇清泉；蘇清泉約十年前曾在立委選舉輸給潘孟安。', ['pt-ltn-2018-10']]], impact: [] },
      { id: 'poll-2018', date: '2018-10-22', type: 'poll', title: '台灣指標民調：潘孟安領先', scene: { outline: true }, blocks: [
        ['fact', '台灣指標民調受風傳媒委託，10月20日至22日以電話訪問1,069人：潘孟安43.3%、蘇清泉17.1%、李鎔任1.5%，未表態33.1%；69.8%的受訪者滿意潘孟安的施政，19.7%不滿意。', ['pt-storm-2018-poll']]], impact: [
        ['潘孟安', 'DPP', 'up', 'data', '台灣指標民調', '10月20日至22日電話訪問1,069人', '潘孟安支持度領先蘇清泉26個百分點，約七成受訪者滿意其施政。', ['pt-storm-2018-poll']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '潘孟安連任', scene: { vote: '2018' }, blocks: [
        ['fact', '民進黨的潘孟安連任，擊敗國民黨的蘇清泉與無黨籍的李鎔任。', ['@vote', 'pt-cna-2018-11']]], nums: [
        ['calc', '與2014年相比，國民黨多15,491票，民進黨少46,144票；投票率由73.53%降至71.09%。', ['@2014', '@vote']]] },
      { id: 'morakot-2019', date: '2019-08-12', type: 'event', title: '風災十年：林邊、佳冬人口持續減少', scene: { outline: true }, blocks: [
        ['fact', '自由時報在莫拉克風災十年之際報導，林邊鄉人口減15.6%、佳冬鄉減12.5%，約為全縣減幅（6%）的兩倍以上；居民指出風災後商業萎縮、工作機會減少，加上淹水，使人口外流加速；林邊鄉永樂村長蔡玉心說，水患不治，人口還會下滑。', ['pt-ltn-morakot']]], impact: [] },
      { id: 'primary-2022', date: '2022-04-07', type: 'party', title: '民進黨初選：周春米出線', scene: { outline: true }, blocks: [
        ['fact', '民進黨在屏東縣長初選中以3,600通電話的對比式民調，讓立委周春米、莊瑞雄、鍾佳濱各自與蘇清泉對比，周春米勝出，預定4月20日中執會正式提名。民調結果為周春米58.9866%對12.6598%，莊瑞雄51.6401%對15.9056%，鍾佳濱44.8717%對15.1235%。鍾佳濱事後說電話民調方式有缺點。', ['pt-tvbs-2022-primary']]], impact: [] },
      { id: 'candidates-2022', date: '2022-05', type: 'party', title: '國民黨徵召蘇清泉，第三人詹智鈞參選', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目列出，蘇清泉於2020年12月22日宣布參選、2022年5月4日獲國民黨徵召；時代力量屏東縣黨部主委詹智鈞於6月15日獲提名參選，是第三位候選人。公視11月報導同樣稱詹智鈞代表時代力量，並說民進黨已在屏東縣長位置執政25年。', ['pt-wiki-2022', 'pt-pts-2022-11a']]], impact: [] },
      { id: 'su-chen-ching-2022', date: '2022-11-13', type: 'event', title: '無黨籍立委蘇震清替蘇清泉助講', scene: { outline: true }, blocks: [
        ['fact', '11月13日上午，曾是民進黨員、因涉收賄案退出民進黨的無黨籍立委蘇震清在屏東一處廟口替蘇清泉助講，外界解讀為倒戈。蘇震清說這是「禮尚往來」、是被政治操作，並說自己「永遠永遠最愛民進黨」；周春米說他被國民黨操作成倒戈；蘇清泉競選總部發言人洪登南說雙方理念相近。', ['pt-pts-2022-su']]], impact: [
        ['周春米', 'DPP', 'unclear', 'self', '周春米', '受訪回應', '她尊重蘇震清的解釋，並說他「被國民黨操作成倒戈」，選戰攻防難免。來源沒有評估對選情的實際影響。', ['pt-pts-2022-su']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '周春米當選，首位女縣長', scene: { vote: '2022' }, blocks: [
        ['fact', '民進黨的周春米擊敗國民黨的蘇清泉與時代力量的詹智鈞，接任任滿的潘孟安，成為屏東首位女縣長。多家民調選前低估蘇清泉，有民調顯示他支持度不到三成、周春米超過七成，但最終兩人差距很小。', ['@vote', 'pt-wiki-2022', 'pt-wiki-list', 'pt-udn-2026-scholar']]], nums: [
        ['calc', '與2018年相比，國民黨多8,942票，民進黨少45,272票；投票率由71.09%降至67.18%。', ['@2018', '@vote']]] },
      { id: 'court-2022', date: '2022-11-28', type: 'court', title: '蘇清泉聲請驗票並提選舉無效之訴', scene: { outline: true }, blocks: [
        ['fact', '11月28日，蘇清泉偕律師向屏東地方法院聲請證據保全及驗票，提出五點質疑，包括電視台報導票數有誤、部分投開票所未唱票展示選票、中選會網站選舉人數變動等。屏東縣選委會總幹事回應所有開票皆依程序，選舉人數網站數字變動是因為只計入已回報的投開票所。法院11月29日駁回證據保全聲請，蘇清泉12月2日提起抗告及選舉無效、當選無效之訴。', ['pt-cna-2022-recount', 'pt-pts-2022-suit']],
        ['fact', '2025年1月的自由時報報導說，蘇清泉對周春米提起的當選無效、選舉無效兩項民事訴訟均敗訴確定；他另對12名選務人員提出偽造文書告訴，檢察官不起訴、再議被駁回，屏東地院也駁回自訴聲請。法院認為證據僅顯示選務程序部分疏失，屬行政而非刑事偽造。', ['pt-ltn-2025-court']]], impact: [
        ['周春米', 'DPP', 'unclear', 'self', '周春米', '12月2日受訪', '她說整個選舉結果沒有任何疑義，蘇清泉不服氣，「我們就尊重他」。', ['pt-pts-2022-suit']]] },
      { id: 'kmt-2026', date: '2025-12-24', type: 'party', title: '國民黨中常會徵召蘇清泉再戰', scene: { outline: true }, blocks: [
        ['fact', '2025年12月24日，國民黨中常會徵召不分區立委蘇清泉參選2026年屏東縣長，報導稱這是他與周春米的二度對決。蘇清泉說，在民進黨長期執政下屏東人口減少、人均所得由倒數第三名滑到倒數第二名，是改變的時候。同日，周春米就任滿三週年。', ['pt-udn-2025-kmt']]], impact: [
        ['蘇清泉', 'KMT', 'unclear', 'self', '蘇清泉', '接受提名時說', '他主張民進黨長期執政下屏東人口減少、人均所得下滑，應該換人做。這是候選人自述，來源沒有查核這些數字。', ['pt-udn-2025-kmt']]] },
      { id: 'scholars-2026', date: '2026-01-08', type: 'event', title: '學者評論：屏東縣長選戰「五五波」', scene: { outline: true }, blocks: [
        ['fact', '聚傳媒報導兩位學者（中國文化大學莊伯仲、臺灣藝術大學賴祥蔚）在節目中把這場選戰形容為「五五波」，舉出三個變數：藍白合、中央施政表現、選民求變的心態；也提到明揚與安泰醫院兩起火警是縣府危機處理的考驗，安泰醫院由蘇清泉創辦。', ['pt-udn-2026-scholar']]], impact: [
        ['周春米', 'DPP', 'mixed', 'view', '莊伯仲、賴祥蔚', '1月節目評論', '兩位學者認為周春米面臨藍白整合、中央執政拖累與求變心態三重壓力；他們也指出安泰醫院火警同時為蘇清泉增添變數。', ['pt-udn-2026-scholar']]] },
      { id: 'dpp-2026', date: '2026-02-04', type: 'party', title: '民進黨正式提名周春米', scene: { outline: true }, blocks: [
        ['fact', '2026年2月4日，民進黨正式提名周春米爭取連任；報導沒有提到初選。', ['pt-udn-2026-dpp']]], impact: [] },
      { id: 'registration-2026', date: '2026-09-04', type: 'event', title: '候選人登記截止：兩人角逐', scene: { outline: true }, blocks: [
        ['fact', '縣長登記於9月4日截止，只有民進黨周春米與國民黨蘇清泉兩人登記；屏東市長同樣是民進黨的梁育慈對國民黨現任周佳琪。', ['pt-udn-2026-reg', 'pt-ltn-2026-reg']],
        ['fact', '11月18日首場縣長政見會中，周春米提出「全齡照顧、均衡屏東、產業升級」，蘇清泉批評縣府並承諾擴大敬老卡、生育與假牙補助。', ['pt-ltn-2026-forum']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '周春米連任', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨的周春米連任，擊敗國民黨的蘇清泉；公視報導說這是蘇清泉第三次參選縣長。', ['@vote', 'pt-pts-2026']]], nums: [
        ['calc', '與2022年相比，國民黨少36,507票，民進黨多53,482票；投票率由67.18%升至67.44%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'pingtung-mayor/election-1997': { facts: [
      ['維基百科條目把屏東列為此屆由國民黨轉到民進黨的縣市；這是對結果的描述，不是原因。', ['pt-wiki-1997']]], why: [] },
    'pingtung-mayor/election-2001': { facts: [
      ['今周刊後來指出，蘇嘉全連任使他創下屏東縣長二十年來唯一連任紀錄；這是背景描述，不是勝選原因。', ['pt-bt-2004']]], why: [] },
    'pingtung-mayor/election-2005': { facts: [
      ['選前公視報導說，蘇嘉全任內八年推動觀光，但報導稱基礎建設未同步跟上；曹啟鴻以延續既有計畫作為主張。', ['pt-pts-2005']]], why: [] },
    'pingtung-mayor/election-2009': { facts: [
      ['大紀元報導，各界把2009年的全國結果解讀為馬英九施政一年的警訊，蔡英文稱之為對馬政府的不信任投票；這是對全國選情的評論，沒有專門解釋屏東。', ['pt-epoch-2009']]], why: [] },
    'pingtung-mayor/election-2014': { facts: [
      ['維基百科條目指出，太陽花學運是國民黨2014年敗選的重要原因之一，並提到國際媒體形容結果為對馬政府的不信任；該條目有中立性等維護標籤，且是全國性評述，不是屏東專門分析。', ['pt-wiki-2014']]], why: [] },
    'pingtung-mayor/election-2018': { why: [
      ['W', 'view', '中央社記者郭芷瑄', '選後報導分析', '潘孟安深耕基層20多年、藍綠通吃的人脈經營；任內推動長照；支持國民黨籍人士代理屏東市長，並替國民黨議長周典論輔選；在中央執政逆風中仍獲得支持。', ['pt-cna-2018-11']],
      ['L', 'view', '中央社記者郭芷瑄', '選後報導分析', '蘇清泉的從政資歷與人脈不及潘孟安，國民黨黨產被凍結、中央資源有限；潘孟安是在中央執政包袱與高雄韓流外溢效應下勝選。', ['pt-cna-2018-11']]] },
    'pingtung-mayor/election-2022': { facts: [
      ['民進黨在屏東縣已執政25年（公視），潘孟安因任滿不能再選（維基百科條目）；這是背景，不是勝負原因。', ['pt-pts-2022-11a', 'pt-wiki-2022']]], why: [] },
    'pingtung-mayor/election-2026': { facts: [
      ['選前學者評論認為周春米面臨藍白整合、中央執政拖累與選民求變三項壓力，這是賽前預測，不是對結果的解釋。', ['pt-udn-2026-scholar']]], why: [] }
  });
  // ---------- 宜蘭縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'yi-wiki-list': ['維基百科「宜蘭縣縣長」條目', 'https://zh.wikipedia.org/wiki/宜蘭縣縣長'],
    'yi-wiki-1997': ['維基百科「1997年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'yi-wiki-2001': ['維基百科「2001年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'yi-wiki-2005': ['維基百科「2005年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'yi-wiki-2009': ['維基百科「2009年中華民國縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2009年中華民國縣市長選舉'],
    'yi-wiki-2018': ['維基百科「2018年中華民國直轄市長及縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2018年中華民國直轄市長及縣市長選舉'],
    'yi-wiki-2022': ['維基百科「2022年中華民國直轄市長及縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2022年中華民國直轄市長及縣市長選舉'],
    'yi-wiki-2026': ['維基百科「2026年中華民國直轄市長及縣市長選舉」條目', 'https://zh.wikipedia.org/wiki/2026年中華民國直轄市長及縣市長選舉'],
    'yi-wiki-liu': ['維基百科「劉守成（臺灣）」條目', 'https://zh.wikipedia.org/wiki/劉守成_(臺灣)'],
    'yi-wiki-lu': ['維基百科「呂國華」條目', 'https://zh.wikipedia.org/wiki/呂國華'],
    'yi-wiki-lints': ['維基百科「林聰賢」條目', 'https://zh.wikipedia.org/wiki/林聰賢'],
    'yi-wiki-lintm': ['維基百科「林姿妙」條目', 'https://zh.wikipedia.org/wiki/林姿妙'],
    'yi-yam-2014': ['yam蕃薯藤新聞（蕃新聞）專訪，2014年10月20日', 'https://n.yam.com/Article/20141020629922'],
    'yi-cna-2017': ['中央社，2017年11月3日', 'https://www.cna.com.tw/news/firstnews/201711030231.aspx'],
    'yi-tvbs-2017': ['TVBS民調中心，2017年7月21日', 'https://news.tvbs.com.tw/politics/748574'],
    'yi-storm-2018': ['風傳媒，2018年11月24日', 'https://www.storm.mg/article/650106'],
    'yi-tvbs-2022': ['TVBS新聞網，2022年11月4日', 'https://news.tvbs.com.tw/politics/1952721'],
    'yi-ltn-1123': ['自由時報，2022年11月23日', 'https://news.ltn.com.tw/news/politics/breakingnews/4133362'],
    'yi-ltn-verdict': ['自由時報，2024年12月31日', 'https://news.ltn.com.tw/news/politics/breakingnews/4909815'],
    'yi-pts-0101': ['公視新聞網，2025年1月1日', 'https://news.pts.org.tw/article/731567'],
    'yi-cna-1007': ['中央社，2026年10月7日', 'https://cna.com.tw/news/asoc/202610070168.aspx'],
    'yi-udn-mld': ['聯合報，2026年3月19日', 'https://udn.com/news/story/124652/9390853'],
    'yi-tvbs-2026': ['TVBS民調中心，2026年3月23日', 'https://news.tvbs.com.tw/politics/3158893'],
    'yi-pts-joint': ['公視新聞網，2026年5月4日', 'https://news.pts.org.tw/article/806586'],
    'yi-udn-0528': ['聯合報（台灣醒報），2026年5月28日', 'https://udn.com/news/story/124652/9530631']
  });
  window.TS_STORIES['head/yilan-county'] = {
    seat: 'yilan-mayor',
    county: '宜蘭縣',
    title: '宜蘭縣長',
    dek: '宜蘭縣長自1981年起由黨外與民進黨連續出任24年，2005年後國民黨、民進黨、國民黨輪替；2022年當選連任的林姿妙因貪污案停職，2026年民進黨林國漳當選。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '劉守成當選', scene: { vote: '1997' }, blocks: [
        ['fact', '民進黨的劉守成與國民黨的廖風德競選，劉守成當選。劉守成於1997年12月20日就任，前任為游錫堃。', ['@vote', 'yi-wiki-1997', 'yi-wiki-liu']],
        ['note', '維基百科條目指出，這是李登輝就任後第一次全國性縣市長選舉，被視為對李登輝政府的信任投票；民進黨在23個縣市中贏得12個。', ['yi-wiki-1997']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '劉守成連任', scene: { vote: '2001' }, blocks: [
        ['fact', '劉守成（民進黨）連任，對手包括國民黨的呂國華及兩名無黨籍候選人。', ['@vote', 'yi-wiki-2001']]], impact: [], nums: [
        ['calc', '與1997年相比，國民黨少6,170票，民進黨少15,801票；投票率由72.18%降至63.84%。', ['@1997', '@vote']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '呂國華終結民進黨長期執政', scene: { vote: '2005' }, blocks: [
        ['fact', '民進黨提名時任法務部長、曾任縣長的陳定南；國民黨提名宜蘭市長呂國華，另有無黨籍謝李靜宜。呂國華當選，維基百科條目稱此結束泛綠在宜蘭24年的執政。呂國華於2005年12月20日就任。', ['@vote', 'yi-wiki-2005', 'yi-wiki-lu']]], impact: [], nums: [
        ['calc', '與2001年相比，國民黨多22,889票，民進黨多6,540票；投票率由63.84%升至70.25%。', ['@2001', '@vote']]] },
      { id: 'lu-term-2006', date: '2006-02', type: 'event', title: '呂國華任內財務與活動爭議', scene: { outline: true }, blocks: [
        ['fact', '維基百科「呂國華」條目記載：2006年2月，財政部因宜蘭縣短期借款逾限23億餘元，通知縣府須償還，否則扣減中央補助款，宜蘭成為首個因財政問題遭中央警告的地方政府；縣府自2006年起停辦宜蘭盃國際划船邀請賽，理由是觀賽民眾不多、中央大幅縮減補助；2007年決定停辦宜蘭國際童玩節，2008年改辦蘭雨節。該條目並提到綠博基金會與承包商疑以假發票核銷、數千萬元下落不明的報導，呂國華否認。', ['yi-wiki-lu']]], impact: [
        ['呂國華', 'KMT', 'down', 'view', '維基百科條目', '條目引述的媒體報導', '條目稱停辦童玩節「成為2009年宜蘭縣長選舉連任失敗的主因」，未把綠博爭議列為落選原因；該條目另有「宣傳性語調」的維護標籤，敘述可能偏頗。', ['yi-wiki-lu']]] },
      { id: 'parma-2009', date: '2009-10-05', type: 'event', title: '芭瑪颱風與登記期間爭議', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目記載：候選人登記期間芭瑪颱風來襲，條目稱候選人互相指責「只顧登記、不顧救災」，呂國華是否達停班停課標準受到部分居民批評；媒體並報導針對呂國華的貪污指控，他予以否認。民進黨林聰賢則批評綠博與世界馬戲團童玩博覽會弊案，並批評停辦童玩節；呂國華則說童玩節一直虧損。', ['yi-wiki-2009']]], impact: [
        ['呂國華', 'KMT', 'down', 'view', '維基百科條目', '條目的選舉敘述', '條目稱中央政府不受歡迎對呂國華不利。', ['yi-wiki-2009']]] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '林聰賢擊敗現任呂國華', scene: { vote: '2009' }, blocks: [
        ['fact', '民進黨的林聰賢（時任羅東鎮長）擊敗尋求連任的國民黨呂國華，2009年12月20日就任。', ['@vote', 'yi-wiki-2009', 'yi-wiki-lints']]], impact: [], nums: [
        ['calc', '與2005年相比，國民黨少8,994票，民進黨多20,541票；投票率由70.25%升至70.68%。', ['@2005', '@vote']]] },
      { id: 'childrens-fest-2010', date: '2010', type: 'policy', title: '林聰賢恢復童玩節', scene: { outline: true }, blocks: [
        ['fact', '維基百科「林聰賢」條目記載，他任內於2010年恢復童玩節。2014年的一則報導也把恢復童玩節和在礁溪、三星鄉鎮市長補選中獲勝列為他的政績。', ['yi-wiki-lints', 'yi-yam-2014']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '林聰賢高票連任', scene: { vote: '2014' }, blocks: [
        ['fact', '林聰賢（民進黨，現任）與國民黨的邱淑媞（曾任國民健康署署長）競選，林聰賢連任；維基百科條目稱其得票為宜蘭縣長選舉歷來最高。', ['@vote', 'yi-yam-2014', 'yi-wiki-lints']]], impact: [], nums: [
        ['calc', '與2009年相比，國民黨少22,149票，民進黨多26,859票；投票率由70.68%降至70.46%。', ['@2009', '@vote']]] },
      { id: 'chan-hom-2015', date: '2015-07-10', type: 'event', title: '昌鴻颱風不停班停課爭議', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目記載，2015年林聰賢因決定不停班停課，受到部分居民批評。', ['yi-wiki-lints']]], impact: [] },
      { id: 'acting-2017', date: '2017-02-08', type: 'office', title: '林聰賢轉任農委會，吳澤成代理', scene: { outline: true }, blocks: [
        ['fact', '2017年2月，林聰賢獲時任行政院長林全邀請出任農委會主委，其縣長任期於2月7日結束。行政院指派副縣長吳澤成代理縣長，理由是2017年全國運動會在宜蘭舉辦，籌備工作需要延續。', ['yi-cna-2017', 'yi-wiki-lints']]], impact: [] },
      { id: 'poll-2017', date: '2017-07-19', type: 'poll', title: 'TVBS民調：林姿妙領先', scene: { outline: true }, blocks: [
        ['fact', 'TVBS民調中心於7月14日至19日訪問811位宜蘭縣20歲以上居民（誤差±3.4個百分點）。林姿妙對民進黨江聰淵為56%比24%，對陳歐珀為57%比23%；呂國華對江聰淵為34%比40%，對陳歐珀為34%比38%。國民黨內意向，林姿妙59%、呂國華22%。民進黨內，江聰淵31%、陳歐珀29%。', ['yi-tvbs-2017']]], impact: [
        ['林姿妙', 'KMT', 'up', 'data', 'TVBS民調中心', '2017年7月14至19日電話調查811人', '林姿妙在三組對民進黨人選的假設對決中均領先；呂國華僅在對謝燦輝時領先。', ['yi-tvbs-2017']]] },
      { id: 'chen-chin-te-2017', date: '2017-11-06', type: 'office', title: '陳金德接任代理縣長', scene: { outline: true }, blocks: [
        ['fact', '全運會於10月26日閉幕後，行政院宣布吳澤成轉任政務委員兼臺灣省政府主席，由曾任中油董事長的陳金德於11月6日接任代理縣長。陳金德因8月15日大停電辭去中油董事長職務。行政院說明他熟悉宜蘭人事、可立即接手。', ['yi-cna-2017']]], impact: [] },
      { id: 'nominations-2018', date: '2018-03-14', type: 'party', title: '林姿妙與陳歐珀獲提名', scene: { outline: true }, blocks: [
        ['fact', '國民黨於2018年1月31日提名林姿妙，民進黨於3月14日提名立委陳歐珀。', ['yi-wiki-2018']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '林姿妙當選首位女縣長', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨林姿妙擊敗民進黨陳歐珀，成為宜蘭首位女縣長，2018年12月25日就任。同年國民黨在22個縣市長中贏得15席。', ['@vote', 'yi-storm-2018', 'yi-wiki-list', 'yi-wiki-2018']]], impact: [], nums: [
        ['calc', '與2014年相比，國民黨多33,447票，民進黨少64,644票；投票率由70.46%降至69.09%。', ['@2014', '@vote']]] },
      { id: 'raid-2022', date: '2022-01-13', type: 'court', title: '廉政署與檢方搜索縣府', scene: { outline: true }, blocks: [
        ['fact', '2022年1月13日，廉政署與宜蘭地檢署搜索宜蘭縣政府、縣長公館與林姿妙住家，訊問林姿妙等20多人。2月23日檢方聲請羈押林姿妙，法院裁定她以80萬元交保。', ['yi-wiki-lintm']]], impact: [] },
      { id: 'nominations-2022', date: '2022-06-22', type: 'party', title: '2022年各黨提名', scene: { outline: true }, blocks: [
        ['fact', '民進黨3月30日提名江聰淵，國民黨4月27日提名現任林姿妙，民眾黨6月22日提名陳琬惠，天一黨8月31日提名朱振東。', ['yi-wiki-2022']]], impact: [] },
      { id: 'indictment-2022', date: '2022-08-23', type: 'court', title: '林姿妙被起訴', scene: { outline: true }, blocks: [
        ['fact', '檢方偵結起訴林姿妙及其他人，罪名包括洗錢（涉及借用帳戶約7,844萬元資金流動）與貪污。林姿妙稱此案為政治迫害，並表示仍將登記參選。', ['yi-wiki-lintm']]], impact: [] },
      { id: 'poll-2022', date: '2022-11-02', type: 'poll', title: '選前民調與適任度', scene: { outline: true }, blocks: [
        ['fact', '中華亞太菁英交流協會於11月1至2日訪問1,009位宜蘭居民（誤差±3.09個百分點）：江聰淵34.9%、林姿妙30.7%、陳琬惠7.7%；在確定投票者中，林姿妙39.6%、江聰淵38.4%。38.3%的受訪者認為林姿妙因被起訴而不適任，28.8%認為適任。', ['yi-tvbs-2022']]], impact: [
        ['林姿妙', 'KMT', 'down', 'view', '協會秘書長王智盛', '調查結果解讀', '他說，宜蘭自陳定南以來以「廉能」聞名，林姿妙母女涉貪被起訴，恐有家人干政之嫌；她在確定投票者中雖略領先，整體支持度與適任度已有變動，選情仍可能變化。', ['yi-tvbs-2022']]] },
      { id: 'debate-2022', date: '2022-11-23', type: 'debate', title: '縣長電視政見發表會', scene: { outline: true }, blocks: [
        ['fact', '江聰淵在政見會上質疑林姿妙的貪污案、女兒涉入縣政及七千多萬元帳戶資金流動；林姿妙稱案件為政治迫害，帳戶為合法的債權帳戶，並質疑江聰淵兄長的專利與在中國的收益。', ['yi-ltn-1123']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '林姿妙連任', scene: { vote: '2022' }, blocks: [
        ['fact', '在被起訴的情況下，林姿妙擊敗民進黨江聰淵等人連任。維基百科條目稱她是45年來首位連任的國民黨籍縣長。', ['@vote', 'yi-wiki-lintm']]], impact: [], nums: [
        ['calc', '與2018年相比，國民黨少4,346票，民進黨多1,170票；投票率由69.09%降至64.28%。', ['@2018', '@vote']]] },
      { id: 'verdict-2024', date: '2024-12-31', type: 'court', title: '一審判12年6月並停職', scene: { outline: true }, blocks: [
        ['fact', '宜蘭地方法院判決林姿妙合併執行有期徒刑12年6月、褫奪公權6年，其中圖利罪7年、財產來源不明罪2年6月、特殊洗錢罪3年6月。內政部依地方制度法停止其職務，由副縣長林茂盛代理。', ['yi-ltn-verdict', 'yi-wiki-lintm']],
        ['fact', '林姿妙在2025年1月1日升旗典禮稱「我沒做壞事」；國民黨立委洪孟楷表示支持她上訴，黨主席朱立倫表示全力支持；民進黨立委陳俊宇期待案件及早有結果、縣政回歸正常。', ['yi-pts-0101']],
        ['note', '公視一則報導的導言記為12月30日，但自由時報、維基百科與公視內文均為12月31日。', ['yi-ltn-verdict', 'yi-pts-0101']]], impact: [] },
      { id: 'nominations-2026', date: '2026-03-11', type: 'party', title: '2026年各黨提名', scene: { outline: true }, blocks: [
        ['fact', '民進黨提名會於2025年10月15日提議徵召律師林國漳，中執會10月22日通過；民眾黨12月3日提名陳琬惠；國民黨2月28日舉行黨內初選，3月11日提名吳宗憲。', ['yi-wiki-2026']]], impact: [] },
      { id: 'poll-2026-03', date: '2026-03-19', type: 'poll', title: '三月民調：林國漳領先', scene: { outline: true }, blocks: [
        ['fact', '美麗島電子報於3月16至18日訪問1,070位宜蘭居民（誤差±3.0個百分點）：三人競爭時林國漳33.0%、吳宗憲26.6%、陳琬惠7.9%；藍白合推吳宗憲時，林國漳35.8%、吳宗憲33.0%。TVBS於3月13至19日訪問1,042人（誤差±3.0個百分點）：林國漳38%、吳宗憲35%。', ['yi-udn-mld', 'yi-tvbs-2026']]], impact: [
        ['林國漳', 'DPP', 'up', 'data', '美麗島電子報', '3月16至18日電話調查', '回答「延續國民黨執政或換黨」，選擇延續國民黨者23.6%，換民進黨者30.4%，換民眾黨者6.5%，39.5%無明確意見。', ['yi-udn-mld']]] },
      { id: 'joint-poll-2026', date: '2026-05-04', type: 'poll', title: '藍白合民調選出吳宗憲', scene: { outline: true }, blocks: [
        ['fact', '國民黨與民眾黨公布共推民調：吳宗憲對林國漳為27.6%比28.9%，陳琬惠對林國漳為21.1%比27.5%，吳宗憲勝出取得藍白共同提名。', ['yi-pts-joint']]], impact: [
        ['吳宗憲', 'KMT', 'mixed', 'data', '國民黨與民眾黨共推民調', '5月初民調，未公布抽樣方式', '吳宗憲勝出提名，但在假設對決中落後林國漳（27.6%比28.9%）；陳琬惠落後更多（21.1%比27.5%）。', ['yi-pts-joint']]] },
      { id: 'analysts-2026', date: '2026-05-28', type: 'event', title: '學者評論選情', scene: { outline: true }, blocks: [
        ['fact', '台灣醒報報導：中正大學教授蔡榮祥說，林國漳有30年在地執業的人脈，也沒有政治包袱，吳宗憲則是空降、在地連結較弱，林姿妙陣營是否支持是關鍵；兼任教授曲兆祥說林國漳領先幅度不大。', ['yi-udn-0528']]], impact: [
        ['林國漳', 'DPP', 'up', 'view', '蔡榮祥（中正大學）', '5月選情評論', '林國漳有素人、法律專業與在地人脈優勢。', ['yi-udn-0528']],
        ['吳宗憲', 'KMT', 'mixed', 'view', '曲兆祥', '5月選情評論', '若能整合國民黨並爭取民眾黨年輕選民，吳宗憲仍可競爭。', ['yi-udn-0528']]] },
      { id: 'appeal-2026', date: '2026-10-07', type: 'court', title: '高院二審辯論庭', scene: { outline: true }, blocks: [
        ['fact', '台灣高等法院於10月7日開辯論庭，停職中的林姿妙與女兒林羿伶均請求改判無罪；檢方認為資金來源無法說明。審判長說預計再開兩次庭，下次為10月21日，報導未提宣判日期。', ['yi-cna-1007']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '林國漳當選，民進黨重奪宜蘭', scene: { vote: '2026' }, blocks: [
        ['fact', '民進黨的林國漳擊敗國民黨與民眾黨共推的吳宗憲及三名無黨籍候選人，自國民黨手中奪回縣長；他預定2026年12月25日就任。', ['@vote', 'yi-wiki-2026', 'yi-wiki-list']]], impact: [], nums: [
        ['calc', '與2022年相比，國民黨少10,686票，民進黨多35,049票；投票率由64.28%升至65.67%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'yilan-mayor/election-1997': { facts: [
      ['維基百科條目稱這次選舉被視為對李登輝政府的信任投票。這是對選舉意義的描述，不是對勝負的解釋。', ['yi-wiki-1997']]], why: [] },
    'yilan-mayor/election-2001': { facts: [
      ['維基百科條目稱這是陳水扁政府上任後第一次全國性縣市長選舉。這是選舉意義的描述，不是勝負解釋。', ['yi-wiki-2001']]], why: [] },
    'yilan-mayor/election-2005': { facts: [
      ['維基百科條目稱，民進黨在陳定南出線前的民調落後呂國華，且呂國華擔任四年宜蘭市長、經營基層。', ['yi-wiki-2005']]], why: [
      ['W', 'view', '維基百科條目', '條目的選舉敘述', '條目把民進黨的失利歸因於高捷案削弱支持，以及選民在24年後想換黨執政。', ['yi-wiki-2005']]] },
    'yilan-mayor/election-2009': { why: [
      ['W', 'view', '維基百科「呂國華」條目', '條目整理的當時評論', '條目稱停辦童玩節「成為2009年連任失敗的主因」；另記載八八水災重創南台灣、馬英九聲望跌到谷底，影響呂國華的競選。', ['yi-wiki-lu']],
      ['W', 'view', '維基百科「2009年縣市長選舉」條目', '條目的選舉敘述', '條目稱中央政府不受歡迎對呂國華不利；林聰賢攻擊綠博與馬戲博覽會弊案。', ['yi-wiki-2009']]] },
    'yilan-mayor/election-2014': { why: [] },
    'yilan-mayor/election-2018': { facts: [
      ['風傳媒報導，民進黨把宜蘭視為不能輸的選區，蔡英文與陳菊等人都曾為陳歐珀助選。', ['yi-storm-2018']]], why: [
      ['W', 'view', '風傳媒', '選舉當晚報導', '林姿妙以「拚經濟、顧民生」與全縣學童營養午餐免費吸引中間與弱勢選民，第二場政見會質疑陳歐珀的政商關係，並以陳定南公事包的比喻反擊；報導同時指出民調始終領先，且全國對民進黨的反彈波及宜蘭。', ['yi-storm-2018']]] },
    'yilan-mayor/election-2022': { facts: [
      ['林姿妙在選前被起訴，選前民調顯示38.3%受訪者認為她因此不適任，但在確定投票者中她與江聰淵仍接近。這些是選前資料，不是對結果的解釋。', ['yi-tvbs-2022']]], why: [] },
    'yilan-mayor/election-2026': { facts: [
      ['選前林姿妙因貪污案停職，宜蘭被媒體稱為搖擺縣份；3月兩項民調均顯示林國漳領先。我們沒有讀到說明選舉結果原因的選後分析。', ['yi-udn-0528', 'yi-udn-mld', 'yi-tvbs-2026']]], why: [] }
  });
  // ---------- 花蓮縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'hl-wiki-list': ['維基百科（英文）「花蓮縣縣長列表」', 'https://en.wikipedia.org/wiki/List_of_county_magistrates_of_Hualien'],
    'hl-wiki-zhlist': ['維基百科「花蓮縣縣長」條目', 'https://zh.wikipedia.org/wiki/花蓮縣縣長'],
    'hl-wiki-wang': ['維基百科「王慶豐」條目', 'https://zh.wikipedia.org/wiki/王慶豐'],
    'hl-wiki-chang': ['維基百科「張福興（政治家）」條目', 'https://zh.wikipedia.org/wiki/張福興_(政治家)'],
    'hl-wiki-by03': ['維基百科「2003年花蓮縣縣長補選」條目', 'https://zh.wikipedia.org/zh-tw/2003年花蓮縣縣長補選'],
    'hl-wiki-hsieh': ['維基百科「謝深山」條目', 'https://zh.wikipedia.org/wiki/謝深山'],
    'hl-wiki-zcm': ['維基百科「張志明（臺灣）」條目', 'https://zh.wikipedia.org/zh-tw/張志明_(臺灣)'],
    'hl-wiki-0506': ['維基百科（英文）「2005–06年臺灣地方選舉」', 'https://en.wikipedia.org/wiki/2005%E2%80%9306_Taiwanese_local_elections'],
    'hl-bt-2003': ['今周刊，2003年5月29日', 'https://www.businesstoday.com.tw/article/category/183027/post/200305290029/'],
    'hl-tp-0707': ['Taipei Times，2003年7月7日', 'https://taipeitimes.com/News/taiwan/archives/2003/07/07/2003058378'],
    'hl-tp-0727': ['Taipei Times，2003年7月27日', 'https://www.taipeitimes.com/News/taiwan/archives/2003/07/27/2003061110'],
    'hl-tp-0811': ['Taipei Times，2003年8月11日（陳儀深評論）', 'https://www.taipeitimes.com/News/editorials/archives/2003/08/11/2003063207'],
    'hl-setn-2014': ['三立新聞網，2014年10月30日', 'https://www.setn.com/news/48961'],
    'hl-tvbs-2014': ['TVBS，2014年11月10日', 'https://news.tvbs.com.tw/local/553835'],
    'hl-tr-family': ['報導者，2016年11月20日（2018年9月13日更新）', 'https://www.twreporter.org/a/hualien-fu-kun-chi-family'],
    'hl-pts-0913a': ['公視，2018年9月13日（判刑定讞）', 'https://news.pts.org.tw/article/406264'],
    'hl-pts-0913b': ['公視，2018年9月13日（解職令）', 'https://news.pts.org.tw/article/406368'],
    'hl-pts-2018': ['公視，2018年11月15日', 'https://news.pts.org.tw/article/413170'],
    'hl-ltn-2018': ['自由時報，2018年11月24日', 'https://news.ltn.com.tw/news/politics/breakingnews/2622833'],
    'hl-pts-2019': ['公視，2019年11月29日', 'https://news.pts.org.tw/article/456707'],
    'hl-cna-2022spk': ['中央社，2022年11月28日', 'https://www.cna.com.tw/news/aloc/202211280040.aspx'],
    'hl-pts-quake': ['公視，2024年4月10日', 'https://news.pts.org.tw/article/689753'],
    'hl-ltn-recall': ['自由時報，2025年7月26日', 'https://news.ltn.com.tw/news/politics/breakingnews/5122082'],
    'hl-pts-lake': ['公視「馬太鞍溪堰塞湖」專題', 'https://news.pts.org.tw/hotTopic/562'],
    'hl-ltn-lake': ['自由時報，2025年9月25日', 'https://news.ltn.com.tw/amp/news/politics/breakingnews/5190833'],
    'hl-udn-indict': ['聯合報，2026年3月10日', 'https://udn.com/news/story/7321/9369447'],
    'hl-tr-2026': ['報導者，2026年6月2日', 'https://www.twreporter.org/a/2026-local-elections-hualien'],
    'hl-udn-chang': ['聯合新聞網，2026年3月11日', 'https://udn.com/news/story/124652/9373521'],
    'hl-tvbs-poll': ['TVBS，2026年4月21日（求真民調）', 'https://news.tvbs.com.tw/politics/3183481'],
    'hl-poll-storm': ['品觀點/風傳媒民調，2026年8月', 'https://life.tw/article/%E8%8A%B1%E8%93%AE%E7%B8%A3%E9%95%B7%E6%9C%80%E6%96%B0%E6%B0%91%E8%AA%BF%E5%87%BA%E7%88%90-%E6%B8%B8%E6%B7%91%E8%B2%9E291%E5%B1%85%E9%A6%96-%E5%BC%B5%E5%B3%BB%E8%B6%85%E8%BB%8A%E9%AD%8F%E5%98%89%E8%B3%A2-3132596'],
    'hl-poll-key': ['Yahoo奇摩新聞（Lai傳媒/關鍵調查），2026年11月3日', 'https://tw.news.yahoo.com/%E8%8A%B1%E8%93%AE%E7%B8%A3%E9%95%B7%E6%9C%80%E6%96%B0%E6%94%AF%E6%8C%81%E5%BA%A6%E6%B0%91%E8%AA%BF-%E6%B8%B8%E6%B7%91%E8%B2%9E28-5-%E5%BE%AE%E9%A0%98%E5%85%88%E5%BC%B5%E5%B3%BB25-7-042934307.html'],
    'hl-poll-wowo': ['Newtalk新頭殼，2026年11月13日（窩窩科技民調）', 'https://newtalk.tw/news/view/2026-11-13/1070985'],
    'hl-cna-1118': ['中央社，2026年11月18日', 'https://cna.com.tw/news/aipl/202611180281.aspx'],
    'hl-pts-night': ['公視，2026年11月29日', 'https://news.pts.org.tw/article/837813'],
    'hl-cna-1129': ['中央社，2026年11月29日', 'https://cna.com.tw/news/aipl/202611290034.aspx'],
    'hl-ltn-1130': ['自由時報，2026年11月30日', 'https://news.ltn.com.tw/news/politics/breakingnews/5657880'],
    'hl-ltn-1201': ['自由時報，2026年12月1日', 'https://news.ltn.com.tw/news/politics/breakingnews/5658930'],
    'hl-ltn-1211': ['自由時報，2026年12月11日', 'https://news.ltn.com.tw/news/politics/breakingnews/5670339'],
    'hl-udn-1211': ['聯合新聞網，2026年12月11日', 'https://udn.com/news/story/125082/9935024'],
    'hl-cna-1211': ['中央社，2026年12月11日', 'https://www.cna.com.tw/news/aipl/202612110234.aspx'],
    'hl-pts-1211': ['公視新聞網，2026年12月11日', 'https://news.pts.org.tw/article/839718'],
    'hl-ltn-1212': ['自由時報，2026年12月12日', 'https://news.ltn.com.tw/news/Hualien/breakingnews/5670586'],
    'hl-now-1212': ['NOWnews（Yahoo新聞轉載），2026年12月12日', 'https://tw.news.yahoo.com/%E8%8A%B1%E8%93%AE%E9%A9%97%E7%A5%A8%E8%BF%BD%E8%BF%91120%E7%A5%A8-%E5%BC%B5%E5%B3%BB%E6%8F%90%E9%81%B8%E8%88%89%E7%84%A1%E6%95%88%E4%B9%8B%E8%A8%B4-053800713.html']
  });
  window.TS_STORIES['head/hualien-county'] = {
    seat: 'hualien-mayor',
    county: '花蓮縣',
    title: '花蓮縣長',
    dek: '花蓮縣自1997年起歷經國民黨提名、縣長病逝補選與無黨籍的傅崐萁、徐榛蔚夫婦接棒，2026年縣長選舉進入法院重新計票。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '王慶豐連任', scene: { vote: '1997' }, blocks: [
        ['fact', '國民黨的王慶豐於1997年連任花蓮縣長，任期至2001年12月20日。', ['@vote', 'hl-wiki-wang', 'hl-wiki-list']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '張福興當選', scene: { vote: '2001' }, blocks: [
        ['fact', '國民黨的張福興當選第14屆花蓮縣長，2001年12月20日就任；他先前為國民黨籍立法委員，因就任縣長而離開立法院。', ['@vote', 'hl-wiki-chang', 'hl-wiki-list']]], nums: [
        ['calc', '與1997年相比，國民黨少12,865票，民進黨少7,598票；投票率由52.56%升至60.7%。', ['@1997', '@vote']]] },
      { id: 'death-2003', date: '2003-05-18', type: 'event', title: '張福興病逝，范光群代理', scene: { outline: true }, blocks: [
        ['fact', '張福興於2003年5月18日因肺癌在臺北病逝。內政部指派時任臺灣省政府主席范光群代理花蓮縣長；依今周刊報導，補選候選人須設籍滿四個月，立法院不會為單一補選修法。', ['hl-wiki-chang', 'hl-bt-2003']],
        ['note', '今周刊當時列出的藍營可能人選包括傅崐萁，並稱宋楚瑜曾傳話請他因司法案件退出；這是報導內容，未見後續證實。', ['hl-bt-2003']]], impact: [] },
      { id: 'by-election-2003', date: '2003-08-02', type: 'by', title: '謝深山補選當選', scene: { outline: true }, blocks: [
        ['fact', '國民黨與親民黨共推的謝深山，擊敗民進黨的游盈隆與自國民黨脫黨參選的吳國棟，當選花蓮縣長補選，2003年8月19日就任。', ['hl-wiki-by03', 'hl-tp-0727', 'hl-wiki-hsieh']],
        ['fact', '謝深山曾任行政院秘書長，已退休三年；Taipei Times稱泛綠陣營曾希望他參選，他表示不會代表其他政黨出馬。國民黨連戰、親民黨宋楚瑜都到花蓮為他助選。', ['hl-tp-0707', 'hl-tp-0727']],
        ['note', '今周刊稱這場補選是隔年總統大選的前哨戰；陳儀深在Taipei Times評論中也把結果連結到2004年總統大選。', ['hl-bt-2003', 'hl-tp-0811']]], impact: [
        ['游盈隆', 'DPP', 'down', 'view', '陳儀深（Taipei Times評論）', '2003年8月11日選後評論', '花蓮、臺東向來是民進黨的弱區，候選人決定得晚；除非藍營分裂否則難勝，藍營則為展現結盟誠意而團結。他也指出游盈隆的常設辦公室遲至選舉才設立，被對手形容為平時缺席。', ['hl-tp-0811']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '謝深山連任', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨的謝深山當選第15屆花蓮縣長，2005年12月20日起任期。', ['@vote', 'hl-wiki-0506', 'hl-wiki-list']],
        ['note', '維基百科英文條目把2005年縣市長選舉的整體結果歸因於失業率上升、高雄捷運弊案與總統府副秘書長炒股等，這是全國層級的說明，並非針對花蓮。', ['hl-wiki-0506']]], impact: [], nums: [
        ['calc', '與2001年相比，國民黨多6,984票，民進黨少16,608票；投票率由60.7%升至61.6%。', ['@2001', '@vote']]] },
      { id: 'divorce-2009', date: '2009-12-20', type: 'event', title: '傅崐萁就任宣布離婚', scene: { outline: true }, blocks: [
        ['fact', '傅崐萁於2009年12月就任縣長，當場宣布已與徐榛蔚離婚並任命她為副縣長，兩人仍同住。內政部認定離婚無效，傅崐萁遭罰款新臺幣100萬元，檢方以偽造文書起訴二人，一審判處6個月與4個月，可易科罰金（報導未說明各自刑期）。', ['hl-tr-family']],
        ['note', '報導者轉述一位支持者的說法，認為離婚是為了「買保險」，防範官司；這是受訪者意見。', ['hl-tr-family']]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '傅崐萁以無黨籍當選', scene: { vote: '2009' }, blocks: [
        ['fact', '無黨籍的傅崐萁當選花蓮縣長，擊敗國民黨提名的杜麗華與無黨籍的張志明；民進黨未提名。傅崐萁原為國民黨籍立委，三立報導他離開立委職位參選縣長後被國民黨開除。', ['@vote', 'hl-pts-2018', 'hl-setn-2014', 'hl-wiki-zcm']],
        ['fact', '現任縣長謝深山未支持國民黨的杜麗華，轉而支持脫黨參選的張志明（維基百科條目）。', ['hl-wiki-hsieh']]], nums: [
        ['calc', '與2005年相比，國民黨少27,972票；投票率由61.6%降至59.47%。', ['@2005', '@vote']]] },
      { id: 'squat-2013', date: '2013-08', type: 'event', title: '豐年祭蹲跳風波', scene: { outline: true }, blocks: [
        ['fact', '2013年8月，徐榛蔚在豐年祭上要求阿美族青年做蹲跳；依傳統只有頭目與長老可下此類命令，青年起初未照做。報導者稱她事後在部落場合較為謹慎。', ['hl-tr-family']]], impact: [] },
      { id: 'both-2014', date: '2014-10-30', type: 'party', title: '傅崐萁、徐榛蔚夫妻同時登記', scene: { outline: true }, blocks: [
        ['fact', '傅崐萁以無黨籍尋求連任，其妻徐榛蔚也登記為縣長候選人，兩人設聯合競選總部；傅崐萁曾表示願意恢復國民黨籍，但未獲接受。國民黨提名前花蓮市長蔡啟塔。', ['hl-tvbs-2014', 'hl-setn-2014']],
        ['note', '三立與TVBS報導，地方揣測因傅崐萁炒股案尚在二審，若在選前定讞可能失去資格，徐榛蔚的登記是備案；傅崐萁一方稱這是不得已的作法。蔡啟塔批評此舉是「對民主政治一大恥辱」。', ['hl-tvbs-2014', 'hl-setn-2014']]], impact: [
        ['傅崐萁', 'IND', 'unclear', 'view', '三立新聞網', '2014年10月底報導', '報導引述民調，傅崐萁支持度近六成，領先蔡啟塔約42個百分點。', ['hl-setn-2014']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '傅崐萁連任', scene: { vote: '2014' }, blocks: [
        ['fact', '無黨籍的傅崐萁連任花蓮縣長，國民黨蔡啟塔落選，民進黨未提名。', ['@vote', 'hl-pts-2018']]], nums: [
        ['calc', '與2009年相比，國民黨多4,901票；投票率由59.47%升至61.77%。', ['@2009', '@vote']]] },
      { id: 'hsu-lawmaker-2016', date: '2016-02', type: 'office', title: '徐榛蔚轉任不分區立委', scene: { outline: true }, blocks: [
        ['fact', '報導者指出，徐榛蔚2016年取得國民黨不分區立委席次，提出台九線道路改善建設特別條例與花東快速道路特別條例草案，批評者稱為「錢坑」法案；報導者並提到曾有傳聞傅崐萁因心臟手術辭職、由徐榛蔚參選補選。', ['hl-tr-family']]], impact: [] },
      { id: 'court-2018', date: '2018-09-13', type: 'court', title: '炒股案定讞，傅崐萁遭解職', scene: { outline: true }, blocks: [
        ['fact', '傅崐萁涉2003年任立委期間內線炒作合機電線電纜股票，最高法院2018年9月12日駁回上訴，更審判處有期徒刑8個月確定；內政部13日送達解職令，縣府包括副縣長在內12人一同去職，並於9月25日入監。', ['hl-pts-0913a', 'hl-pts-0913b']],
        ['fact', '傅崐萁稱這是民進黨政府的政治迫害，並請支持者支持其妻、國民黨縣長候選人徐榛蔚。', ['hl-pts-0913a', 'hl-pts-0913b']],
        ['note', '這次解職發生在任期將屆（同年12月25日）前，花蓮沒有舉行縣長補選，也沒有2019年補選；縣長由代理人至任期屆滿。', ['hl-wiki-list', 'hl-pts-2018']]], impact: [] },
      { id: 'acting-2018', date: '2018-09-17', type: 'office', title: '代理縣長蔡碧仲', scene: { outline: true }, blocks: [
        ['fact', '縣府秘書長顏新章於9月13日至16日暫代；行政院指派法務部政務次長蔡碧仲自9月17日起代理縣長，至12月25日。他檢討傅崐萁時期政策，包括取消冠有傅崐萁名字的項目、停辦香榭大道標案、暫停青年安居後期工程。', ['hl-wiki-zhlist', 'hl-wiki-list', 'hl-pts-2018']]], impact: [
        ['徐榛蔚', 'KMT', 'up', 'view', '公視引述的地方民代（未具名）', '2018年11月15日報導', '認為蔡碧仲檢討傅崐萁政策，可能促使泛藍團結；公視另指花蓮歷來偏藍。', ['hl-pts-2018']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '徐榛蔚當選', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨的徐榛蔚當選花蓮縣長，對手為民進黨劉曉玫與無黨籍黃師鵬。中央社事後指出，她的得票率是花蓮地方自治史上最高。', ['@vote', 'hl-pts-2018', 'hl-cna-1129']],
        ['fact', '投票日自由時報記者詢問「第一次沒有傅崐萁一起來投票」，徐榛蔚僅回應「謝謝」；投票由黨工陪同。', ['hl-ltn-2018']]], nums: [
        ['calc', '與2014年相比，國民黨多77,793票；投票率由61.77%升至64.87%。', ['@2014', '@vote']]] },
      { id: 'fu-2019', date: '2019-11-27', type: 'party', title: '傅崐萁出獄後再戰立委', scene: { outline: true }, blocks: [
        ['fact', '報導者稱傅崐萁兩度入獄，2019年4月出獄。2019年11月27日他為立委選舉成立競選總部，國民黨花蓮縣黨部於29日建議對出席的徐榛蔚記申誡，並建議對鄉長何禮臺及議員吳東昇、張正治停權或開除黨籍。', ['hl-tr-2026', 'hl-pts-2019']]], impact: [] },
      { id: 'council-2022', date: '2022-07', type: 'party', title: '張峻被排除提名', scene: { outline: true }, blocks: [
        ['fact', '中央社報導，縣議長張峻2022年7月遭國民黨依排黑條款排除提名，後來中央黨部同意他以無黨籍名義登記；張峻當選議員，後續競選議長時需爭取中央黨部與議員支持。', ['hl-cna-2022spk']],
        ['note', '報導者稱張峻連任議長後退出國民黨，並被視為反傅勢力代表。', ['hl-tr-2026']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '徐榛蔚連任', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨的徐榛蔚連任花蓮縣長。中央社2026年的報導指出，她連任時的得票率低於2018年的紀錄，約64%。', ['@vote', 'hl-cna-1129']]], nums: [
        ['calc', '與2018年相比，國民黨少24,652票，民進黨多3,966票；投票率由64.87%降至57.56%。', ['@2018', '@vote']]] },
      { id: 'quake-2024', date: '2024-04-03', type: 'event', title: '0403花蓮地震', scene: { outline: true }, blocks: [
        ['fact', '2024年4月3日地震後，花蓮有1,484戶紅黃單住戶需安置。徐榛蔚向中央要求組合屋，國民黨立委傅崐萁則要求比照921地震訂定重建條例；副院長鄭文燦說明租金補貼等措施。', ['hl-pts-quake']]], impact: [] },
      { id: 'whip-2024', date: '2024-02', type: 'office', title: '傅崐萁任國民黨團總召', scene: { outline: true }, blocks: [
        ['fact', '報導者稱，傅崐萁在朱立倫任黨主席期間重回國民黨，2024年起擔任國民黨立法院黨團總召，連任三會期。', ['hl-tr-2026']]], impact: [] },
      { id: 'recall-fu-2025', date: '2025-07-26', type: 'recall', title: '傅崐萁罷免案未通過', scene: { outline: true }, blocks: [
        ['fact', '花蓮立委傅崐萁的罷免案2025年7月26日投票，結果未通過；當天24件國民黨立委罷免案全部失敗。這是立委罷免，並非縣長罷免。', ['hl-ltn-recall']],
        ['note', '報導者指出，傅崐萁承受了大部分反彈，張峻公開參與罷免行動。', ['hl-tr-2026']]], impact: [
        ['傅崐萁', 'KMT', 'mixed', 'self', '傅崐萁', '2025年7月26日表示', '他感謝花蓮鄉親反對罷免，並呼籲賴清德總統與在野黨坐下來談。', ['hl-ltn-recall']]] },
      { id: 'flood-2025', date: '2025-09-23', type: 'event', title: '馬太鞍溪堰塞湖溢流', scene: { outline: true }, blocks: [
        ['fact', '2025年9月23日下午馬太鞍溪堰塞湖溢流，水流入光復市區；公視專題統計共19人死亡、5人失蹤、157人受傷。', ['hl-pts-lake']],
        ['fact', '報導者指出，縣府的應變引發民怨，中央官員季連成的協調獲讚賞；2026年5月遠見雜誌縣市滿意度調查中，徐榛蔚在13個非直轄市縣中排倒數第二。', ['hl-tr-2026']]], impact: [
        ['徐榛蔚', 'KMT', 'down', 'view', '報導者', '2026年6月2日報導', '認為縣府處理災情使民眾不滿並侵蝕對徐榛蔚的信任。遠見調查衡量的是整體施政滿意度，並未測試洪災這項原因。', ['hl-tr-2026']],
        ['徐榛蔚', 'KMT', 'unclear', 'self', '花蓮縣政府', '2026年3月回應', '縣府稱疏散人數兩天內由約690人增至約8,000人，並批評中央將責任推給地方。', ['hl-udn-indict']]] },
      { id: 'indict-2026', date: '2026-03-10', type: 'court', title: '光復鄉長遭起訴，檢方稱向上偵辦', scene: { outline: true }, blocks: [
        ['fact', '花蓮地檢署起訴光復鄉長林清水等鄉公所人員；檢方表示案件會持續向上偵辦，不排除約談縣長徐榛蔚，也在審查針對縣府與中央機關的告發。', ['hl-udn-indict']],
        ['note', '截至本稿所讀報導，未見徐榛蔚被起訴的消息；檢方未對其責任作出認定。', ['hl-udn-indict']]], impact: [] },
      { id: 'party-2026', date: '2026-03-04', type: 'party', title: '游淑貞獲提名、張峻宣布參選', scene: { outline: true }, blocks: [
        ['fact', '國民黨於2026年3月4日提名吉安鄉長游淑貞，報導者稱她是傅家屬意的接班人。縣議長張峻於3月11日宣布以無黨籍參選，魏嘉賢也以無黨籍參選；民進黨未提名縣長候選人。', ['hl-tr-2026', 'hl-udn-chang', 'hl-cna-1129']],
        ['note', '報導者稱張峻是反傅勢力代表；聯合報指他遭網路攻擊為黑道，他表示沒有刑案紀錄。', ['hl-tr-2026', 'hl-udn-chang']]], impact: [
        ['游淑貞', 'KMT', 'unclear', 'view', '報導者', '2026年6月2日報導', '她的實力遠不及傅崐萁；但若獲傅、徐全力支持，仍是最具優勢者。', ['hl-tr-2026']]] },
      { id: 'polls-2026', date: '2026-11-13', type: 'poll', title: '選前民調：三強競逐', scene: { outline: true }, blocks: [
        ['fact', '求真民調（TVBS報導，2026年4月）：三人對戰，游淑貞32.5%、魏嘉賢28.6%、張峻21.8%。風傳媒民調（8月20至22日）：游淑貞29.1%、張峻19.4%、魏嘉賢18.4%。關鍵調查公司（Lai傳媒委託，10月24至27日）：游淑貞28.5%、張峻25.7%、魏嘉賢16.8%。窩窩科技（11月11至12日）：游淑貞25.3%、魏嘉賢25.1%、張峻25.0%。', ['hl-tvbs-poll', 'hl-poll-storm', 'hl-poll-key', 'hl-poll-wowo']],
        ['note', '各民調委託者、方法與時間不同；窩窩科技為AI電話訪問，樣本1,077人。我們所能找到有完整訪問日期的游、張對比不足四筆，因此未列比較表。', ['hl-poll-wowo']]], impact: [] },
      { id: 'eligibility-2026', date: '2026-11-18', type: 'event', title: '藍營質疑張峻適任', scene: { outline: true }, blocks: [
        ['fact', '2026年11月18日，國民黨花蓮縣議會黨團與縣黨部召開記者會，指張峻20多年前涉及暴力案件並曾被法院裁定感訓；張峻競總表示他具備參選資格，這是不公平的攻擊。', ['hl-cna-1118']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '游淑貞險勝，張峻聲請驗票', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨推薦的游淑貞在花蓮縣長選舉中得票最高，中選會資料為63,013票；居次的是無黨籍張峻（62,656票），魏嘉賢居第三，台灣工黨推薦的羅佩秦為第四；差距不到千分之3。張峻當晚表示將聲請驗票。', ['@vote', 'hl-cna-1129', 'hl-pts-night']]], nums: [
        ['calc', '與2022年相比，國民黨少33,632票；投票率由57.56%升至64.26%。', ['@2022', '@vote']]] },
      { id: 'recount-2026', date: '2026-12-11', type: 'court', title: '法院驗票完成，正式票數待公布', scene: { outline: true }, blocks: [
        ['fact', '張峻11月29日向花蓮地院聲請驗票（案號115年度選聲字第1號）；法院當天下午開庭，裁定查封選舉人名冊、選票及投開票所報告表，並於30日執行。法院強調准許驗票「並不表示原開票或計票結果確有錯誤」。', ['hl-ltn-1130', 'hl-ltn-1201']],
        ['fact', '驗票自12月4日起在縣選委會進行，分8組，每組有法官、書記官、雙方律師與選委會人員，全程錄影；歷時6個工作天，344個投開票所於12月11日下午4時51分全部完成。', ['hl-ltn-1211', 'hl-udn-1211']],
        ['fact', '截至2026年12月12日，法院尚未公布驗票後的正式票數；合議庭確認數據後預計於12月14日（週一）公布。原始開票結果見前一步。', ['hl-cna-1211', 'hl-udn-1211']],
        ['fact', '張峻陣營稱，驗票使差距縮小：律師魏辰州11日說張峻「至少應該會追近百張」、但未能翻盤；張峻12日上午稱差距縮小到約200票；陣營12日下午記者會稱律師團初步統計縮小約120票，並宣布提起選舉無效之訴。這些都是陣營說法，法院尚未公布數字。游淑貞陣營發言人鮑明鈞說，聲請驗票並不代表選舉違法；聯合報引述她的陣營稱驗票仍確認她勝出。聯合報稱選舉無效之訴有兩審、各審六個月內審結，游淑貞在訴訟期間仍可就職。', ['hl-cna-1211', 'hl-udn-1211', 'hl-ltn-1212', 'hl-now-1212', 'hl-pts-1211']],
        ['note', '聯合報標題「律師稱張峻追回近百票」，以及其後約200票、約120票的說法，都不是法院公布的正式數字；本頁不引用任何驗票後票數，也不預測結果。', ['hl-udn-1211', 'hl-ltn-1212', 'hl-now-1212']]], impact: [] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'hualien-mayor/election-1997': { why: [] },
    'hualien-mayor/election-2001': { why: [] },
    'hualien-mayor/by-election-2003': { facts: [
      ['今周刊稱這場補選是隔年總統大選的前哨戰，陳儀深的評論也把結果連結到2004年總統大選；這是對選舉意義的描述，不是對勝負的解釋。', ['hl-bt-2003', 'hl-tp-0811']]], why: [
      ['L', 'view', '陳儀深（Taipei Times評論）', '選後評論', '游盈隆在花蓮、臺東這類民進黨弱區，候選人決定得晚，藍營又團結支持謝深山；除非藍營分裂，否則難以獲勝。', ['hl-tp-0811']]] },
    'hualien-mayor/election-2005': { facts: [
      ['英文維基百科把2005年全國縣市長選舉的結果歸因於失業率、高雄捷運弊案等，並非專指花蓮。', ['hl-wiki-0506']]], why: [] },
    'hualien-mayor/election-2009': { facts: [
      ['國民黨在選前因傅崐萁不獲提名而與其決裂，謝深山支持的是另一名脫黨的張志明，藍營票源分散。這是背景描述，未見來源把它當作勝負原因。', ['hl-setn-2014', 'hl-wiki-hsieh']]], why: [] },
    'hualien-mayor/election-2014': { facts: [
      ['選前報導稱傅崐萁民調近六成；這是選前民調，不是對選舉結果的解釋。', ['hl-setn-2014', 'hl-tvbs-2014']]], why: [] },
    'hualien-mayor/election-2018': { facts: [
      ['選前傅崐萁已入獄，代理縣長蔡碧仲檢討其政策；公視引述的地方民代認為這可能促使泛藍團結。這是選前看法。', ['hl-pts-2018']]], why: [] },
    'hualien-mayor/election-2022': { facts: [
      ['我們尚未找到選後解釋2022年結果的可讀來源。', ['hl-cna-1129']]], why: [] },
    'hualien-mayor/election-2026': { facts: [
      ['民進黨未提名，改為支持無黨籍張峻，目標是終結「傅家王朝」。', ['hl-cna-1129']]], why: [
      ['W', 'view', '中央社記者李先鳳', '選後報導', '游淑貞獲傅崐萁、徐榛蔚與地方民代支持，並把津貼承諾提高到2萬元；但得票率顯示傅家票源流失，沒有完全移轉，國民黨操作的藍綠對決也未能奏效；選舉仍圍繞傅家與求變，開票結果看出民心思變。', ['hl-cna-1129']]] }
  });
  // ---------- 臺東縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'tt2-wiki-mag': ['維基百科條目「臺東縣縣長」', 'https://zh.wikipedia.org/zh-tw/臺東縣縣長'],
    'tt2-wiki-1997': ['維基百科條目「1997年中華民國縣市長選舉」', 'https://zh.wikipedia.org/zh-tw/1997年中華民國縣市長選舉'],
    'tt2-wiki-hsu': ['維基百科條目「徐慶元」', 'https://zh.wikipedia.org/zh-tw/徐慶元'],
    'tt2-wiki-wu': ['維基百科條目「吳俊立」', 'https://zh.wikipedia.org/zh-tw/吳俊立'],
    'tt2-wiki-2005': ['維基百科條目「2005年中華民國地方公職人員選舉」', 'https://zh.wikipedia.org/zh-tw/2005年中華民國地方公職人員選舉'],
    'tt2-ltn-by2006': ['自由時報，2006年4月2日', 'https://news.ltn.com.tw/news/politics/paper/64949'],
    'tt2-ltn-morakot': ['自由時報，2009年8月（知本金帥飯店倒塌報導）', 'https://news.ltn.com.tw/news/focus/paper/326103'],
    'tt2-ltn-wu12': ['自由時報，2012年10月26日', 'https://news.ltn.com.tw/news/politics/paper/625650'],
    'tt2-pts-wu12': ['公視新聞，2012年10月26日', 'https://news.pts.org.tw/article/224492'],
    'tt2-ltn-expel': ['自由時報，2018年9月6日', 'https://news.ltn.com.tw/news/politics/breakingnews/2542942'],
    'tt2-ltn-kuang18': ['自由時報，2018年8月31日', 'https://news.ltn.com.tw/news/politics/breakingnews/2537249'],
    'tt2-wiki-2009': ['維基百科條目「2009年中華民國地方公職人員選舉」', 'https://zh.wikipedia.org/zh-tw/2009年中華民國地方公職人員選舉'],
    'tt2-wiki-huang': ['維基百科條目「黃健庭」', 'https://zh.wikipedia.org/zh-tw/黃健庭'],
    'tt2-wiki-2014': ['維基百科條目「2014年中華民國地方公職人員選舉」', 'https://zh.wikipedia.org/zh-tw/2014年中華民國地方公職人員選舉'],
    'tt2-ltn-rao0518': ['自由時報，2018年5月31日', 'https://news.ltn.com.tw/news/politics/breakingnews/2443625'],
    'tt2-pts-kuang18': ['公視新聞，2018年9月1日', 'https://news.pts.org.tw/article/405001'],
    'tt2-ltn-kuang0914': ['自由時報，2018年9月14日', 'https://news.ltn.com.tw/news/politics/paper/1232028'],
    'tt2-pts-2018': ['公視新聞，2018年11月16日', 'https://news.pts.org.tw/article/413287'],
    'tt2-cna-2018': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/firstnews/201811240143.aspx'],
    'tt2-pts-2022': ['公視新聞，2022年11月11日', 'https://news.pts.org.tw/article/608990'],
    'tt2-wiki-2022': ['維基百科條目「2022年中華民國地方公職人員選舉」', 'https://zh.wikipedia.org/zh-tw/2022年中華民國地方公職人員選舉'],
    'tt2-setn-2026': ['三立新聞網，2026年8月', 'https://www.setn.com/ampnews/1884607'],
    'tt2-cna-2026b': ['中央社，2026年9月12日', 'https://cna.com.tw/news/aloc/202609120079.aspx'],
    'tt2-udn-wu26': ['聯合新聞網，2026年10月21日', 'https://udn.com/news/story/7321/9829427'],
    'tt2-pts-2026': ['公視新聞，2026年11月29日', 'https://news.pts.org.tw/article/837828']
  });
  window.TS_STORIES['head/taitung-county'] = {
    seat: 'taitung-mayor',
    county: '臺東縣',
    title: '臺東縣長',
    dek: '臺東縣長自1997年起，多為國民黨籍或與國民黨有關的人當選；2001年親民黨徐慶元、2005年無黨籍吳俊立曾短暫改寫，2006年補選與2026年又各有家族政治的延續。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '陳建年險勝獨立參選的徐慶元', scene: { vote: '1997' }, blocks: [
        ['fact', '國民黨籍的現任縣長陳建年對上脫離國民黨、無黨籍參選的徐慶元，以及民進黨的黃昭輝；陳建年連任。', ['@vote', 'tt2-wiki-1997', 'tt2-wiki-hsu']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '徐慶元以親民黨籍當選', scene: { vote: '2001' }, blocks: [
        ['fact', '親民黨的徐慶元擊敗國民黨提名的縣議會議長吳俊立與民進黨的臺東市長賴坤成，12月20日就任。維基百科條目稱他是首位親民黨籍縣長。', ['@vote', 'tt2-wiki-hsu', 'tt2-wiki-mag']]], nums: [
        ['calc', '與1997年相比，國民黨少11,638票，民進黨多11,419票；投票率由58.32%降至57.31%。', ['@1997', '@vote']]] },
      { id: 'hsu-dpp-2004', date: '2004-11', type: 'party', title: '徐慶元退出親民黨並任用民進黨籍副縣長', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，徐慶元於2004年11月19日結束親民黨黨籍，任命民進黨籍的劉櫂豪為副縣長，並以「臺東優先，政黨放一邊」為主張；條目稱有人視為過度親近陳水扁政府，也有人視為對國親合作的反彈。', ['tt2-wiki-hsu']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '吳俊立以無黨籍當選', scene: { vote: '2005' }, blocks: [
        ['fact', '擔任縣議長至2005年12月的吳俊立以無黨籍身分當選縣長，次高票為無黨籍的劉櫂豪，12月20日就任。', ['@vote', 'tt2-wiki-2005', 'tt2-wiki-wu']]], nums: [
        ['calc', '投票率由57.31%升至60.51%。', ['@2001', '@vote']]] },
      { id: 'suspension-2005', date: '2005-12-20', type: 'court', title: '吳俊立就職即遭解職，賴順賢代理', scene: { outline: true }, blocks: [
        ['fact', '吳俊立因議長任內小型工程款弊案被判刑；自由時報稱他「就職首日被內政部解職」，維基百科條目則列2006年1月23日停職，兩者日期不一。他後來請辭，內政部派縣府主任秘書賴順賢代理縣長。', ['tt2-ltn-kuang18', 'tt2-wiki-wu', 'tt2-wiki-mag']],
        ['note', '該弊案後來在更審中改判無罪，2015年3月最高法院駁回上訴確定。另一件與2005年選舉有關的賄選案，2012年10月最高法院駁回上訴，判處有期徒刑2年、褫奪公權6年定讞，他於2012年底入監。', ['tt2-wiki-wu', 'tt2-ltn-wu12', 'tt2-pts-wu12']]], impact: [] },
      { id: 'by-election-2006', date: '2006-04-01', type: 'by', title: '鄺麗貞補選當選', scene: { outline: true }, blocks: [
        ['fact', '4月1日補選，國民黨提名的鄺麗貞當選，成為臺東首位女縣長；對手為無黨籍的劉櫂豪、賴坤成、羅法尼耀學海。自由時報稱她的得票率高於吳俊立前一年的得票率。投票率為38.81%。', ['tt2-ltn-by2006']],
        ['note', '此為補選，官方資料庫無縣長補選票數，故不引用票數。', ['tt2-ltn-by2006']]], impact: [] },
      { id: 'morakot-2009', date: '2009-08-09', type: 'event', title: '莫拉克風災與知本金帥飯店倒塌', scene: { outline: true }, blocks: [
        ['fact', '莫拉克颱風期間，知本六層樓的金帥飯店於8月9日倒塌，未傳出傷亡。縣長鄺麗貞向總統馬英九呼籲：「請求總統救救我們台東的縣民」。', ['tt2-ltn-morakot']]], impact: [] },
      { id: 'typhoon-trip-kuang', date: '2009', type: 'party', title: '鄺麗貞未獲國民黨提名連任', scene: { outline: true }, blocks: [
        ['fact', '自由時報2018年報導稱，鄺麗貞因「颱風出國案」的爭議，沒有獲得國民黨提名連任，之後參選立委也落選。該報導未說明出國案的日期與颱風名稱，本文也不將其與莫拉克風災連結。', ['tt2-ltn-kuang18']]], impact: [
        ['鄺麗貞', 'KMT', 'down', 'view', '自由時報', '2018年8月31日報導', '報導將「颱風出國案」列為她未獲提名連任的原因。', ['tt2-ltn-kuang18']]] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '黃健庭當選縣長', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨的黃健庭擊敗民進黨的劉櫂豪，12月20日就任。維基百科條目稱，臺東等被國民黨視為「票倉」的選區，這次票數相當接近。', ['@vote', 'tt2-wiki-2009', 'tt2-wiki-huang']]], nums: [
        ['calc', '投票率由60.51%升至61.88%。', ['@2005', '@vote']]] },
      { id: 'meiliwan-2012', date: '2012-06-02', type: 'policy', title: '美麗灣度假村環評重啟', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目載，縣府於2012年6月2日重啟美麗灣環評，引發抗議。依黃健庭的說法，專家通過的環評兩度被法院以程序為由撤銷，縣府最終須以6.29億元買回該建物。', ['tt2-wiki-huang']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '黃健庭連任', scene: { vote: '2014' }, blocks: [
        ['fact', '國民黨的現任縣長黃健庭擊敗民進黨的劉櫂豪，連任。維基百科條目稱，國民黨這一年遭遇自創黨以來地方選舉最大慘敗。', ['@vote', 'tt2-wiki-2014']]], nums: [
        ['calc', '與2009年相比，國民黨多7,918票，民進黨多3,058票；投票率由61.88%升至67.82%。', ['@2009', '@vote']]] },
      { id: 'primary-2018', date: '2018-05-31', type: 'party', title: '饒慶鈴與劉櫂豪的交鋒', scene: { outline: true }, blocks: [
        ['fact', '國民黨提名縣議會議長饒慶鈴，民進黨提名立委劉櫂豪。5月31日報導指，饒慶鈴在縣議會總質詢批評「黃健庭揮汗耕耘，劉櫂豪輕鬆收割」，黃健庭稱她是「幸福接班人」；劉櫂豪表示臺東建設需要中央與地方不分政黨合作，並批評這是「扭曲抹黑的烏賊選舉」。', ['tt2-ltn-rao0518']]], impact: [] },
      { id: 'kuang-2018', date: '2018-08-31', type: 'party', title: '鄺麗貞登記參選，藍營分裂疑慮', scene: { outline: true }, blocks: [
        ['fact', '前縣長鄺麗貞在登記截止當天（8月31日）託人登記，以無黨籍身分參選；其夫吳俊立原為饒慶鈴後援會會長，並說她的行為與他無關。國民黨主席吳敦義表示登記可能有偽造疑慮。國民黨臺東縣黨部考紀會隨後決議開除她的黨籍；她在電視訪問中表示會參選到底。', ['tt2-pts-kuang18', 'tt2-ltn-kuang18', 'tt2-ltn-expel', 'tt2-ltn-kuang0914']]], impact: [
        ['饒慶鈴', 'KMT', 'down', 'view', '公視新聞、自由時報', '2018年8月31日、9月14日報導', '報導認為鄺麗貞參選可能分散藍營票源；自由時報稱預期對國民黨競選不利，但實際影響當時並不明朗。', ['tt2-pts-kuang18', 'tt2-ltn-kuang18']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '饒慶鈴當選縣長', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨的饒慶鈴擊敗民進黨的劉櫂豪；鄺麗貞等人也以無黨籍參選。饒慶鈴12月25日就任。', ['@vote', 'tt2-cna-2018', 'tt2-wiki-mag']]], nums: [
        ['calc', '與2014年相比，國民黨多6,305票，民進黨少9,596票；投票率由67.82%升至68.33%。', ['@2014', '@vote']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '饒慶鈴連任', scene: { vote: '2022' }, blocks: [
        ['fact', '現任縣長饒慶鈴（國民黨）對上民進黨立委劉櫂豪（第六度參選縣長）及無黨籍陳長宏，連任。公視選前報導稱，她主打四年施政與連續性，並提到她在2022年9月918花東地震後走訪災區。', ['@vote', 'tt2-pts-2022', 'tt2-wiki-2022']]], nums: [
        ['calc', '與2018年相比，國民黨少1,916票，民進黨少3,160票；投票率由68.33%降至64.79%。', ['@2018', '@vote']]] },
      { id: 'nomination-2026', date: '2026-07-31', type: 'party', title: '劉櫂豪宣布不參選，藍綠各推新人', scene: { outline: true }, blocks: [
        ['fact', '國民黨提名縣議會議長吳秀華（吳俊立之妹）接棒任期屆滿的饒慶鈴，民進黨提名立委陳瑩。前民進黨立委劉櫂豪7月31日宣布不參選；8月4日前總統蔡英文出任陳瑩競選總部主委。', ['tt2-setn-2026', 'tt2-wiki-mag', 'tt2-wiki-wu']]], impact: [
        ['陳瑩', 'DPP', 'up', 'self', '陳瑩', '蔡英文探訪時表示', '她說劉櫂豪的合作使「一加一大於二」。這是候選人自述，非資料。', ['tt2-setn-2026']]] },
      { id: 'wu-family-2026', date: '2026-08', type: 'event', title: '吳秀華家族相關爭議與檢調搜索', scene: { outline: true }, blocks: [
        ['fact', '三立新聞網整理出與吳秀華家族有關的四項爭議，包括縣府花逾3,100萬元拓寬一處與家族投資的度假村相鄰的道路（由一名無黨籍議員提出），檢調7月底搜索。吳秀華回應她本人未參與家族企業經營，家人各自經營事業，並支持依法調查。陳瑩則稱廉潔與透明很重要。', ['tt2-setn-2026']]], impact: [
        ['吳秀華', 'KMT', 'unclear', 'view', '三立新聞網', '2026年8月報導', '報導列舉爭議，但未評估對選情的影響。', ['tt2-setn-2026']]] },
      { id: 'candidates-2026', date: '2026-09-12', type: 'event', title: '四人登記參選', scene: { outline: true }, blocks: [
        ['fact', '中央社9月12日報導，共四人登記：國民黨吳秀華、民進黨陳瑩、無黨籍王志偉與李吳穎智。', ['tt2-cna-2026b']]], impact: [] },
      { id: 'wu-court-2026', date: '2026-10-21', type: 'court', title: '吳俊立涉知本農路圖利案交保', scene: { outline: true }, blocks: [
        ['fact', '前縣長吳俊立涉知本農路拓寬工程圖利案，臺東地院10月21日裁定以500萬元交保，限制住居、出境出海8個月並電子監控。他否認犯行。', ['tt2-udn-wu26']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '吳秀華當選', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨的吳秀華擊敗民進黨的陳瑩，由縣議長轉任縣府首長；陳瑩表示將回立法院。公視稱吳秀華得票率超過六成。', ['@vote', 'tt2-pts-2026']]], nums: [
        ['calc', '與2022年相比，國民黨多184票，民進黨少272票；投票率由64.79%升至65.05%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'taitung-mayor/election-1997': { facts: [
      ['維基百科條目指出，這場選舉國民黨仍勝出，儘管泛藍陣營分裂；這是對選舉的描述，不是對勝負的解釋。', ['tt2-wiki-1997']]], why: [] },
    'taitung-mayor/election-2001': { why: [] },
    'taitung-mayor/election-2005': { why: [] },
    'taitung-mayor/by-election-2006': { facts: [
      ['此為吳俊立被停職後的補選，國民黨提名他的前妻鄺麗貞。', ['tt2-ltn-by2006']]], why: [] },
    'taitung-mayor/election-2009': { facts: [
      ['維基百科條目稱，臺東等被國民黨視為「票倉」的選區，這次票數相當接近。', ['tt2-wiki-2009']]], why: [] },
    'taitung-mayor/election-2014': { why: [] },
    'taitung-mayor/election-2018': { facts: [
      ['中央社報導稱，選前藍綠雙方都評估選情接近。', ['tt2-cna-2018']]], why: [
      ['W', 'view', '中央社', '選後報導', '深藍支持者因民進黨改革而團結，現任縣長黃健庭支持、前總統馬英九多次站台，並守住軍公教與原住民的傳統票源，吸引不少藍營票。', ['tt2-cna-2018']]] },
    'taitung-mayor/election-2022': { why: [] },
    'taitung-mayor/election-2026': { why: [] }
  });
  // ---------- 澎湖縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'ph-wiki-heads': ['維基百科條目「澎湖縣縣長」', 'https://zh.wikipedia.org/wiki/澎湖縣縣長'],
    'ph-wiki-lai': ['維基百科條目「賴峰偉」', 'https://zh.wikipedia.org/wiki/賴峰偉'],
    'ph-wiki-wang': ['維基百科條目「王乾發」', 'https://zh.wikipedia.org/wiki/王乾發'],
    'ph-wiki-chen': ['維基百科條目「陳光復」', 'https://zh.wikipedia.org/wiki/陳光復'],
    'ph-wiki-kao': ['維基百科條目「高植澎」', 'https://zh.wikipedia.org/wiki/高植澎'],
    'ph-ltn-lai97': ['自由時報，2018年2月26日', 'https://news.ltn.com.tw/amp/news/politics/breakingnews/2350095'],
    'ph-ltn-lai18': ['自由時報，2018年3月21日', 'https://news.ltn.com.tw/news/politics/breakingnews/2372420'],
    'ph-tvbs-chen': ['TVBS，2022年11月21日', 'https://news.tvbs.com.tw/politics/1968715'],
    'ph-pts-2009': ['公視新聞網（網頁標示2011年8月2日）', 'https://news.pts.org.tw/article/134580'],
    'ph-pts-ref16': ['公視新聞網，2016年9月26日', 'https://news.pts.org.tw/article/335874'],
    'ph-twr-casino': ['報導者，2017年1月', 'https://www.twreporter.org/a/penghu-kinmen-district-of-gambling'],
    'ph-cna-ref16': ['中央社，2016年10月15日', 'https://www.cna.com.tw/news/aloc/201610150269.aspx'],
    'ph-newtalk-crash': ['Newtalk，2014年7月25日', 'https://newtalk.tw/news/view/2014-07-25/49581'],
    'ph-tt-2014': ['Taipei Times，2014年10月15日', 'https://www.taipeitimes.com/News/taiwan/archives/2014/10/15/2003602126'],
    'ph-fta-2014': ['Focus Taiwan（中央社），2014年11月29日', 'https://focustaiwan.tw/politics/201411290010'],
    'ph-newtalk-2018': ['Newtalk，2018年11月4日', 'https://newtalk.tw/news/view/2018-11-04/161506'],
    'ph-ltn-2018d': ['自由時報，2018年11月25日', 'https://news.ltn.com.tw/amp/news/politics/breakingnews/2624017'],
    'ph-cna-lai-inaug': ['中央社，2018年12月25日', 'https://www.cna.com.tw/news/aloc/201812250147.aspx'],
    'ph-storm-lai': ['新新聞（風傳媒），2019年2月14日', 'https://www.storm.mg/article/940181'],
    'ph-pts-2022': ['公視新聞網，2022年7月13日', 'https://news.pts.org.tw/article/590146'],
    'ph-newtalk-poll22': ['Newtalk，2022年8月22日', 'https://newtalk.tw/news/view/2022-08-22/805055'],
    'ph-cna-2022': ['中央社，2022年11月24日', 'https://www.cna.com.tw/news/aloc/202211240189.aspx'],
    'ph-fta-2022': ['Focus Taiwan（中央社），2022年11月26日', 'https://focustaiwan.tw/politics/202211260021'],
    'ph-tvbs-fall': ['TVBS，2026年2月17日', 'https://news.tvbs.com.tw/politics/3130585'],
    'ph-pts-kmt26': ['公視新聞網，2026年4月1日', 'https://news.pts.org.tw/article/801732'],
    'ph-udn-wu': ['聯合報，2026年6月13日', 'https://udn.com/news/story/124652/9564481'],
    'ph-cna-wu': ['中央社，2026年6月18日', 'https://www.cna.com.tw/news/aloc/202606180301.aspx'],
    'ph-udn-prev': ['聯合報，2026年6月18日', 'https://udn.com/news/story/124652/9573299'],
    'ph-tvbs-prev26': ['TVBS，2026年選前', 'https://news.tvbs.com.tw/politics/4050715'],
    'ph-fta-2026': ['Focus Taiwan（中央社），2026年11月28日', 'https://focustaiwan.tw/politics/202611280012']
  });
  window.TS_STORIES['head/penghu-county'] = {
    seat: 'penghu-mayor',
    county: '澎湖縣',
    title: '澎湖縣長',
    dek: '國民黨與民進黨在澎湖輪流執政：賴峰偉、王乾發、陳光復三人各自當選多次，2026年陳光復因摔傷未能再戰，由國民黨陳振中當選。',
    impact: true,
    steps: [
      { id: 'suspend-1995', date: '1995-09-26', type: 'court', title: '高植澎停職，鄭烈代理', scene: { outline: true }, blocks: [
        ['fact', '民進黨籍縣長高植澎於1995年9月26日停職；貪污罪最終無罪定讞，但因十張醫囑在未見患者下開立，被判偽造文書罪，一年二個月、緩刑。', ['ph-wiki-kao']],
        ['fact', '國民黨籍的鄭烈擔任代理縣長，至1997年12月20日。', ['ph-wiki-heads', 'ph-ltn-lai97']]], impact: [] },
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '賴峰偉當選', scene: { vote: '1997' }, blocks: [
        ['fact', '國民黨的賴峰偉當選澎湖縣長，12月20日就任第13屆縣長。', ['@vote', 'ph-wiki-lai', 'ph-wiki-heads']],
        ['fact', '賴峰偉當時是國民黨澎湖縣黨部主委，國民黨經過九次提名會議仍無結論後，才提名他，對手是前省議員許素葉。', ['ph-ltn-lai97']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '賴峰偉連任', scene: { vote: '2001' }, blocks: [
        ['fact', '賴峰偉尋求連任並當選第14屆縣長；民進黨提名陳光復返鄉參選，這是陳光復首度競逐縣長。', ['@vote', 'ph-wiki-lai', 'ph-tvbs-chen', 'ph-wiki-chen']]], nums: [
        ['calc', '與1997年相比，國民黨多1,148票，民進黨少984票；投票率由58.29%升至60.53%。', ['@1997', '@vote']]] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '王乾發當選', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨的王乾發當選第15屆縣長，民進黨的陳光復再度落敗。王乾發原任馬公市長（2002年起）。', ['@vote', 'ph-wiki-wang', 'ph-wiki-chen']]], nums: [
        ['calc', '與2001年相比，國民黨多3,129票，民進黨多9,487票；投票率由60.53%升至72.16%。', ['@2001', '@vote']]] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '王乾發險勝連任', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨的王乾發連任，民進黨對手為蔡見興；公視報導，雙方差距只有595票，蔡見興陣營計畫自費聲請驗票並提選舉無效之訴。', ['@vote', 'ph-pts-2009', 'ph-wiki-wang']]], nums: [
        ['calc', '與2005年相比，國民黨少2,559票，民進黨少1,895票；投票率由72.16%降至63.33%。', ['@2005', '@vote']]] },
      { id: 'casino-2009', date: '2009-09-26', type: 'policy', title: '第一次博弈公投否決', scene: { outline: true }, blocks: [
        ['fact', '依《離島建設條例》，澎湖於2009年9月26日就是否設置附設觀光賭場的國際度假區舉行公投，反對方勝出，提案被否決。', ['ph-wiki-wang', 'ph-twr-casino']],
        ['note', '王乾發在選後表示，這次博弈公投是他得票偏低的部分原因。', ['ph-pts-2009']]], impact: [
        ['王乾發', 'KMT', 'down', 'self', '王乾發', '當年選後受訪', '他將得票偏低部分歸因於當年9月的博弈公投。', ['ph-pts-2009']]] },
      { id: 'mazu-2011', date: '2011', type: 'policy', title: '大倉媽祖文化園區爭議', scene: { outline: true }, blocks: [
        ['fact', '王乾發推動在大倉島興建66公尺媽祖像，預算5.5億元；澎湖縣政府已有約18億元債務、年稅收僅兩億餘元，縣議會仍附條件通過。', ['ph-wiki-wang']]], impact: [] },
      { id: 'crash-2014', date: '2014-07-23', type: 'event', title: '復興航空空難與縣長行蹤', scene: { outline: true }, blocks: [
        ['fact', '復興航空班機7月23日晚間在澎湖墜毀。維基百科稱王乾發當時不在澎湖，人在高雄小港機場、打算赴深圳參加台商會行程；Newtalk則報導他說是抵達小港機場後才得知空難。他遭批評「落跑」，並說已指派副縣長擔任救災指揮、以電話掌握情況，7月24日包機返澎。', ['ph-newtalk-crash', 'ph-wiki-wang']]], impact: [
        ['王乾發', 'KMT', 'down', 'view', '新聞報導', '2014年7月報導', '報導指他7月24日返澎後前往悼念；該報導未評估對選情的影響。', ['ph-newtalk-crash']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '陳光復首度勝選', scene: { vote: '2014' }, blocks: [
        ['fact', '民進黨的陳光復擊敗國民黨提名的蘇崑雄，成為澎湖第二位民進黨籍縣長。', ['@vote', 'ph-fta-2014', 'ph-tt-2014']],
        ['fact', '陳光復在2014年10月已獲提名，蔡建興退出黨內初選並表態支持；Taipei Times將民進黨的樂觀與民眾對國民黨中央政府的不滿連結。', ['ph-tt-2014']]], nums: [
        ['calc', '與2009年相比，國民黨多869票，民進黨多7,095票；投票率由63.33%升至66.27%。', ['@2009', '@vote']]] },
      { id: 'casino-2016', date: '2016-10-15', type: 'policy', title: '第二次博弈公投再度否決', scene: { outline: true }, blocks: [
        ['fact', '澎湖於2016年10月15日舉行第二次博弈公投，反對方大勝；同意票6,210票，比連署提案人數6,249少39票。報導者稱此為促賭方「絕望」的比數。', ['ph-cna-ref16', 'ph-twr-casino']],
        ['note', '2018年選前，Newtalk分析稱陳光復在公投中的中立立場及一項與美國賭場業者有關的度假村爭議，留下負面印象。', ['ph-newtalk-2018']]], impact: [
        ['陳光復', 'DPP', 'down', 'view', 'Newtalk', '2018年11月選前分析', '稱其公投中立立場與後寮開發案爭議留下負面印象。', ['ph-newtalk-2018']]] },
      { id: 'nom-2018', date: '2018-03-21', type: 'party', title: '國民黨提名賴峰偉', scene: { outline: true }, blocks: [
        ['fact', '國民黨在3月21日確認提名前縣長賴峰偉，與陳光復相隔17年再度對決。縣黨部1月推薦後中央一度延後，馬公市長葉竹林與前黨部主委鄭清發質疑民調結果。', ['ph-ltn-lai18']]], impact: [
        ['賴峰偉', 'KMT', 'mixed', 'view', '新聞報導', '2018年11月選前分析', '鄭清發落選後獨立參選，被稱為賴峰偉的第一個風險；世新大學10月4至7日民調賴峰偉23.3%、陳光復14.9%，未表態45.0%。', ['ph-newtalk-2018']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '賴峰偉第三度當選', scene: { vote: '2018' }, blocks: [
        ['fact', '國民黨的賴峰偉擊敗現任的陳光復，12月25日就任第18屆縣長，為第三度執掌縣政。選舉共七人參選。', ['@vote', 'ph-cna-lai-inaug', 'ph-newtalk-2018']]], nums: [
        ['calc', '與2014年相比，國民黨少2,963票，民進黨少11,817票；投票率由66.27%降至62.88%。', ['@2014', '@vote']]] },
      { id: 'china-2019', date: '2018-12', type: 'china', title: '賴峰偉訪陸與直航主張', scene: { outline: true }, blocks: [
        ['fact', '賴峰偉當選後約15天率團赴北京，會見國台辦主任；2019年1月訪上海，並爭取兩岸直航與宗教直航。2019年8月再赴北京，青年行動者賢一哲批評此行。', ['ph-storm-lai', 'ph-wiki-lai']]], impact: [] },
      { id: 'nom-2022', date: '2022-07-13', type: 'party', title: '國民黨提名賴峰偉連任', scene: { outline: true }, blocks: [
        ['fact', '國民黨中常會7月13日提名賴峰偉連任；縣議會副議長陳雙全因黨未公布民調而宣布退黨。民進黨8月10日提名陳光復，前馬公市長葉竹林以無黨籍參選。', ['ph-pts-2022', 'ph-newtalk-poll22', 'ph-tvbs-chen']]], impact: [
        ['賴峰偉', 'KMT', 'mixed', 'data', '大地民意研究公司', '8月15至17日調查1,008人', '陳光復30.4%、葉竹林27.6%、賴峰偉25.8%；賴峰偉施政滿意44.6%、不滿意42.7%。', ['ph-newtalk-poll22']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '陳光復重新當選', scene: { vote: '2022' }, blocks: [
        ['fact', '民進黨的陳光復擊敗現任的國民黨賴峰偉，無黨籍的葉竹林也參選，民進黨在澎湖四年後重新執政。', ['@vote', 'ph-fta-2022', 'ph-cna-2022']]], nums: [
        ['calc', '與2018年相比，國民黨少3,489票，民進黨多1,430票；投票率由62.88%降至58.51%。', ['@2018', '@vote']]] },
      { id: 'fall-2026', date: '2026-02-17', type: 'event', title: '陳光復摔傷住院', scene: { outline: true }, blocks: [
        ['fact', '陳光復於2月17日春節活動中，在縣文化局演藝廳階梯摔落、頭部受創，失去意識，先送三軍總院澎湖分院，後轉高雄榮總。副縣長林皆興代行縣長職務。', ['ph-tvbs-fall', 'ph-wiki-chen']]], impact: [
        ['民進黨', 'DPP', 'down', 'view', '中央社英文版', '11月28日開票報導', '該報導提到原提名人受傷、改派其妻吳淑瑾，並稱她在民調落後時於選前約兩週呼籲再給一任期。', ['ph-fta-2026']]] },
      { id: 'nom-kmt-2026', date: '2026-04-01', type: 'party', title: '國民黨徵召陳振中', scene: { outline: true }, blocks: [
        ['fact', '國民黨中常會4月1日徵召湖西鄉長陳振中，未經初選。當時民進黨發言人仍表示支持陳光復，葉竹林已宣布參選。', ['ph-pts-kmt26']]], impact: [] },
      { id: 'nom-dpp-2026', date: '2026-06-17', type: 'party', title: '民進黨改提吳淑瑾', scene: { outline: true }, blocks: [
        ['fact', '陳光復仍在住院，民進黨提名其妻吳淑瑾代夫參選；陳的七位手足聯名支持。縣長陳光復原本是民進黨提名的連任人選。', ['ph-cna-wu', 'ph-udn-wu']],
        ['note', '聯合報選前觀察稱吳淑瑾多扮演幕僚與志工角色，缺乏行政經驗，能否承接陳光復票源是考驗；陳振中被視為正藍軍最大公約數；葉竹林上次以無黨籍得約三成票，使陳光復險勝，這次回鍋來勢洶洶。', ['ph-udn-prev']]], impact: [
        ['吳淑瑾', 'DPP', 'mixed', 'view', '聯合報', '6月18日選前分析', '稱其行政經驗少，票源承接是考驗。', ['ph-udn-prev']]] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '陳振中當選', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨的陳振中擊敗民進黨的吳淑瑾，使澎湖在民進黨執政四年後回到國民黨手中；無黨籍的葉竹林也參選。陳振中預定12月25日就任。', ['@vote', 'ph-fta-2026', 'ph-wiki-heads']]], nums: [
        ['calc', '與2022年相比，國民黨多4,751票，民進黨少2,579票；投票率由58.51%降至57.08%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'penghu-mayor/election-1997': { facts: [
      ['國民黨內部提名經九次會議才定案，這是來源對選前情況的描述，不是對勝負的解釋。', ['ph-ltn-lai97']]], why: [] },
    'penghu-mayor/election-2001': { why: [] },
    'penghu-mayor/election-2005': { why: [] },
    'penghu-mayor/election-2009': { why: [
      ['L', 'self', '王乾發', '選後受訪', '他把得票偏低部分歸因於9月的博弈公投。', ['ph-pts-2009']]] },
    'penghu-mayor/election-2014': { why: [
      ['W', 'view', 'Taipei Times', '選前報導', '把民進黨的樂觀與民眾對國民黨中央政府的不滿連結。', ['ph-tt-2014']]] },
    'penghu-mayor/election-2018': { why: [
      ['W', 'view', 'Newtalk', '選前分析', '陳光復本人在九月訪問中估計，年金改革可能使他少3,000至5,000票；Newtalk另稱其2016年博弈公投中立立場與後寮開發案留下負面印象。', ['ph-newtalk-2018']],
      ['W', 'data', '世新大學民意調查研究中心', '10月4至7日調查', '2014年投陳光復的選民中約18%轉向賴峰偉，賴峰偉也領先首投族。', ['ph-newtalk-2018']]] },
    'penghu-mayor/election-2022': { why: [
      ['W', 'view', 'Focus Taiwan（中央社英文版）', '2026年選後報導', '葉竹林的參選被廣泛視為分散了國民黨票源，幫助陳光復擊敗賴峰偉。', ['ph-fta-2026']],
      ['W', 'self', '民進黨立委王定宇', '陳光復陣營記者會', '近萬名旅居外地的澎湖選民，對選舉具有勝負關鍵（總選民約9.04萬）。', ['ph-cna-2022']]] },
    'penghu-mayor/election-2026': { facts: [
      ['澎湖自1993年民進黨首度執政以來多次政黨輪替。', ['ph-fta-2026']]], why: [
      ['W', 'view', 'Focus Taiwan（中央社英文版）', '開票夜報導', '報導稱吳淑瑾取代受傷的丈夫，並在民調落後時，於選前約兩週呼籲選民再給一任期。', ['ph-fta-2026']],
      ['W', 'view', '分析師蔡明惠（TVBS引述）', '選前估算', '國民黨基本盤約40至42%，民進黨過去約33%，中間選民25至30%；也指出島內人際網絡可能重於黨籍。', ['ph-tvbs-prev26']]] }
  });
  // ---------- 金門縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'km-wiki-chen-st': ['維基百科條目〈陳水在〉', 'https://zh.wikipedia.org/wiki/陳水在'],
    'km-wiki-lee-cf': ['維基百科條目〈李炷烽〉', 'https://zh.wikipedia.org/wiki/李炷烽'],
    'km-wiki-lee-ws': ['維基百科條目〈李沃士〉', 'https://zh.wikipedia.org/wiki/李沃士'],
    'km-wiki-chen-fh': ['維基百科條目〈陳福海〉', 'https://zh.wikipedia.org/wiki/陳福海'],
    'km-wiki-list': ['維基百科條目〈金門縣縣長〉', 'https://zh.wikipedia.org/wiki/金門縣縣長'],
    'km-wiki-1997': ['維基百科條目〈1997年中華民國縣市長選舉〉', 'https://zh.wikipedia.org/wiki/1997年中華民國縣市長選舉'],
    'km-wiki-2001': ['維基百科條目〈2001年中華民國縣市長選舉〉', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'km-wiki-2005': ['維基百科條目〈2005年中華民國縣市長選舉〉', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'km-udn-2001': ['聯合報系圖片報導（小三通首航）', 'https://vip.udn.com/vip/story/121160/5139860'],
    'km-tr-liquor-2016': ['報導者，2016年8月10日', 'https://www.twreporter.org/a/kinmen-kaoliang-liquor-politics'],
    'km-ltn-2009': ['自由時報，2009年6月14日', 'https://news.ltn.com.tw/news/politics/breakingnews/228365'],
    'km-tvbs-2014': ['TVBS民調中心報告（2017）', 'https://cc.tvbs.com.tw/portal/file/poll_center/2017/20170602/0510kinmen.pdf'],
    'km-pts-water-2018': ['公視新聞，2018年8月5日', 'https://news.pts.org.tw/article/401995'],
    'km-cna-2018': ['中央社，2018年11月24日', 'https://www.cna.com.tw/news/firstnews/201811240129.aspx'],
    'km-ltn-2018': ['自由時報，2018年11月24日', 'https://news.ltn.com.tw/amp/news/politics/breakingnews/2537823'],
    'km-tvbs-yc-2022': ['TVBS，2022年1月6日', 'https://news.tvbs.com.tw/politics/1683250'],
    'km-storm-poll-2022': ['風傳媒，2022年11月14日', 'https://www.storm.mg/article/4611423'],
    'km-tvbs-2022': ['TVBS，2022年11月26日', 'https://news.tvbs.com.tw/politics/1972594'],
    'km-pts-3links-2022': ['公視新聞，2022年12月10日', 'https://news.pts.org.tw/article/613451'],
    'km-pts-2023': ['公視新聞，2023年5月29日', 'https://news.pts.org.tw/article/639112'],
    'km-cna-boat-2024': ['中央社，2024年2月15日', 'https://www.cna.com.tw/news/acn/202402150127.aspx'],
    'km-cna-boat-chen': ['中央社，2024年2月16日', 'https://www.cna.com.tw/news/aloc/202402160079.aspx'],
    'km-tvbs-yc-2024': ['TVBS，2024年2月11日', 'https://news.tvbs.com.tw/politics/2394176'],
    'km-cnyes-2026': ['鉅亨網（品觀點），2026年1月14日', 'https://hao.cnyes.com/post/227316'],
    'km-udn-li-2026': ['聯合報，2026年5月23日', 'https://udn.com/news/story/124652/9520250'],
    'km-udn-li-fired': ['聯合報，2026年6月19日', 'https://udn.com/news/story/124652/9576987'],
    'km-cna-draw-2026': ['中央社，2026年10月23日', 'https://cna.com.tw/news/aipl/202610230076.aspx'],
    'km-pts-2026': ['公視新聞，2026年11月28日', 'https://news.pts.org.tw/article/837805'],
    'km-cna-council-2026': ['中央社，2026年11月28日', 'https://cna.com.tw/news/aipl/202611280234.aspx']
  });
  window.TS_STORIES['head/kinmen-county'] = {
    seat: 'kinmen-mayor',
    county: '金門縣',
    title: '金門縣長',
    dek: '金門縣長自1993年起由縣民直選，先後由國民黨、新黨與無黨籍人士出任，選情長期以宗親網絡與地方人脈為主，小三通、引水與兩岸互動是歷任縣長繞不開的議題。',
    impact: true,
    steps: [
      { id: 'appointed-1992', date: '1992-11', type: 'office', title: '戰地政務結束，陳水在官派任縣長', scene: { outline: true }, blocks: [
        ['fact', '1992年11月，國防部結束戰地政務後，福建省政府任命陳水在為第21任金門縣長；他於1991年5月已由中央任命為第20任縣長。', ['km-wiki-chen-st']]], impact: [] },
      { id: 'election-1993', date: '1993-12', type: 'office', title: '首屆民選縣長：陳水在當選', scene: { outline: true }, blocks: [
        ['fact', '1993年12月金門舉行首次縣長直接民選，國民黨籍的陳水在當選；李炷烽當時以國民黨籍參選，未當選。這是金門首次縣長直選，戰地政務於1992年11月結束。', ['km-wiki-chen-st', 'km-wiki-lee-cf']],
        ['note', '中選會資料庫沒有1993年金門縣長選舉的票數，本頁不列票數。', ['km-wiki-chen-st']]], impact: [] },
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '陳水在連任，新黨李炷烽居次', scene: { vote: '1997' }, blocks: [
        ['fact', '1997年縣長選舉，國民黨籍的陳水在連任；新黨的李炷烽得票居次。', ['@vote', 'km-wiki-1997', 'km-wiki-chen-st']]] },
      { id: 'minithree-2001', date: '2001-01-02', type: 'china', title: '小三通金廈首航', scene: { outline: true }, blocks: [
        ['fact', '2001年1月2日，金門與廈門依「小三通」辦法首度直航，太武號與浯江號由料羅港駛抵廈門和平碼頭；縣長陳水在等人隨船抵達。', ['km-udn-2001']],
        ['note', '本站查到的報導沒有評估小三通開航對同年縣長選情的影響。', ['km-udn-2001']]], impact: [] },
      { id: 'liquor-case-2001', date: '2001-06', type: 'court', title: '陳水在涉金酒案遭起訴', scene: { outline: true }, blocks: [
        ['fact', '2001年6月檢方就金門酒廠低度酒（冰心酒）產銷權案，對陳水在以貪污治罪條例起訴；任期於同年12月屆滿。報導者稱，檢方指控他與縣府人員勾結，使民營公司取得產銷權並獲超額利潤。', ['km-wiki-chen-st', 'km-tr-liquor-2016']]], impact: [] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '李炷烽當選，新黨取得縣長', scene: { vote: '2001' }, blocks: [
        ['fact', '2001年縣長選舉，新黨李炷烽當選，為新黨籍首位金門縣長；金門由國民黨轉為新黨執政，也是該次選舉新黨唯一勝選的縣市長席次。他於12月20日就任。', ['@vote', 'km-wiki-2001', 'km-wiki-lee-cf', 'km-wiki-list']]], nums: [
        ['calc', '與1997年相比，國民黨少11,638票；投票率由71.12%降至64.3%。', ['@1997', '@vote']]] },
      { id: 'chen-acquit-2005', date: '2005-01', type: 'court', title: '陳水在金酒案二審改判無罪', scene: { outline: true }, blocks: [
        ['fact', '2002年6月金門地方法院一審判陳水在無期徒刑；2005年1月高等法院金門分院二審改判無罪；其後案件多次發回更審，維基百科條目記載2013年3月更審判刑12年，2016年8月判決無罪確定。', ['km-wiki-chen-st']],
        ['note', '報導者2016年指出，陳水在、李炷烽、李沃士三位民選縣長都因金酒相關業務受調查或起訴，陳水在案纏訟近20年。', ['km-tr-liquor-2016']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '李炷烽連任，陳福海脫國民黨參選', scene: { vote: '2005' }, blocks: [
        ['fact', '2005年縣長選舉，新黨的李炷烽連任，當年新黨提名的縣市長中只有他當選；無黨籍的陳福海為參選退出國民黨，未當選。據維基百科條目，該屆選情以宗親關係為主，並非藍綠對決。', ['@vote', 'km-wiki-2005', 'km-wiki-chen-fh']]], nums: [
        ['calc', '投票率由64.3%降至62.78%。', ['@2001', '@vote']]] },
      { id: 'lee-indicted-2009', date: '2009-08', type: 'court', title: '李炷烽考察弊案遭起訴', scene: { outline: true }, blocks: [
        ['fact', '2009年8月，金門地檢署就縣府出國考察案起訴李炷烽，求處8年2個月徒刑；報導者稱檢方指控他涉及圖利與浮報差旅費，他最後獲判無罪。', ['km-wiki-lee-cf', 'km-tr-liquor-2016']]], impact: [] },
      { id: 'kmt-primary-2009', date: '2009-06-13', type: 'party', title: '國民黨金門縣長初選：李沃士出線', scene: { outline: true }, blocks: [
        ['fact', '國民黨金門縣黨部以民調七成、黨員投票三成辦理初選，吳成典、黃怡騰、陳清寶與李沃士參加，李沃士勝出；民調由TVBS與年代於6月6至8日進行。', ['km-ltn-2009']]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '國民黨李沃士當選', scene: { vote: '2009' }, blocks: [
        ['fact', '2009年縣長選舉，國民黨提名的李沃士當選，任期自12月20日起；李炷烽任期同日屆滿。', ['@vote', 'km-wiki-lee-ws', 'km-wiki-lee-cf']]], nums: [
        ['calc', '投票率由62.78%降至53.8%。', ['@2005', '@vote']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '陳福海當選，首位無黨籍縣長', scene: { vote: '2014' }, blocks: [
        ['fact', '2014年縣長選舉，無黨籍的陳福海擊敗尋求連任的國民黨籍縣長李沃士，成為金門首位無黨籍縣長；李沃士是首位未獲連任的民選金門縣長。', ['@vote', 'km-tvbs-2014', 'km-wiki-lee-ws']]], nums: [
        ['calc', '與2009年相比，國民黨多877票；投票率由53.8%降至45.15%。', ['@2009', '@vote']]] },
      { id: 'water-2018', date: '2018-08-05', type: 'china', title: '金廈引水通水，陳福海提「新三通」', scene: { outline: true }, blocks: [
        ['fact', '2018年8月5日金門與福建晉江同步舉行通水儀式，陳福海在金門按下通水鈕，大陸國臺辦主任劉結一在晉江出席；陸委會曾建議暫緩舉行，縣府婉拒。陳福海並提出通水、通電、通橋的「新三通」。', ['km-pts-water-2018']],
        ['note', '陸委會批評對岸將民生議題政治化，並稱新三通不是可完全操之在我方，需要全盤評估。', ['km-pts-water-2018']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '楊鎮浯險勝，陳福海連任失利', scene: { vote: '2018' }, blocks: [
        ['fact', '2018年縣長選舉六人參選，國民黨籍立委楊鎮浯擊敗尋求連任的無黨籍縣長陳福海，依中選會資料，兩人相差801票；中央社開票夜報導曾記為678票。中央社稱楊鎮浯是首位姓氏非陳、李的民選金門縣長。', ['@vote', 'km-cna-2018', 'km-ltn-2018']]], nums: [
        ['calc', '與2014年相比，國民黨多8,374票；投票率由45.15%降至42.76%。', ['@2014', '@vote']]] },
      { id: 'legislative-2020', date: '2020-01', type: 'event', title: '陳玉珍擊敗陳福海當選立委', scene: { outline: true }, blocks: [
        ['fact', '2020年立委選舉，國民黨籍的現任立委陳玉珍擊敗曾任縣長的陳福海。', ['km-wiki-chen-fh']]], impact: [] },
      { id: 'yuchen-2022', date: '2022-01-06', type: 'party', title: '陳玉珍評估參選縣長', scene: { outline: true }, blocks: [
        ['fact', 'TVBS報導，陳玉珍考慮參選縣長，並批評楊鎮浯任期後段表現，稱「如果你做不好，我會很為難」；陳福海據稱表示她若參選他就不選。TVBS後來報導，她在國民黨主席朱立倫協調後退讓，轉而為全臺縣市長參選人輔選。', ['km-tvbs-yc-2022', 'km-tvbs-yc-2024']]], impact: [
        ['楊鎮浯', 'KMT', 'unclear', 'view', 'TVBS', '2022年1月報導', '報導指地方人士委託的民調顯示，陳玉珍滿意度75%，楊鎮浯僅4成多；該民調為地方人士委託，並非公正第三方。', ['km-tvbs-yc-2022']]] },
      { id: 'poll-2022', date: '2022-11-13', type: 'poll', title: '國民黨委託封關民調', scene: { outline: true }, blocks: [
        ['fact', '國民黨中央人士委託全國公信力民調，11月11至13日訪問1,080人：楊鎮浯37.3%、陳福海24.9%、李應文3.9%。此為國民黨中央人士委託的民調。', ['km-storm-poll-2022']]], impact: [
        ['楊鎮浯', 'KMT', 'up', 'view', '風傳媒', '選前報導', '報導認為福利不縮水的政見在高齡選民中奏效，陳福海則受2018年東北試釀疑雲與前機要秘書洗錢案拖累；最後結果與此民調相反。', ['km-storm-poll-2022']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '陳福海回任，楊鎮浯連任失利', scene: { vote: '2022' }, blocks: [
        ['fact', '2022年縣長選舉，無黨籍的陳福海擊敗尋求連任的國民黨籍縣長楊鎮浯，是金門首位重返縣長任內者；楊鎮浯在開票夜宣布敗選。', ['@vote', 'km-tvbs-2022', 'km-wiki-chen-fh']]], nums: [
        ['calc', '與2018年相比，國民黨少4,180票；投票率由42.76%降至39.32%。', ['@2018', '@vote']]] },
      { id: 'resume-2022', date: '2022-12-09', type: 'china', title: '候任縣長與陸委會商議小三通復航', scene: { outline: true }, blocks: [
        ['fact', '2022年12月9日，陳福海以候任縣長身分拜會陸委會主委邱太三，建議在防疫許可下於2023年1月由縣府啟動探親專船；陸委會表示會努力以赴，並稱復航整體評估仍在修正中。陳玉珍稱金門大概七成以上民意支持小三通。', ['km-pts-3links-2022']]], impact: [] },
      { id: 'rule-2023', date: '2023-05-26', type: 'policy', title: '「排黑條款」通過，陳福海不得連任', scene: { outline: true }, blocks: [
        ['fact', '2023年5月26日立法院三讀通過選罷法修正，涉黑金槍毒罪者終身不得參選；公視稱陳福海曾因收賄判刑10個月，因此無法競選連任，他表示仍會全力以赴做好該做的事。', ['km-pts-2023']],
        ['note', '維基百科條目指他於2022年6月加入民眾黨，2024年10月傳出退黨，民眾黨稱仍為黨員。', ['km-wiki-chen-fh']]], impact: [] },
      { id: 'legislative-2024', date: '2024-01', type: 'event', title: '陳玉珍高票連任立委', scene: { outline: true }, blocks: [
        ['fact', '2024年立委選舉，陳玉珍連任，TVBS稱其得票率為金門立委歷來最高，且當時民眾黨支持她的對手；該報導認為此結果為她參選2026縣長奠定基礎。', ['km-tvbs-yc-2024']]], impact: [
        ['陳玉珍', 'KMT', 'up', 'view', 'TVBS', '2024年2月報導', '報導認為高得票突破金門過往得票天花板，可望成為2026年縣長選戰的有力人選。', ['km-tvbs-yc-2024']]] },
      { id: 'speedboat-2024', date: '2024-02-14', type: 'china', title: '大陸快艇金門海域翻覆事件', scene: { outline: true }, blocks: [
        ['fact', '2024年2月14日，一艘大陸快艇闖入金門禁止水域，拒檢蛇行翻覆，兩人死亡；國臺辦批評海巡執法方式，海委會稱執法並無惡性行為。', ['km-cna-boat-2024']],
        ['fact', '陳福海表示遺憾，指示副縣長李文良統籌陸事室，對受傷大陸漁民及罹難者家屬提供人道關懷及行政協助，並盼兩岸漁民生計議題能理性和平務實對談，稱金門要做「和平先行者」。', ['km-cna-boat-chen']],
        ['note', '本站查到的報導未評估此事對金門縣長選情或小三通客運的影響，故不下判斷。', ['km-cna-boat-chen']]], impact: [] },
      { id: 'chen-endorse-2026', date: '2026-01-14', type: 'party', title: '陳玉珍領先藍營，民進黨未提名', scene: { outline: true }, blocks: [
        ['fact', '鉅亨網轉述《知新聞》報導的藍營內部民調（TVBS執行，2025年10月27至31日電話訪問，478份有效樣本，誤差±4.5個百分點）：陳玉珍41%、楊鎮浯14%、李文良9%，未表態28%。文章稱陳福海公開支持陳玉珍；民進黨尚未提名，據黨內人士說，賴清德曾三度在中執會詢問金門人選。', ['km-cnyes-2026']]], impact: [
        ['陳玉珍', 'KMT', 'up', 'view', 'TVBS內部民調（藍營人士提供）', '2025年10月27至31日電話調查', '陳玉珍在三人選項的內部民調中領先，但該調查為內部資料，方法未獨立查證。', ['km-cnyes-2026']]] },
      { id: 'li-enters-2026', date: '2026-05-22', type: 'party', title: '副縣長李文良投入選戰', scene: { outline: true }, blocks: [
        ['fact', '無黨籍的副縣長李文良於5月22日成立服務處，聯合報稱選戰成為三腳督；陳福海因排黑條款無法連任，其子陳麒翔到場祝福。國民黨提名人為立委陳玉珍；報導稱楊鎮浯可能辭去北農董事長並脫黨參選。', ['km-udn-li-2026']]], impact: [
        ['陳玉珍', 'KMT', 'mixed', 'view', '聯合報', '2026年5月報導', '報導認為李文良的無黨形象與楊鎮浯可能獨立參選，恐分散藍營選票，使陳玉珍原本的一對一變成多方競爭。', ['km-udn-li-2026']]] },
      { id: 'li-fired-2026', date: '2026-06-19', type: 'office', title: '李文良離開副縣長職務', scene: { outline: true }, blocks: [
        ['fact', '聯合報6月19日報導，李文良將卸任副縣長，縣府人事資料以「免職」註記「另有他就」；地方對他是自行辭職或遭免職說法不一，報導未確認陳福海是否核准。', ['km-udn-li-fired']]], impact: [] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '陳玉珍當選，首位女縣長', scene: { vote: '2026' }, blocks: [
        ['fact', '2026年縣長選舉七人角逐，國民黨陳玉珍當選，為金門首位女性縣長；公視稱國民黨在三個離島縣全勝，陳玉珍得票率為全臺最高。', ['@vote', 'km-cna-draw-2026', 'km-pts-2026', 'km-wiki-list']],
        ['fact', '同日縣議員選舉，陳福海之子陳麒翔參選縣議員；國民黨議席由7席減為4席，民眾黨首度取得1席。', ['km-cna-council-2026']]], nums: [
        ['calc', '與2022年相比，國民黨多9,410票；投票率由39.32%降至38.6%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'kinmen-mayor/election-1997': { why: [] },
    'kinmen-mayor/election-2001': { facts: [
      ['陳水在已於同年6月遭起訴，並屆滿兩任。', ['km-wiki-chen-st']]], why: [] },
    'kinmen-mayor/election-2005': { facts: [
      ['維基百科條目指出，金門民進黨影響力小，選舉以宗親關係為主，不是藍綠對決；這是對選情的描述，不是勝負原因的檢驗。', ['km-wiki-2005']]], why: [] },
    'kinmen-mayor/election-2009': { facts: [
      ['李沃士在2008年立委選舉以無黨籍落選後加入國民黨，2009年經黨內初選獲提名。', ['km-wiki-lee-ws', 'km-ltn-2009']]], why: [] },
    'kinmen-mayor/election-2014': { why: [
      ['L', 'view', '報導者', '2016年專題報導', '李沃士競選連任期間爆發涉嫌收受伍豐科技賄款案，報導認為嚴重影響他的選情；文章未認定偵辦時機有特定動機。', ['km-tr-liquor-2016']]] },
    'kinmen-mayor/election-2018': { facts: [
      ['中央社報導，楊鎮浯缺少行政經驗，立委任期未滿參選是他遭受最大的批評；他在陳福海票倉金湖、金沙落後，在金城與自己的金寧取得領先。這是選後票源描述，不是原因檢驗。', ['km-cna-2018']]], why: [] },
    'kinmen-mayor/election-2022': { facts: [
      ['風傳媒選前報導指出，陳福海民調偏低，與2018年東北試釀疑雲及前機要秘書洗錢案有關；最終結果與該藍營委託民調相反。', ['km-storm-poll-2022']]], why: [] },
    'kinmen-mayor/election-2026': { facts: [
      ['陳福海因排黑條款不能連任；陳玉珍為國民黨提名的現任立委，選前有李文良等無黨籍人士參選。', ['km-udn-li-2026', 'km-cna-draw-2026']]], why: [] }
  });
  // ---------- 連江縣長 ----------
  Object.assign(window.TS_SOURCES, {
    'lc-wiki-list': ['維基百科條目「連江縣縣長 (中華民國)」', 'https://zh.wikipedia.org/wiki/連江縣縣長_(中華民國)'],
    'lc-wiki-liu97': ['維基百科條目「劉立群」', 'https://zh.wikipedia.org/wiki/劉立群'],
    'lc-wiki-chen': ['維基百科條目「陳雪生」', 'https://zh.wikipedia.org/wiki/陳雪生'],
    'lc-wiki-yang': ['維基百科條目「楊綏生」', 'https://zh.wikipedia.org/wiki/楊綏生'],
    'lc-wiki-liu14': ['維基百科條目「劉增應」', 'https://zh.wikipedia.org/wiki/劉增應'],
    'lc-wiki-2001': ['維基百科條目「2001年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2001年中華民國縣市長選舉'],
    'lc-wiki-2005': ['維基百科條目「2005年中華民國縣市長選舉」', 'https://zh.wikipedia.org/wiki/2005年中華民國縣市長選舉'],
    'lc-wiki-2022': ['維基百科條目「2022年中華民國直轄市長及縣市長選舉」', 'https://zh.wikipedia.org/wiki/2022年中華民國直轄市長及縣市長選舉'],
    'lc-wiki-en': ['Wikipedia "Lienchiang County"', 'https://en.wikipedia.org/wiki/Lienchiang_County'],
    'lc-ocs-2001': ['《我們的中國故事》，2001年1月2日小三通首航', 'https://www.ourchinastory.com/zh/3166'],
    'lc-tt-casino': ['Taipei Times，2012年7月8日', 'https://www.taipeitimes.com/News/front/archives/2012/07/08/2003537221'],
    'lc-nt-casino': ['Newtalk，2012年6月29日', 'https://newtalk.tw/news/view/2012-06-29/26637'],
    'lc-pts-2023': ['公視，2023年2月16日', 'https://news.pts.org.tw/article/623266'],
    'lc-pts-2025': ['公視，2025年1月22日', 'https://news.pts.org.tw/article/734851/amp'],
    'lc-cna-liwen': ['中央社，2022年8月8日', 'https://www.cna.com.tw/news/aipl/202208080359.aspx'],
    'lc-storm-2022': ['風傳媒，2022年11月26日', 'https://www.storm.mg/article/4631988'],
    'lc-udn-profile': ['聯合報，2026年6月', 'https://udn.com/news/story/124652/9537552'],
    'lc-udn-nom': ['聯合報，2026年7月22日', 'https://udn.com/news/story/124652/9644940'],
    'lc-cna-chen': ['中央社，2026年8月26日', 'https://cna.com.tw/news/asoc/202608260015.aspx'],
    'lc-ltn-sep26': ['自由時報，2026年9月8日', 'https://news.ltn.com.tw/amp/news/politics/breakingnews/5567409'],
    'lc-setn-2026': ['三立新聞網，2026年11月28日', 'https://www.setn.com/news/1946396']
  });
  window.TS_STORIES['head/lienchiang-county'] = {
    seat: 'lienchiang-mayor',
    county: '連江縣',
    title: '連江縣長',
    dek: '馬祖四島的縣長：1997年以來由國民黨與親民黨籍人士輪流出任，2012年舉行博弈公投，2023年海纜接連中斷，2026年現任王忠銘連任。',
    impact: true,
    steps: [
      { id: 'election-1997', date: '1997-11-29', type: 'election', vote: '1997', title: '劉立群當選', scene: { vote: '1997' }, blocks: [
        ['fact', '國民黨籍的劉立群在1997年縣長選舉中當選，接替首任民選縣長曹常順，任期自12月20日起。', ['@vote', 'lc-wiki-liu97', 'lc-wiki-list']]] },
      { id: 'election-2001', date: '2001-12-01', type: 'election', vote: '2001', title: '陳雪生以親民黨身分擊敗現任', scene: { vote: '2001' }, blocks: [
        ['fact', '親民黨的陳雪生擊敗尋求連任的國民黨籍劉立群當選。維基百科條目記載，連江縣由國民黨轉入親民黨，是親民黨該屆新增的兩個縣長席次之一。', ['@vote', 'lc-wiki-2001', 'lc-wiki-chen']]], nums: [
        ['calc', '與1997年相比，國民黨少227票；投票率由76.72%降至75.1%。', ['@1997', '@vote']]] },
      { id: 'mini3links-2001', date: '2001-01-02', type: 'china', title: '小三通馬祖—馬尾首航', scene: { outline: true }, blocks: [
        ['fact', '2001年1月2日，507名馬祖居民搭「台馬輪」自福澳港直航福州馬尾港，為馬祖52年來首次直航中國大陸。臺灣在2000年12月13日單方面核准試辦辦法。', ['lc-ocs-2001']]], impact: [] },
      { id: 'election-2005', date: '2005-12-03', type: 'election', vote: '2005', title: '陳雪生連任，楊綏生以無黨籍參選落敗', scene: { vote: '2005' }, blocks: [
        ['fact', '國民黨中央未提名，禮讓親民黨的陳雪生；國民黨員楊綏生以無黨籍身分參選。陳雪生連任成功。', ['@vote', 'lc-wiki-2005', 'lc-wiki-yang']]], nums: [
        ['calc', '投票率由75.1%降至60.99%。', ['@2001', '@vote']]] },
      { id: 'party-2008', date: '2008-12', type: 'party', title: '陳雪生退出親民黨回到國民黨', scene: { outline: true }, blocks: [
        ['fact', '維基百科條目記載，陳雪生在2008年底重新加入國民黨（2000至2008年為親民黨籍）。', ['lc-wiki-chen']]], impact: [] },
      { id: 'election-2009', date: '2009-12-05', type: 'election', vote: '2009', title: '楊綏生當選，劉增應落敗', scene: { vote: '2009' }, blocks: [
        ['fact', '國民黨籍的楊綏生在選舉中擊敗同黨的劉增應當選，任期自2009年12月20日起。', ['@vote', 'lc-wiki-yang', 'lc-wiki-liu14']]], nums: [
        ['calc', '投票率由60.99%升至72.25%。', ['@2005', '@vote']]] },
      { id: 'casino-2012', date: '2012-07-07', type: 'policy', title: '馬祖博弈公投通過', scene: { outline: true }, blocks: [
        ['fact', '2012年7月7日，馬祖就是否設置觀光賭場舉行公投，多數投票者贊成，投票率40.7%。開發商韋德度假村承諾興建國際機場、大學城與連接南北竿的跨海大橋，並發放居民補貼。縣長楊綏生表示歡迎，稱觀光發展是最終目標。', ['lc-tt-casino']],
        ['fact', '反賭聯盟的何宗勳表示居民可能受到開發商與縣長錯誤政策的誤導；時任立委陳雪生個人反對，但接受多數決。縣議員李金梅說楊綏生可能過於天真地認為賭場能改善交通與教育。', ['lc-tt-casino', 'lc-nt-casino']],
        ['note', '陳雪生表示，賭場須待立法院先通過博弈條例；馬祖多為公有或軍方土地，行政程序冗長。', ['lc-tt-casino']]], impact: [] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', title: '劉增應擊敗現任楊綏生', scene: { vote: '2014' }, blocks: [
        ['fact', '國民黨籍的劉增應擊敗尋求連任的同黨縣長楊綏生，2014年12月25日就任。這是劉增應繼2009年落敗後再度挑戰楊綏生。', ['@vote', 'lc-wiki-liu14', 'lc-wiki-yang']]], nums: [
        ['calc', '與2009年相比，國民黨多1,215票；投票率由72.25%降至67.05%。', ['@2009', '@vote']]] },
      { id: 'huangqi-2015', date: '2015-12-24', type: 'china', title: '北竿—黃岐航線啟航', scene: { outline: true }, blocks: [
        ['fact', '2015年12月，北竿至福建黃岐的航線納入小三通，英文維基百科稱航程約20分鐘。', ['lc-wiki-en']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', title: '劉增應連任', scene: { vote: '2018' }, blocks: [
        ['fact', '劉增應連任，對手為樹黨的蘇柏豪、無黨籍的朱秀珍與魏耀乾。', ['@vote', 'lc-wiki-liu14']]], nums: [
        ['calc', '與2014年相比，國民黨少1,758票；投票率由67.05%升至71.31%。', ['@2014', '@vote']]] },
      { id: 'cable-2023', date: '2023-02-16', type: 'event', title: '台馬海纜遭切斷', scene: { outline: true }, blocks: [
        ['fact', '台馬2號海纜在2月2日被中國籍漁船勾斷，不到一週後台馬3號海纜被貨輪船錨勾斷，馬祖靠微波備援。2月16日，縣長王忠銘與多位地方民代赴臺北向中央抗議。中華電信董事長謝繼茂表示修復受限於海纜船而非預算，最早的船4月20日才到。', ['lc-pts-2023']],
        ['fact', '報導稱200多家民宿業者因無法宣傳與聯繫客人，損失慘重，3月旺季將至。', ['lc-pts-2023']]], impact: [] },
      { id: 'dpp-2022', date: '2022-08-08', type: 'party', title: '民進黨首度提名連江縣長候選人', scene: { outline: true }, blocks: [
        ['fact', '民進黨選對會決議建請提名縣黨部主委李問，這是該黨首次在連江縣提名縣長候選人。國民黨已提名副縣長王忠銘與地政局長曹爾元。李問表示蔡英文2020年在該縣得票近兩成，地方選舉仍有機會。', ['lc-cna-liwen']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', title: '王忠銘當選', scene: { vote: '2022' }, blocks: [
        ['fact', '國民黨籍的王忠銘當選，對手有同黨提名的曹爾元與民進黨的李問，形成「2藍1綠」。王忠銘獲縣長劉增應與立委陳雪生支持，他在開票夜表示這場選戰是馬祖歷史上最長的一次，「撕裂社會和諧」。', ['@vote', 'lc-storm-2022', 'lc-wiki-2022']]], nums: [
        ['calc', '與2018年相比，國民黨多3,058票；投票率由71.31%升至72.99%。', ['@2018', '@vote']]] },
      { id: 'cable-2025', date: '2025-01-22', type: 'event', title: '台馬兩條海纜相繼中斷', scene: { outline: true }, blocks: [
        ['fact', '台馬3號海纜1月15日故障，2號海纜1月22日凌晨再中斷。數發部初判兩條皆為自然劣化，附近未見可疑船隻；啟動微波備援，並說明台馬4號海纜預計2026年6月完成。', ['lc-pts-2025']]], impact: [] },
      { id: 'reelect-2026', date: '2026-06-01', type: 'party', title: '王忠銘宣布尋求連任', scene: { outline: true }, blocks: [
        ['fact', '王忠銘原本打算只做一任，2026年6月1日宣布參選連任，理由是縣政穩定與政策延續；立委陳雪生支持，國民黨縣黨部建請中央徵召。批評者質疑他未守一任承諾；他表示選不選曾陷入掙扎。', ['lc-udn-profile']]], impact: [
        ['王忠銘', 'KMT', 'unclear', 'view', '聯合報人物側寫', '2026年6月報導', '報導指批評者將其改變一任承諾視為誠信問題，另提及財劃法修正後馬祖分配款不增反減與勞力短缺等挑戰。', ['lc-udn-profile']]] },
      { id: 'nom-2026', date: '2026-07-22', type: 'party', title: '國民黨中常會徵召王忠銘', scene: { outline: true }, blocks: [
        ['fact', '國民黨中常會通過六位現任縣市長連任提名，包括王忠銘，由黨主席鄭麗文頒發徵召彩帶。', ['lc-udn-nom']]], impact: [] },
      { id: 'chen-probe-2026', date: '2026-08-24', type: 'court', title: '立委陳雪生涉貪案遭搜索', scene: { outline: true }, blocks: [
        ['fact', '8月24日，臺北地檢署指揮調查局搜索國民黨立委陳雪生住處與立法院辦公室等處，陳雪生等27人被帶回約談。檢方懷疑他向中油關說，協助金欣海運解除合約以免負擔替代運輸成本，並涉嫌以親屬名義領取助理費。陳雪生25日以200萬元交保；中央社報導未載其回應。', ['lc-cna-chen']],
        ['note', '自由時報9月報導稱，這項調查可能影響選民對長期地方政治網絡的看法。這是報導的推測。', ['lc-ltn-sep26']]], impact: [
        ['王忠銘', 'KMT', 'unclear', 'view', '自由時報', '2026年9月8日報導', '報導將此案列為可能影響選情的因素，並稱王忠銘原被視為領先，曹爾元支持度上升。', ['lc-ltn-sep26']]] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', title: '王忠銘連任', scene: { vote: '2026' }, blocks: [
        ['fact', '國民黨籍現任縣長王忠銘擊敗無黨籍的曹爾元連任，民進黨未提名。連江縣是全國最早完成計票的縣市。', ['@vote', 'lc-setn-2026', 'lc-ltn-sep26']]], nums: [
        ['calc', '與2022年相比，國民黨少3,425票；投票率由72.99%降至67.87%。', ['@2022', '@vote']]] }
    ]
  };
  Object.assign(window.TS_REASONS, {
    'lienchiang-mayor/election-1997': { why: [] },
    'lienchiang-mayor/election-2001': { facts: [
      ['維基百科條目記載，劉立群為縣府系統出身，曾任建設科長與主任祕書。這是人物背景，不是對勝負的解釋。', ['lc-wiki-liu97']]], why: [] },
    'lienchiang-mayor/election-2005': { facts: [
      ['維基百科條目指出，馬祖的選舉多為國民黨與親民黨之爭，民進黨尚無法與之競爭。', ['lc-wiki-2005']]], why: [] },
    'lienchiang-mayor/election-2009': { why: [] },
    'lienchiang-mayor/election-2014': { why: [] },
    'lienchiang-mayor/election-2018': { why: [] },
    'lienchiang-mayor/election-2022': { facts: [
      ['民進黨首度提名縣長候選人，國民黨兩人同場競逐。報導未分析勝負原因，只列出王忠銘獲劉增應與陳雪生支持。', ['lc-storm-2022', 'lc-cna-liwen']]], why: [] },
    'lienchiang-mayor/election-2026': { facts: [
      ['選前有報導稱陳雪生涉貪案可能影響選情；這是選前推測，不是對結果的解釋。', ['lc-ltn-sep26']]], why: [] }
  });
})();
