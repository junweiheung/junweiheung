/* 臺灣選區誌: the two seats told in full, and the sources every data file cites.
   Vote counts come from js/taiwan-seats-results.js; this file holds the events around them.
   Step: id (used in share links), date, type, title, blocks, vote (key in TS_RESULTS.seats[seat]) or manual (votes the
   Commission’s database does not hold), scene (what the map shows), nums (how the votes moved: never a cause).
   Block: [kind, text, [source ids]]; kind fact = checked against the source, calc = our arithmetic, note = our explanation.
   Why a side won or lost is not here: it is graded by evidence in js/taiwan-seats-reasons.js. */
window.TS_SOURCES = {
  'cec-2004': ['中央選舉委員會，第6屆立法委員選舉', 'https://db.cec.gov.tw/ElecTable/Election?type=Legislator'],
  'const-4': ['中華民國憲法增修條文第4條', 'https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=A0000002'],
  'recall-law': ['公職人員選舉罷免法第90條', 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020010'],
  'cna-merger': ['中央社，2020年12月19日', 'https://www.cna.com.tw/news/aloc/202012190041.aspx'],
  'pts-yen': ['公視新聞，2012年11月28日', 'https://news.pts.org.tw/article/227090'],
  'ltn-yen': ['自由時報，2012年11月29日', 'https://news.ltn.com.tw/news/focus/paper/634312'],
  'ltn-son': ['自由時報，2012年11月29日（代父出征）', 'https://news.ltn.com.tw/news/politics/breakingnews/730384'],
  'cec-507': ['中央選舉委員會第507次會議紀錄（2018年）', 'https://web.cec.gov.tw/api/file/0f57e079-f2b3-413a-bedc-54663b7a4c66.pdf'],
  'cec-27254': ['中央選舉委員會，選舉區變更公告', 'https://web.cec.gov.tw/central/article/27254'],
  'pts-recall': ['公視新聞，2021年10月24日', 'https://news.pts.org.tw/article/550703'],
  'newtalk-recall': ['Newtalk新聞，2021年10月23日', 'https://newtalk.tw/news/view/2021-10-23/655624'],
  'storm-by': ['風傳媒／中央社，2022年1月10日', 'https://www.storm.mg/article/4141897'],
  'pts-by': ['公視新聞，2022年1月9日', 'https://news.pts.org.tw/article/562548'],
  'cec-823': ['中央選舉委員會，2025年8月23日罷免投票結果', 'https://web.cec.gov.tw/api/file/014afdf7-0209-4598-a1f1-9a2b23ae501c.pdf'],
  'reporter-823': ['報導者，2025年8月', 'https://www.twreporter.org/a/2025-823-recall-results'],
  'cna-court': ['中央社，2026年5月28日', 'https://www.cna.com.tw/news/asoc/202605280211.aspx'],
  'ett-court': ['ETtoday，2026年7月9日', 'https://www.ettoday.net/news/20260709/3198270.htm'],
  'wiki-1994': ['維基百科，1994年臺灣省市長選舉', 'https://en.wikipedia.org/wiki/1994_Taiwanese_local_elections'],
  'wiki-wu': ['維基百科，吳敦義', 'https://en.wikipedia.org/wiki/Wu_Den-yih'],
  'tvbs-2005': ['TVBS新聞，2005年2月1日', 'https://news.tvbs.com.tw/life/457262'],
  'ltn-2007': ['自由時報，2007年11月17日', 'https://news.ltn.com.tw/news/focus/paper/168625'],
  'wiki-2006': ['維基百科，2005–06年臺灣地方選舉', 'https://en.wikipedia.org/wiki/2006_Taiwanese_municipal_elections'],
  'newtalk-yang': ['Newtalk新聞，2010年8月9日', 'https://newtalk.tw/news/view/2010-08-09/7131'],
  'tt-yang': ['Taipei Times，2014年1月23日', 'https://www.taipeitimes.com/News/taiwan/archives/2014/01/23/2003581944'],
  'moj-gas': ['臺灣高等檢察署', 'https://www.tph.moj.gov.tw/5520/5522/5524/5536/206454/post'],
  'tt-gas': ['Taipei Times，2014年11月15日', 'https://www.taipeitimes.com/News/taiwan/archives/2014/11/15/2003604478'],
  'cna-chenchu': ['中央社，2018年4月9日', 'https://www.cna.com.tw/news/aipl/201804090334.aspx'],
  'ey-hsu': ['行政院，2018年4月20日', 'https://www.ey.gov.tw/Page/9277F759E41CCD91/8e0e2b16-c717-4afc-b00a-f2d311f71381'],
  'pts-li': ['公視新聞，2020年7月24日', 'https://news.pts.org.tw/article/488356'],
  'newtalk-li': ['Newtalk新聞，2020年10月13日', 'https://newtalk.tw/news/view/2020-10-13/478767'],
  'pts-primary': ['公視新聞，2026年1月13日', 'https://news.pts.org.tw/article/790373'],
  'focus-2026': ['Focus Taiwan，2026年11月28日', 'https://focustaiwan.tw/politics/202611280013'],
  'storm-2015': ['風傳媒選情分析，2015年9月2日', 'https://www.storm.mg/article/63999'],
  'storm-2015n': ['風傳媒，2015年4月28日', 'https://www.storm.mg/article/47527'],
  'cna-temple': ['中央社，2022年4月24日', 'https://www.cna.com.tw/news/aloc/202204245002.aspx'],
  'pts-2020': ['公視新聞，2020年1月', 'https://news.pts.org.tw/article/462491'],
  'pts-why': ['公視新聞特稿，2022年1月', 'https://news.pts.org.tw/article/562575'],
  'ltn-q': ['自由時報，2021年2月1日', 'https://news.ltn.com.tw/news/politics/breakingnews/3428428'],
  'newtalk-5': ['Newtalk新聞，2021年10月13日（罷免方）', 'https://newtalk.tw/news/view/2021-10-13/650732'],
  'newtalk-def': ['Newtalk新聞，2021年10月13日（陳柏惟回應）', 'https://newtalk.tw/news/view/2021-10-13/650758'],
  'ltn-lin': ['自由時報，2021年12月26日', 'https://news.ltn.com.tw/news/politics/breakingnews/3780695'],
  'pts-land': ['公視新聞，2022年1月（會勘）', 'https://news.pts.org.tw/article/561656'],
  'pts-last': ['公視新聞，2022年1月（選前）', 'https://news.pts.org.tw/article/562182'],
  'pts-2024': ['公視新聞，2024年1月（中二選區）', 'https://news.pts.org.tw/article/676188'],
  'pts-2024b': ['公視新聞，2024年1月（臺中選情）', 'https://news.pts.org.tw/article/676212'],
  'cna-reply': ['中央社，2025年7月31日（理由書與答辯書全文）', 'https://www.cna.com.tw/news/aipl/202507315005.aspx'],
  'bt-2002': ['今周刊，2002年12月5日', 'https://www.businesstoday.com.tw/article/category/183027/post/200212050016/'],
  'hk01': ['香港01，2019年12月', 'https://www.hk01.com/台灣新聞/408778/觀-選-一卷錄音帶一張照片-台灣選舉史上的桃色風波'],
  'tt-krtc': ['Taipei Times，2005年11月7日', 'https://taipeitimes.com/News/taiwan/archives/2005/11/07/2003279103'],
  'tt-2002': ['Taipei Times，2002年10月17日', 'https://taipeitimes.com/News/taiwan/archives/2002/10/17/0000175984'],
  'newtalk-chen': ['Newtalk新聞，2018年1月15日', 'https://newtalk.tw/news/view/2018-01-15/110625'],
  'tt-2007': ['Taipei Times，2007年11月30日', 'https://www.taipeitimes.com/News/taiwan/archives/2007/11/30/2003390471'],
  'newtalk-oct': ['Newtalk新聞選情分析，2010年10月20日', 'https://newtalk.tw/news/view/2010-10-20/9072'],
  'newtalk-deb': ['Newtalk新聞，2010年11月13日', 'https://newtalk.tw/news/view/2010-11-13/9721'],
  'tt-2010': ['Taipei Times，2010年11月28日', 'https://taipeitimes.com/News/taiwan/archives/2010/11/28/2003489629'],
  'tt-culprit': ['Taipei Times，2014年8月20日', 'https://www.taipeitimes.com/News/taiwan/archives/2014/08/20/2003597852'],
  'tt-suing': ['Taipei Times，2014年8月28日', 'https://www.taipeitimes.com/News/taiwan/archives/2014/08/28/2003598459'],
  'storm-2018': ['風傳媒評論，2018年11月', 'https://www.storm.mg/article/644921'],
  'rep-2018': ['報導者，2018年11月', 'https://www.twreporter.org/a/2018-election-kaohsiung-han-kuo-yu'],
  'rep-recall': ['報導者，2020年6月（結果）', 'https://www.twreporter.org/a/kaohsiung-han-kuo-yu-recall-result'],
  'rep-market': ['報導者，2020年6月（六合夜市）', 'https://www.twreporter.org/a/kaohsiung-han-kuo-yu-recall'],
  'ltn-han': ['自由時報，2020年回顧（罷韓）', 'https://news.ltn.com.tw/amp/news/politics/paper/1421798'],
  'ltn-by': ['自由時報，2020年回顧（補選）', 'https://news.ltn.com.tw/amp/news/politics/paper/1422022'],
  'tvbs-2022': ['TVBS新聞，2022年', 'https://news.tvbs.com.tw/politics/1929729'],
  'focus-lai': ['Focus Taiwan，2026年11月28日（更新）', 'https://focustaiwan.tw/politics/202611280019'],
  'lga': ['地方制度法第55至57條', 'https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=A0040003'],
  'r-focus-tc': ['中央社英文新聞，2026年11月28日', 'https://focustaiwan.tw/politics/202611280031'],
  'r-tt-tc': ['台北時報，2026年11月29日', 'https://www.taipeitimes.com/News/taiwan/archives/2026/11/29/2003868582'],
  'r-rep': ['報導者，2026地方選舉結果圖表', 'https://www.twreporter.org/a/data-reporter-2026-local-elections-result-charts'],
  'r-udn-ch': ['聯合新聞網，彰化縣，2026年11月', 'https://udn.com/news/story/125082/9908318'],
  'r-yam-ch': ['蕃新聞，2026年11月28日', 'https://n.yam.com/Article/20261128829935'],
  'r-pts-yl': ['公視新聞網，雲林縣，2026年11月', 'https://news.pts.org.tw/article/837820'],
  'r-udn-yl': ['聯合新聞網，雲林縣，2026年11月', 'https://udn.com/news/story/124652/9908179'],
  'r-udn-hl': ['聯合新聞網，花蓮縣，2026年11月', 'https://udn.com/news/story/124652/9908450'],
  'r-pts-hl2': ['公視新聞網，花蓮縣長選舉驗票，2026年12月4日', 'https://news.pts.org.tw/article/838595'],
  'r-udn-yl2': ['聯合新聞網，雲林縣長選舉驗票，2026年12月2日', 'https://udn.com/news/story/124652/9915186'],
  'r-cna-cert': ['中央社，中選會公告當選名單，2026年12月4日', 'https://www.cna.com.tw/news/aipl/202612040238.aspx'],
  'r-ts-hl': ['太報，花蓮縣，2026年11月', 'https://www.taisounds.com/news/content/73/312686'],
  'r-yh-cy': ['Yahoo新聞，嘉義市，2026年11月', 'https://tw.news.yahoo.com/%E5%BE%9E%E8%AD%B0%E5%93%A1%E5%8A%A9%E7%90%86%E5%88%B0%E5%B8%82%E9%95%B7-%E7%8E%8B%E7%BE%8E%E6%83%A0%E6%8B%BF%E4%B8%8B%E5%98%89%E7%BE%A9%E5%B8%82-121000209.html'],
  'r-kml': ['噶瑪蘭新聞網，宜蘭縣，2026年', 'https://www.kamalan-news.com/political/56/19641'],
  'r-ltn-hc': ['自由時報，新竹縣，2026年', 'https://news.ltn.com.tw/news/HsinchuCounty/breakingnews/5661212'],
  'r-storm-hc': ['風傳媒，小笠原欣幸談新竹縣', 'https://www.storm.mg/article/11187393'],
  'r-yh-ph': ['Yahoo新聞，澎湖縣，2026年11月', 'https://tw.news.yahoo.com/%E6%BE%8E%E6%B9%96%E7%B8%A3-%E7%B6%A0%E5%9C%B0%E8%AE%8A%E8%97%8D%E5%A4%A9-%E4%B8%89%E8%A7%92%E7%9D%A3%E6%93%8D%E4%BD%9C-%E6%A3%84%E4%BF%9D-%E7%99%BC%E9%85%B5-112133582.html'],
  'r-pts-ph': ['公視新聞網，澎湖縣，2026年', 'https://news.pts.org.tw/article/801732'],
  'r-ebc-hc': ['東森新聞，新竹市，2026年11月', 'https://news.ebc.net.tw/news/politics/582950'],
  'r-mir-hc': ['鏡報，新竹市，2026年11月', 'https://www.mirrordaily.news/story/100797'],
  'r-focus-ml': ['中央社英文新聞，苗栗縣，2026年11月28日', 'https://focustaiwan.tw/politics/202611280011'],
  'r-udn-km': ['聯合新聞網，金門縣，2026年11月', 'https://udn.com/news/story/124652/9907823'],
  'r-storm-tp': ['風傳媒，雙北選舉，2026年', 'https://www.storm.mg/article/5579481'],
  'r-bt-ty': ['今周刊，桃園市，2026年11月28日', 'https://www.businesstoday.com.tw/article/category/183027/post/202611280019/'],
  'r-udn-kl': ['聯合新聞網，基隆市，2026年11月', 'https://udn.com/vote2026/story/124652/9908506'],
  'r-yh-kl': ['NOWnews今日新聞，基隆市，2026年11月', 'https://tw.news.yahoo.com/%E8%AC%9D%E5%9C%8B%E6%A8%91%E9%80%A3%E4%BB%BB%E5%9F%BA%E9%9A%86%E5%B8%82%E9%95%B7-%E5%AD%B8%E8%80%85%E6%9B%9D%E5%8B%9D%E9%81%B8%E4%B8%89%E5%A4%A7%E9%97%9C%E9%8D%B5-124255471.html'],
  'r-udn-nt': ['聯合新聞網，南投縣，2026年11月', 'https://udn.com/news/story/124652/9908376'],
  'r-wj-tt': ['世界新聞網，臺東縣，2026年11月', 'https://www.worldjournal.com/wj/story/121218/9909080'],
  'r-udn-lc': ['聯合新聞網，連江縣，2026年11月', 'https://udn.com/news/story/124652/9908436'],
  'r-udn-cy': ['聯合新聞網，嘉義縣，2026年11月', 'https://udn.com/news/story/124652/9908172'],
  'r-udn-pt': ['聯合新聞網，屏東縣，2026年11月', 'https://udn.com/news/story/124652/9908578'],
  'r-tt-tn': ['台北時報，臺南市，2026年11月29日', 'https://www.taipeitimes.com/News/taiwan/archives/2026/11/29/2003868587'],
  'r-shen': ['報導者，沈有忠評2024大選', 'https://www.twreporter.org/a/2024-election-shen-yu-chung-view'],
  'r-nt-tc': ['Newtalk新聞，2024年1月13日', 'https://newtalk.tw/news/view/2024-01-13/905142'],
  'r-pts-tc': ['公視新聞網，中臺灣，2024年1月', 'https://news.pts.org.tw/article/676212'],
  'r-pts-yl24': ['公視新聞網，雲林縣，2024年1月', 'https://news.pts.org.tw/article/676213'],
  'r-pts-ng': ['公視新聞網，內湖南港，2024年1月13日', 'https://news.pts.org.tw/article/676193'],
  'r-tv-ty': ['TVBS新聞，桃園市，2024年1月', 'https://news.tvbs.com.tw/politics/2366714'],
  'r-tv-zw': ['TVBS新聞，中正萬華，2024年1月', 'https://news.tvbs.com.tw/politics/2366679'],
  'r-tv-bq': ['TVBS新聞，板橋，2024年1月', 'https://news.tvbs.com.tw/politics/2366783'],
  'r-tv-tt': ['TVBS新聞，臺東縣，2023年11月', 'https://news.tvbs.com.tw/politics/2315551'],
  'r-tv-yl': ['TVBS新聞，雲林與南投，2024年1月', 'https://news.tvbs.com.tw/politics/2366659'],
  'r-ltn-pt': ['自由時報，屏東縣，2024年1月13日', 'https://news.ltn.com.tw/news/politics/breakingnews/4551190'],
  'r-cna-ml': ['中央社，苗栗縣，2024年1月13日', 'https://www.cna.com.tw/news/aipl/202401130301.aspx']
};
window.TS_STORIES = {
  'ly/taichung-city-2': {
    seat: 'taichung-2', county: '臺中市', title: '臺中市第2選舉區',
    dek: '位於臺中市西側與南側的立委選區。自2008年以來，歷經五次大選、兩次補選與兩次罷免投票。',
    eras: [
      ['2008年以前', '尚無此選區，臺中縣全縣選出多名立委。', ['cec-2004']],
      ['2008–2010年', '臺中縣第2選舉區：五個鄉鎮，加上大里的兩個里。', ['cec-507']],
      ['2010–2019年', '臺中市第2選舉區：範圍相同，名稱改變。', ['cna-merger']],
      ['2020年起', '臺中市第2選舉區，不再包含大里的兩個里。', ['cec-507']]],
    steps: [
      { id: 'before-2008', date: '2004-12-11', type: 'boundary', national: true, scene: { outline: true },
        title: '選區誕生之前', blocks: [
          ['fact', '2004年12月，臺中縣由22名候選人中一併選出11名立委，顏清標是其中之一。', ['cec-2004']],
          ['fact', '其後憲法增修條文規定，自第7屆（2008年）起立委減為113席，其中73席由各選舉區選出。', ['const-4']],
          ['note', '2004年以前的結果不宜與後面相比：當時選民選出的是11人，而非1人。', ['cec-2004', 'const-4']]] },
      { id: 'election-2008', date: '2008-01-12', type: 'election', vote: '2008', scene: { vote: '2008', part: '大里' },
        title: '首次單一選區，勝負懸殊', blocks: [
          ['fact', '顏清標代表無黨團結聯盟，拿下這個新選區。', ['@vote']],
          ['fact', '顏清標從地方政治起家，歷任里長、縣議員、省議員與立委，同時擔任大甲鎮瀾宮董事長，並為地方派系黑派的掌門人。', ['storm-2015', 'cna-temple']],
          ['fact', '民進黨推出劉瑞龍；國小校長李順涼以無黨籍參選，拿下約一成選票。', ['@vote', 'storm-2015']]] },
      { id: 'merger-2010', date: '2010-12-25', type: 'boundary', national: true, scene: { outline: true, part: '大里' },
        title: '名稱改變，範圍不變', blocks: [
          ['fact', '2010年12月25日，臺中與高雄分別與周邊的縣合併。', ['cna-merger']],
          ['fact', '臺中縣第2選舉區成為臺中市第2選舉區，所轄鄉鎮市區不變。', ['@2008', '@2012']]] },
      { id: 'election-2012', date: '2012-01-14', type: 'election', vote: '2012', scene: { vote: '2012', part: '大里' },
        title: '顏清標連任', blocks: [
          ['fact', '顏清標再度勝選，對手僅有民進黨候選人一人。', ['@vote']],
          ['fact', '對手是2008年以無黨籍參選的李順涼，這次由民進黨提名。', ['@vote', '@2008']]], nums: [
          ['calc', '李順涼的得票幾乎是民進黨2008年的兩倍，但投票率由56%升至76%，顏清標也多得35,236票，得票率從59.94%到59.79%，幾乎不變。', ['@2008', '@vote']]] },
      { id: 'disqualified-2012', date: '2012-11-28', type: 'court', scene: { outline: true, part: '大里' },
        title: '判決定讞，席次出缺', blocks: [
          ['fact', '最高法院駁回上訴，顏清標因貪污罪判刑三年六月定讞。他在臺中縣議長任內，將赴酒店消費的費用以公帳核銷。他當天即喪失立委資格。', ['pts-yen', 'ltn-yen']],
          ['note', '補選隨即展開，這是此選區首次沒有顏清標參選的選舉。', ['pts-yen', 'ltn-son']]] },
      { id: 'by-election-2013', date: '2013-01-26', type: 'by', vote: '2013', scene: { vote: '2013', part: '大里' },
        title: '其子以1,138票險勝', blocks: [
          ['fact', '顏清標之子顏寬恒代表國民黨參選，贏得補選。', ['@vote', 'ltn-son']],
          ['calc', '六個行政區中，他在四區落後，靠沙鹿與龍井兩區領先而勝出。', ['@vote']],
          ['fact', '民進黨的陳世凱曾任國會助理與黨職。', ['storm-2015']]], nums: [
          ['calc', '投票率由76%降至49%，流失的多是顏家選票：顏寬恒比父親一年前少52,128票，民進黨只少14,411票。', ['@2012', '@vote']]] },
      { id: 'election-2016', date: '2016-01-16', type: 'election', vote: '2016', scene: { vote: '2016', part: '大里' },
        title: '票源分散', blocks: [
          ['fact', '顏寬恒以未過半的得票連任。以無黨籍參選的紀國棟獲得17,938票，約為勝負差距的三倍。', ['@vote']],
          ['fact', '紀國棟原為國民黨不分區立委，有意爭取本選區提名，但國民黨未辦民調即徵召顏寬恒。2015年7月紀國棟遭開除黨籍，其後以無黨籍參選。', ['storm-2015', 'storm-2015n', '@vote']],
          ['fact', '陳世凱再度代表民進黨參選，此前已在2014年以選區第一高票當選市議員。', ['storm-2015', '@vote']]], nums: [
          ['calc', '顏寬恒在沙鹿、龍井、大肚合計領先7,401票，在烏日與霧峰合計落後991票。', ['@vote']]] },
      { id: 'redrawn-2019', date: '2019', type: 'boundary', scene: { outline: true, part: '大里' },
        title: '兩個里劃出選區', blocks: [
          ['fact', '大里區東湖里、西湖里改劃入第7選舉區，使大里區維持完整。', ['cec-507', 'cec-27254']],
          ['calc', '2016年，兩里選舉人共11,746人，占全選區288,136人的4.1%。比較2020年前後的結果時應留意。', ['@2016']]] },
      { id: 'election-2020', date: '2020-01-11', type: 'election', vote: '2020', scene: { vote: '2020' },
        title: '以5,073票爆冷', blocks: [
          ['fact', '台灣基進的陳柏惟擊敗顏寬恒，並在五個行政區全數領先。', ['@vote']],
          ['fact', '陳柏惟首次在臺中參選，代表小黨台灣基進，對手則是從政約30年的顏家，選前並不被看好。', ['pts-2020']]] },
      { id: 'recall-2021', date: '2021-10-23', type: 'recall', scene: { recall: true },
        manual: { agree: 77899, against: 73433, e: 294976, t: 51.72, src: ['pts-recall', 'newtalk-recall'], towns: { '沙鹿區': { agree: 19922, against: 17670 }, '烏日區': { agree: 15375, against: 16037 }, '大肚區': { agree: 12522, against: 11340 }, '龍井區': { agree: 16337, against: 14873 }, '霧峰區': { agree: 13743, against: 13513 } } },
        title: '罷免通過', blocks: [
          ['fact', '陳柏惟成為首位遭罷免成功的立委，只有烏日區不同意票較多。', ['pts-recall', 'newtalk-recall']],
          ['note', '罷免案須同意票多於不同意票，且同意票達選舉人總數四分之一以上，才算通過。', ['recall-law']],
          ['fact', '罷免由龍井居民楊文元領銜，他自稱無黨無派；成立記者會上有國民黨市議員陪同。', ['ltn-q']],
          ['fact', '楊文元列出五項理由，包括台中火力發電廠政見跳票、替政府政策護航、個性暴躁等。陳柏惟回應，中火並非他所建，質詢內容遭斷章取義，選民可在下次選舉檢驗他。', ['newtalk-5', 'newtalk-def']]], nums: [
          ['calc', '同意票比四分之一門檻多4,155票。同意罷免者77,899人，少於當初投給陳柏惟的112,839人，但出來投不同意票的只有73,433人。', ['pts-recall', 'newtalk-recall', '@2020']]] },
      { id: 'by-election-2022', date: '2022-01-09', type: 'by', scene: { flat: 'DPP' },
        manual: { c: [['林靜儀', 'DPP', 88752, null, 1], ['顏寬恒', 'KMT', 80912, null, 0]], t: 58.26, e: 295985, src: ['storm-by', 'pts-by'] },
        title: '民進黨贏得補選', blocks: [
          ['fact', '林靜儀擊敗兩年前失去席次的顏寬恒。', ['storm-by']],
          ['fact', '選戰焦點是顏家的房產。林靜儀指控顏家占用國有地蓋豪宅；國產署會勘後，認定南屯招待所占用國有地134平方公尺，並移送檢方。', ['ltn-lin', 'pts-land']],
          ['fact', '顏寬恒則批評府院黨動用資源輔選。2024年7月，法院就沙鹿豪宅占用國有地部分判他無罪。', ['pts-last', 'cna-court']]] },
      { id: 'election-2024', date: '2024-01-13', type: 'election', vote: '2024', scene: { vote: '2024' },
        title: '顏寬恒重返立院', blocks: [
          ['fact', '兩人二度對決，顏寬恒擊敗林靜儀，並在五個行政區全數領先。', ['@vote']]], nums: [
          ['calc', '投票率由補選的58%升至75%，顏寬恒多得38,050票，林靜儀多得7,399票。', ['storm-by', '@vote']]] },
      { id: 'recall-2025', date: '2025-08-23', type: 'recall', national: true, scene: { flat: 'KMT' },
        manual: { agree: 54396, against: 98809, e: 307742, t: 50.34, src: ['cec-823'] },
        title: '第二次罷免未過', blocks: [
          ['fact', '顏寬恒保住席次。2025年7月與8月，全臺共31名國民黨立委面臨罷免投票，無一通過。', ['cec-823', 'reporter-823']],
          ['fact', '罷免理由書指他支持癱瘓憲法法庭的修法與《財政收支劃分法》，並參與刪減中央政府總預算約2,075億元。', ['cna-reply']],
          ['fact', '顏寬恒答辯說，財劃法修正後臺中市預計增加262億元，並批評民進黨藉罷免追求完全執政。', ['cna-reply']]], nums: [
          ['calc', '同意票僅占選舉人17.7%，未達25%門檻。54,396票只略高於林靜儀2024年得票的一半。', ['cec-823', '@2024']]] },
      { id: 'court-2026', date: '2026-05-28', type: 'court', scene: { outline: true },
        title: '有罪判決遭撤銷', blocks: [
          ['fact', '顏寬恒因助理費案，一、二審均依貪污罪判刑七年十月。最高法院撤銷該部分判決並發回更審，更審於2026年7月9日首度開庭。', ['cna-court', 'ett-court']],
          ['note', '截至2026年12月3日，我們未查得更審判決。在判決確定前，貪污指控尚未成立。', ['ett-court']]] }
    ]
  },
  'head/kaohsiung-city': {
    seat: 'kaohsiung-mayor', county: '高雄市', title: '高雄市長',
    dek: '同一個職稱，先後代表兩個不同的範圍：2010年以前是11個區的港都，之後是38個區的直轄市。',
    eras: [
      ['1994–2010年', '高雄市：11個區。周邊的高雄縣另外選出縣長。', ['@1994', '@2006']],
      ['2010年起', '高雄市與高雄縣合併：38個區。', ['cna-merger', '@2010']]],
    steps: [
      { id: 'election-1994', date: '1994-12-03', type: 'election', vote: '1994', scene: { vote: '1994' },
        title: '市長改由民選', blocks: [
          ['fact', '這是高雄改制直轄市後首次市長選舉。1990年起擔任官派市長的吳敦義勝選。', ['wiki-1994', 'wiki-wu', '@vote']]] },
      { id: 'election-1998', date: '1998-12-05', type: 'election', vote: '1998', scene: { vote: '1998' },
        title: '高雄首次政黨輪替', blocks: [
          ['fact', '民進黨的謝長廷在近80萬張有效票中，以4,565票擊敗吳敦義。', ['@vote']],
          ['fact', '民進黨籍市議員公布一捲疑似吳敦義與女記者曖昧對話的錄音帶；吳陣營則以抨擊謝長廷人格的影片反擊。', ['hk01', 'bt-2002']],
          ['fact', '錄音帶事後經鑑定遭變造。公布者於2005年判刑確定，距選舉已七年。', ['hk01']]] },
      { id: 'election-2002', date: '2002-12-07', type: 'election', vote: '2002', scene: { vote: '2002' },
        title: '謝長廷連任', blocks: [
          ['fact', '謝長廷在11個區中的10個區領先。', ['@vote']],
          ['fact', '國民黨支持吳敦義的昔日副手黃俊英。國民黨與親民黨協商共推人選破局，前內政部長張博雅與前民進黨主席施明德也以無黨籍參選。', ['tt-2002', 'bt-2002']],
          ['fact', '最後半個月，雙方互揭弊案，施明德不滿而停止所有競選活動。', ['bt-2002']]], nums: [
          ['calc', '謝長廷勝24,838票。張博雅與施明德合計22,229票，即使全數轉投黃俊英，仍不足以翻盤。', ['@vote']]] },
      { id: 'acting-2005', date: '2005-02-01', type: 'office', scene: { outline: 'old' },
        title: '市長北上組閣', blocks: [
          ['fact', '謝長廷離開高雄出任行政院長，陳其邁獲派代理市長，未經選舉。', ['tvbs-2005']],
          ['fact', '陳其邁任職至同年9月。8月21日，興建捷運的泰籍勞工因待遇問題爆發抗爭，揭出非法仲介費與薪資遭剋扣。陳其邁請辭，由葉菊蘭接任。', ['tt-krtc', 'newtalk-chen']],
          ['fact', '勞委會主委陳菊也因同一事件辭職，約15個月後當選高雄市長。', ['tt-krtc', '@2006']]] },
      { id: 'election-2006', date: '2006-12-09', type: 'election', vote: '2006', scene: { vote: '2006' },
        title: '1,114票之差', blocks: [
          ['fact', '民進黨陳菊以1,114票擊敗國民黨黃俊英。黃俊英在陳菊獲公告當選當天提起訴訟。', ['@vote', 'wiki-2006']],
          ['fact', '選前之夜，陳菊陣營召開記者會，指控黃俊英陣營賄選。黃俊英認為遭抹黑，且來不及澄清。', ['tt-2007', 'ltn-2007']]], nums: [
          ['calc', '差距僅0.14個百分點，任何小因素都可能左右結果，無法認定單一原因。', ['@vote']]] },
      { id: 'court-2007', date: '2007-11-16', type: 'recount', scene: { vote: '2006' },
        title: '驗票與兩次判決', blocks: [
          ['fact', '2007年3月全面重新驗票。6月，地方法院以陳菊陣營在選前之夜召開「走路工」記者會、指控黃俊英賄選為由，判決陳菊當選無效。', ['wiki-2006', 'ltn-2007']],
          ['fact', '11月16日，高等法院高雄分院改判當選有效，全案確定，陳菊續任市長。', ['ltn-2007']],
          ['fact', '兩名被控買票者同月獲判無罪。法院認定他們每人發放500元，但屬參加造勢的報酬，而非買票。', ['tt-2007']]] },
      { id: 'split-2010', date: '2010-08-09', type: 'party', scene: { outline: 'both' },
        title: '縣長退黨參選', blocks: [
          ['fact', '民進黨籍高雄縣長楊秋興宣布退黨，參選即將合併的大高雄市長。', ['newtalk-yang']],
          ['fact', '楊秋興先前在民進黨初選中敗給陳菊。', ['newtalk-oct', 'newtalk-yang']]] },
      { id: 'election-2010', date: '2010-11-27', type: 'election', vote: '2010', scene: { vote: '2010' },
        title: '縣市首度合併選舉', blocks: [
          ['fact', '三人競逐中，陳菊得票過半，楊秋興居次。', ['@vote']],
          ['calc', '選舉人數從2006年的114萬增至217萬。此線前後的票數不可直接比較，得票率也僅供參考。', ['@2006', '@2010']],
          ['fact', '9月颱風造成高雄大淹水。陳菊坦承當天曾回官邸休息並睡著，成為對手主攻焦點。', ['newtalk-oct', 'tt-2010']]], nums: [
          ['calc', '楊秋興與黃昭順合計仍比陳菊少86,968票。', ['@vote']]] },
      { id: 'merger-2010', date: '2010-12-25', type: 'boundary', national: true, scene: { outline: 'both' },
        title: '舊選區走入歷史', blocks: [
          ['fact', '2010年12月25日，臺中與高雄分別與周邊的縣合併。', ['cna-merger']],
          ['note', '高雄縣長一職隨縣的裁撤而消失。地圖仍以原名保留其歷次結果。', ['cna-merger']]] },
      { id: 'explosions-2014', date: '2014-07-31', type: 'event', scene: { towns: ['前鎮', '苓雅'] },
        title: '高雄氣爆', blocks: [
          ['fact', '前鎮、苓雅兩區發生氣爆，造成32人死亡、約321人受傷。競選連任的陳菊表示，因忙於重建而較晚展開競選。', ['moj-gas', 'tt-gas']],
          ['fact', '已成為國民黨候選人的楊秋興指陳菊是「禍首」，未及時要求業者停用管線。國民黨市議員控告陳菊，民進黨市議員則控告核准埋管的前市長吳敦義。', ['tt-culprit', 'tt-suing']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', scene: { vote: '2014' },
        title: '大勝昔日盟友', blocks: [
          ['fact', '楊秋興再度參選，此次代表國民黨。陳菊的得票是他的兩倍以上。', ['tt-yang', '@vote']]], nums: [
          ['calc', '四年前楊秋興與國民黨合計734,121票；2014年他代表國民黨，只得450,647票。', ['@2010', '@vote']]] },
      { id: 'acting-2018', date: '2018-04-20', type: 'office', scene: { outline: true },
        title: '市長再度提前離任', blocks: [
          ['fact', '陳菊提前約半年卸任，出任總統府秘書長，由副市長許立明代理市長。', ['cna-chenchu', 'ey-hsu']]] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', scene: { vote: '2018' },
        title: '國民黨時隔20年勝選', blocks: [
          ['fact', '韓國瑜以150,306票擊敗陳其邁，並在38個區中的28個區領先。', ['@vote']],
          ['fact', '韓國瑜是外來者，曾任立委，人稱「菜販」。他說高雄「又老又窮」，喊出「貨出得去，人進得來，高雄發大財」。', ['storm-2018', 'rep-2018', 'rep-market']]], nums: [
          ['calc', '國民黨得票幾乎是2014年的兩倍，民進黨則減少251,061票。', ['@2014', '@vote']]] },
      { id: 'recall-2020', date: '2020-06-06', type: 'recall', vote: '2020r', scene: { vote: '2020r' },
        title: '罷免市長通過', blocks: [
          ['fact', '超過93.9萬人同意罷免韓國瑜，約2.5萬人不同意。', ['@vote']],
          ['calc', '同意票數超過他當選時的892,545票。', ['@vote', '@2018']],
          ['fact', '韓國瑜上任數月即投入總統選舉，2020年1月落敗，在高雄38區中僅贏3區。', ['rep-recall']],
          ['fact', '罷免案領銜人是前高雄氣爆自救會會長陳冠榮。韓國瑜則呼籲支持者不要出來投票。', ['rep-recall', 'ltn-han']]] },
      { id: 'by-election-2020', date: '2020-08-15', type: 'by', vote: '2020b', scene: { vote: '2020b' },
        title: '陳其邁贏得補選', blocks: [
          ['fact', '國民黨候選人李眉蓁在選戰期間遭指碩士論文抄襲，校方於同年10月撤銷其學位。', ['pts-li', 'newtalk-li']],
          ['note', '投票率41.83%，2018年為73.54%。此次七成得票率，不代表比當年五成四得到更多選民支持。', ['@vote', '@2018']]], nums: [
          ['calc', '陳其邁比2018年落選時少70,435票，國民黨少644,067票。', ['@2018', '@vote']]] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', scene: { vote: '2022' },
        title: '陳其邁連任', blocks: [
          ['fact', '陳其邁擊敗國民黨的柯志恩，並在38個區中的33個區領先。', ['@vote']],
          ['fact', '陳其邁以市政成績與台積電等科技大廠進駐為主軸；柯志恩則談道路品質、房價與青年就業。', ['tvbs-2022']]], nums: [
          ['calc', '投票率比2018年低15個百分點。四年間國民黨少362,938票，民進黨多23,908票。', ['@2018', '@vote']]] },
      { id: 'primary-2026', date: '2026-01-13', type: 'party', scene: { outline: true },
        title: '0.6個百分點定初選', blocks: [
          ['fact', '陳其邁不得再連任。賴瑞隆在民進黨初選民調平均獲55.9995%，險勝邱議瑩的55.3807%。', ['focus-2026', 'pts-primary']]] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', scene: { vote: '2026' },
        title: '民進黨守住高雄', blocks: [
          ['fact', '賴瑞隆擊敗二度參選的柯志恩。', ['@vote', 'focus-2026']],
          ['fact', '賴瑞隆主張延續陳其邁的政策：亞洲新灣區、半導體廊帶與捷運擴建。他2016年起任立委，此前曾任市府局長。', ['focus-lai']]], nums: [
          ['calc', '差距比2022年縮小：柯志恩多得141,121票，賴瑞隆只比陳其邁多8,735票，領先幅度由17.94降至7.11個百分點。', ['@2022', '@vote']]] }
    ]
  }
};
