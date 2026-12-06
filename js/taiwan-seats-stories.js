/* 臺灣選區誌: the three seats told in full, and the sources every data file cites.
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
  'r-cna-ml': ['中央社，苗栗縣，2024年1月13日', 'https://www.cna.com.tw/news/aipl/202401130301.aspx'],
  // Taipei mayor story
  'tp-zh94': ['維基百科，1994年臺北市市長選舉', 'https://zh.wikipedia.org/zh-tw/1994%E5%B9%B4%E8%87%BA%E5%8C%97%E5%B8%82%E5%B8%82%E9%95%B7%E9%81%B8%E8%88%89'],
  'tp-tc98': ['Taiwan Communiqué第84期，1998年12月', 'https://taiwandc.org/twcom/84-no1.htm'],
  'tp-bt98': ['今周刊，1998年12月10日', 'https://www.businesstoday.com.tw/article/category/183027/post/199812100008/'],
  'tp-chen': ['維基百科，陳水扁', 'https://en.wikipedia.org/wiki/Chen_Shui-bian'],
  'tp-tt-nari': ['台北時報，2001年10月7日', 'https://www.taipeitimes.com/News/editorials/archives/2001/10/07/0000106095'],
  'tp-tt-sars': ['台北時報，2003年5月26日', 'https://taipeitimes.com/News/taiwan/archives/2003/05/26/2003052700'],
  'tp-tt-soong': ['台北時報，2006年10月18日', 'https://www.taipeitimes.com/News/front/archives/2006/10/18/2003332217'],
  'tp-tt-fund': ['台北時報，2006年11月15日', 'https://www.taipeitimes.com/News/front/archives/2006/11/15/2003336391'],
  'tp-ap06': ['美聯社，2006年12月9日', 'https://taiwandc.org/ap-2006-02.htm'],
  'tp-tt-expo': ['台北時報，2010年8月30日', 'https://www.taipeitimes.com/News/front/archives/2010/08/30/2003481653'],
  'tp-tt-expo2': ['台北時報，2010年9月18日', 'https://www.taipeitimes.com/News/taiwan/archives/2010/09/18/2003483192'],
  'tp-zh-shot': ['維基百科，連勝文槍擊案', 'https://zh.wikipedia.org/zh-tw/%E9%80%A3%E5%8B%9D%E6%96%87%E6%A7%8D%E6%93%8A%E6%A1%88'],
  'tp-tt-10': ['台北時報，2010年11月28日', 'https://www.taipeitimes.com/News/front/archives/2010/11/28/2003489613'],
  'tp-tt-liu': ['台北時報，劉世忠評論，2010年11月30日', 'https://www.taipeitimes.com/News/editorials/archives/2010/11/30/2003489757/2'],
  'tp-tpp': ['維基百科，台灣民眾黨', 'https://zh.wikipedia.org/wiki/%E5%8F%B0%E7%81%A3%E6%B0%91%E7%9C%BE%E9%BB%A8'],
  'tp-zh14': ['維基百科，2014年臺北市長選舉爭議事件', 'https://zh.wikipedia.org/wiki/2014%E5%B9%B4%E8%87%BA%E5%8C%97%E5%B8%82%E9%95%B7%E9%81%B8%E8%88%89%E7%88%AD%E8%AD%B0%E4%BA%8B%E4%BB%B6'],
  'tp-tt-lien': ['台北時報，2014年11月17日', 'https://www.taipeitimes.com/News/front/archives/2014/11/17/2003604616'],
  'tp-tt-chang': ['台北時報，張旭成評論，2014年12月1日', 'https://www.taipeitimes.com/News/editorials/archives/2014/12/01/2003605684'],
  'tp-tt-fam': ['台北時報，2015年8月19日', 'https://www.taipeitimes.com/News/front/archives/2015/08/19/2003625685'],
  'tp-tt-908': ['台北時報，2015年8月22日', 'https://www.taipeitimes.com/News/taiwan/archives/2015/08/22/2003625922'],
  'tp-zh18': ['維基百科，2018年臺北市市長選舉', 'https://zh.wikipedia.org/zh-tw/2018%E5%B9%B4%E8%87%BA%E5%8C%97%E5%B8%82%E5%B8%82%E9%95%B7%E9%81%B8%E8%88%89'],
  'tp-nb18': ['New Bloom雜誌，2018年11月25日', 'https://newbloommag.net/2018/11/25/ko-election-victory/'],
  'tp-zh22': ['維基百科，2022年臺北市市長選舉（民調一覽）', 'https://zh.wikipedia.org/zh-tw/2022%E5%B9%B4%E8%87%BA%E5%8C%97%E5%B8%82%E5%B8%82%E9%95%B7%E9%81%B8%E8%88%89'],
  'tp-zh-chen': ['維基百科，陳時中', 'https://zh.wikipedia.org/wiki/%E9%99%B3%E6%99%82%E4%B8%AD'],
  'tp-zh-ccw': ['維基百科，蔣萬安', 'https://zh.wikipedia.org/wiki/%E8%94%A3%E8%90%AC%E5%AE%89'],
  'tp-tt-22': ['台北時報，2022年11月27日', 'https://www.taipeitimes.com/News/taiwan/archives/2022/11/27/2003789688'],
  'tp-ccw': ['維基百科，蔣萬安', 'https://en.wikipedia.org/wiki/Chiang_Wan-an'],
  'tp-wiki': ['維基百科，2026年臺北市地方選舉（民調一覽）', 'https://en.wikipedia.org/wiki/2026_Taipei_City_local_election'],
  'tp-zhwiki': ['維基百科，2026年臺北市市長選舉', 'https://zh.wikipedia.org/zh-tw/2026%E5%B9%B4%E8%87%BA%E5%8C%97%E5%B8%82%E5%B8%82%E9%95%B7%E9%81%B8%E8%88%89'],
  'tp-gti-r': ['Global Taiwan Institute，2025年8月5日', 'https://globaltaiwan.org/2025/08/results-of-the-july-26-recall-elections/'],
  'tp-gti': ['Global Taiwan Institute，2026年10月30日', 'https://globaltaiwan.org/2026/10/introduction-to-2026-taipei-mayor-election/'],
  'tp-wj-cq': ['世界新聞網，2025年10月28日', 'https://www.worldjournal.com/wj/amp/story/121475/9103218'],
  'tp-cna-atk': ['中央社，2025年12月20日', 'https://www.cna.com.tw/news/asoc/202512200156.aspx'],
  'tp-cna-mrt': ['中央社，2025年12月22日', 'https://www.cna.com.tw/news/asoc/202512220104.aspx'],
  'tp-tvbs-sec': ['TVBS新聞，2025年12月20日', 'https://news.tvbs.com.tw/politics/3077887'],
  'tp-cna-forum': ['中央社，2025年12月28日', 'https://www.cna.com.tw/news/acn/202512280102.aspx'],
  'tp-tvbs-drill': ['TVBS新聞，2025年12月29日', 'https://news.tvbs.com.tw/politics/3085399'],
  'tp-udn-face': ['聯合新聞網，2025年12月30日', 'https://udn.com/news/story/6656/9234938'],
  'tp-pts-nv': ['公視新聞網，2026年9月23日', 'https://news.pts.org.tw/article/828259'],
  'tp-tvbs-0422': ['TVBS新聞，2026年4月22日', 'https://news.tvbs.com.tw/politics/3184009'],
  'tp-udn-nom': ['聯合新聞網，2026年5月13日', 'https://udn.com/news/story/124652/9500285'],
  'tp-udn-yang': ['聯合新聞網，2026年5月14日', 'https://udn.com/news/story/124652/9502234'],
  'tp-tvbs-0527': ['TVBS新聞，2026年5月27日', 'https://news.tvbs.com.tw/politics/3214850'],
  'tp-ltn-0814': ['自由時報，2026年8月14日', 'https://news.ltn.com.tw/news/politics/breakingnews/5539708'],
  'tp-cna-son': ['中央社，2026年9月5日', 'https://cna.com.tw/news/aloc/202609050066.aspx'],
  'tp-tvbs-1008': ['TVBS新聞，2026年10月8日', 'https://news.tvbs.com.tw/politics/4033527'],
  'tp-rep-deb': ['報導者，2026年10月31日', 'https://www.twreporter.org/a/2026-local-elections-taipei-mayoral-televised-debate'],
  'tp-udn-ko': ['聯合新聞網，2026年11月23日', 'https://udn.com/news/story/6656/9895789'],
  'tp-storm': ['風傳媒，2026年11月29日', 'https://www.storm.mg/article/11186074'],
  'tp-hkfp': ['香港自由新聞（法新社），2026年11月29日', 'https://hongkongfp.com/2026/11/29/taipei-mayor-chiang-wan-an-re-elected-in-tight-race-as-he-fends-off-dpp-challenger-puma-shen/']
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
  },
  'head/taipei-city': {
    seat: 'taipei-mayor', county: '臺北市', title: '臺北市長',
    dek: '1994年首次民選以來的歷屆市長選舉結果，以及每次選舉之間影響現任者與挑戰者聲勢的事件。每件事都附上來源對其影響的評估，並標明證據強弱；沒有來源評估的，就直說沒有。',
    impact: true,
    // Head-to-head polls, May to November 2026: [pollster, last fieldwork day, 蔣萬安 %, 沈伯洋 %, source]
    polls: [
      ['新台灣國策智庫', '2026-05-05', 52.9, 29.7, 'tp-wiki'], ['TVBS', '2026-05-26', 58, 30, 'tp-tvbs-0527'],
      ['震傳媒', '2026-06-22', 55.2, 27.5, 'tp-wiki'], ['TPOC台灣議題研究中心', '2026-08-07', 48.4, 33.0, 'tp-ltn-0814'],
      ['信民協會', '2026-09-18', 41.7, 40.5, 'tp-wiki'], ['TVBS', '2026-10-07', 49, 41, 'tp-tvbs-1008'],
      ['信民協會', '2026-10-16', 33.3, 50.3, 'tp-wiki'], ['震傳媒', '2026-10-19', 39.0, 42.8, 'tp-wiki'],
      ['聯合報', '2026-10-25', 41, 45, 'tp-wiki'], ['ETtoday', '2026-10-25', 48.6, 41.1, 'tp-wiki'],
      ['TVBS', '2026-10-31', 46, 42, 'tp-wiki'], ['台灣韜略策進學會', '2026-11-01', 35.3, 52.6, 'tp-wiki'],
      ['ETtoday', '2026-11-01', 52.0, 40.7, 'tp-wiki'], ['ETtoday', '2026-11-03', 50.7, 41.9, 'tp-wiki'],
      ['鋒燦', '2026-11-09', 43, 44.7, 'tp-wiki'], ['新台灣國策智庫', '2026-11-12', 42.2, 46.3, 'tp-wiki'],
      ['台灣勵志協會', '2026-11-13', 42.7, 47.7, 'tp-wiki'], ['信民協會', '2026-11-13', 33.8, 48.6, 'tp-wiki'],
      ['ETtoday', '2026-11-15', 48.1, 42.0, 'tp-wiki'], ['艾普羅', '2026-11-15', 44.1, 37.1, 'tp-wiki'],
      ['TVBS', '2026-11-15', 46, 44, 'tp-wiki']],
    steps: [
      { id: 'dpp-primary-1994', date: '1994-07-18', type: 'party', scene: { outline: true },
        title: '謝長廷退出初選', blocks: [
          ['fact', '民進黨初選分兩階段。謝長廷在7月17日的第一階段黨員投票落後，隔天宣布退出；陳水扁獲得提名，並請謝長廷擔任競選總部主委。', ['tp-zh94']],
          ['fact', '國民黨內一度考慮其他人選，最後由李登輝決定提名官派市長黃大洲。新黨推出趙少康。', ['tp-zh94']]], impact: [] },
      { id: 'election-1994', date: '1994-12-03', type: 'election', vote: '1994', scene: { vote: '1994' },
        title: '首次民選，陳水扁當選', blocks: [
          ['fact', '臺北改制直轄市後首次民選市長。民進黨陳水扁當選，新黨趙少康居次，國民黨黃大洲第三。', ['tp-zh94', '@vote']],
          ['fact', '趙少康以「中華民國保衛戰」為訴求，抨擊李登輝的台獨傾向；陳陣營打出「快樂、希望」的形象。', ['tp-zh94']]], nums: [
          ['calc', '趙少康與黃大洲合計789,523票，比陳水扁多174,433票。', ['@vote']]] },
      { id: 'election-1998', date: '1998-12-05', type: 'election', vote: '1998', scene: { vote: '1998' },
        title: '馬英九擊敗陳水扁', blocks: [
          ['fact', '國民黨馬英九擊敗尋求連任的陳水扁。選戰期間，李登輝總統提出「新台灣人」一詞，把外省籍的馬英九也包括在內。', ['@vote', 'tp-tc98']]], nums: [
          ['calc', '陳水扁的得票與得票率都比1994年高，多得72,982票；但新黨從30%跌至3%，馬英九拿下過半選票。', ['@1994', '@vote']]] },
      { id: 'nari-2001', date: '2001-09-17', type: 'event', scene: { outline: true },
        title: '納莉颱風淹沒臺北', blocks: [
          ['fact', '納莉颱風帶來豪雨，臺北市大淹水。專欄作者批評市府反應遲緩、協調不足。', ['tp-tt-nari']]],
        impact: [
          ['馬英九', 'KMT', 'down', 'view', '台北時報專欄作者嚴震生', '颱風三週後的評論', '馬英九一向被稱為「鐵氟龍市長」，批評沾不上身；但颱風之後，市民對他變得更挑剔。', ['tp-tt-nari']]] },
      { id: 'election-2002', date: '2002-12-07', type: 'election', vote: '2002', scene: { vote: '2002' },
        title: '馬英九連任', blocks: [['fact', '馬英九擊敗民進黨李應元，在12個區全數領先。', ['@vote']]], nums: [
          ['calc', '馬英九比1998年多得106,725票，得票率由51%升至64%。', ['@1998', '@vote']]] },
      { id: 'sars-2003', date: '2003-05-25', type: 'event', scene: { outline: true },
        title: 'SARS與衛生局長下台', blocks: [
          ['fact', 'SARS疫情期間，臺北市衛生局長邱淑媞5月8日首度請辭，馬英九慰留；在議會壓力升高下，馬英九於5月25日宣布接受她辭職。', ['tp-tt-sars']]], impact: [] },
      { id: 'soong-2006', date: '2006-10-17', type: 'party', scene: { outline: true },
        title: '宋楚瑜宣布參選', blocks: [
          ['fact', '親民黨主席宋楚瑜宣布以無黨籍參選臺北市長，與國民黨郝龍斌、民進黨謝長廷競爭。', ['tp-tt-soong']]],
        impact: [
          ['郝龍斌', 'KMT', 'down', 'self', '國民黨主席馬英九；郝龍斌', '宋楚瑜宣布參選當天的回應', '馬英九深切憂慮三名泛藍候選人會分裂票源；郝龍斌呼籲泛藍選民團結。', ['tp-tt-soong']]] },
      { id: 'fund-2006', date: '2006-11-14', type: 'court', scene: { outline: true },
        title: '馬英九特別費案', blocks: [
          ['fact', '選前不到一個月，檢方就市長特別費的使用訊問馬英九四小時。馬英九說，每月34萬元的特別費有一半依規定匯入個人帳戶。', ['tp-tt-fund']]], impact: [] },
      { id: 'election-2006', date: '2006-12-09', type: 'election', vote: '2006', scene: { vote: '2006' },
        title: '郝龍斌當選', blocks: [
          ['fact', '國民黨郝龍斌擊敗民進黨謝長廷；宋楚瑜得票約4%。美聯社指出，選前民調顯示郝龍斌大幅領先。', ['@vote', 'tp-ap06']]], nums: [
          ['calc', '郝龍斌比馬英九2002年少181,017票。謝長廷比李應元多37,058票，得票率由36%升至41%。', ['@2002', '@vote']]] },
      { id: 'expo-2010', date: '2010-08-29', type: 'event', scene: { outline: true },
        title: '花博與新生高架橋弊案', blocks: [
          ['fact', '媒體揭露花博的花卉採購與新生高架橋工程價格偏高。9月13日，郝龍斌批准副市長李永萍辭職。', ['tp-tt-expo', 'tp-tt-expo2']]],
        impact: [
          ['郝龍斌', 'KMT', 'down', 'data', '蘋果日報民調', '8月底調查770名市民', '蘇貞昌45%、郝龍斌43.12%；超過64%的受訪者認為此事會讓郝龍斌失票。同期TVBS民調則是郝龍斌51%、蘇貞昌49%。', ['tp-tt-expo']],
          ['郝龍斌', 'KMT', 'down', 'data', '中國時報民調', '9月中調查', '蘇貞昌支持度41%，領先郝龍斌2個百分點。蘇貞昌自己說，差距仍在誤差範圍內。', ['tp-tt-expo2']],
          ['郝龍斌', 'KMT', 'down', 'self', '郝龍斌', '受訪', '他承認採購問題打擊了他的聲望，「毫無疑問是一場危機」。', ['tp-tt-expo']]] },
      { id: 'shooting-2010', date: '2010-11-26', type: 'event', scene: { outline: true },
        title: '選前一晚，連勝文中槍', blocks: [
          ['fact', '投票前一晚，連戰之子連勝文在永和為新北市議員候選人陳鴻源站台時中槍受傷，一名民眾中彈身亡。槍手原本要射殺的是陳鴻源。', ['tp-zh-shot']],
          ['fact', '民進黨的蘇貞昌事後提起選舉無效之訴，2011年6月30日被臺北地院駁回。', ['tp-zh-shot']]],
        impact: [
          ['郝龍斌', 'KMT', 'up', 'view', '台灣智庫研究員劉世忠', '選後評論', '槍擊案吸引媒體焦點，鼓勵更多泛藍支持者出來投票，尤其在北部。他引述選後一份媒體民調：3%的選民從蘇貞昌轉投郝龍斌。', ['tp-tt-liu']],
          ['郝龍斌', 'KMT', 'up', 'self', '國民黨主席吳伯雄；郝龍斌陣營', '選後談話', '吳伯雄說影響「說沒有不是事實，一定有」；郝營說選前評估只贏五萬票，最後贏了十七萬票。', ['tp-zh-shot']],
          ['蘇貞昌', 'DPP', 'unclear', 'self', '民進黨秘書長吳乃仁', '開票當晚', '現在判斷槍擊案是否影響得票還太早。', ['tp-tt-10']]] },
      { id: 'election-2010', date: '2010-11-27', type: 'election', vote: '2010', scene: { vote: '2010' },
        title: '郝龍斌連任', blocks: [['fact', '郝龍斌擊敗民進黨蘇貞昌。', ['@vote']]], nums: [
          ['calc', '郝龍斌比2006年多得105,780票；蘇貞昌比謝長廷多102,260票。', ['@2006', '@vote']]] },
      { id: 'ko-dpp-2014', date: '2014-06', type: 'party', scene: { outline: true },
        title: '民進黨禮讓柯文哲', blocks: [
          ['fact', '台大醫師柯文哲以無黨籍參選。民進黨比對民調後決定不提名，改為支持他。', ['tp-tpp']],
          ['fact', '國民黨方面，連戰之子連勝文2月宣布參選，以「台北雙核心」為主軸，並贏得黨內初選。', ['tp-zh14']]], impact: [] },
      { id: 'lien-ads-2014', date: '2014-09-19', type: 'poll', scene: { outline: true },
        title: '連勝文的年輕票流失', blocks: [
          ['fact', '9月10日，連勝文推出第一支電視廣告〈如果我很有錢〉，在網路上招致批評。', ['tp-zh14']]],
        impact: [
          ['連勝文', 'KMT', 'down', 'data', 'TVBS民調（經維基百科轉引）', '8月與9月兩次調查', '連勝文在年輕選民中的支持度從41%降至19%。', ['tp-zh14']]] },
      { id: 'lien-chan-2014', date: '2014-11-16', type: 'event', scene: { outline: true },
        title: '連戰罵柯文哲「混蛋」', blocks: [
          ['fact', '連戰在造勢場合罵柯文哲是「混蛋」，又說柯的祖父曾改日本姓。柯文哲回應，自己的父親只是小學老師。', ['tp-tt-lien']]],
        impact: [
          ['連勝文', 'KMT', 'down', 'view', '賓州州立大學榮譽教授張旭成', '選後評論', '連戰與郝柏村對柯文哲的攻擊，引發選民憤怒與強烈反彈。', ['tp-tt-chang']],
          ['連勝文', 'KMT', 'down', 'self', '民進黨發言人黃帝穎', '當天回應', '這番話不太可能幫到他兒子的選情。', ['tp-tt-lien']]] },
      { id: 'election-2014', date: '2014-11-29', type: 'election', vote: '2014', scene: { vote: '2014' },
        title: '柯文哲當選', blocks: [['fact', '無黨籍的柯文哲擊敗國民黨連勝文，民進黨未提名候選人。', ['@vote', 'tp-tpp']]], nums: [
          ['calc', '柯文哲的853,983票，在1994年以來的臺北市長當選人中，僅次於2002年的馬英九。', ['@vote', '@2002']]] },
      { id: 'one-family-2015', date: '2015-08-18', type: 'china', scene: { outline: true },
        title: '柯文哲說「兩岸一家親」', blocks: [
          ['fact', '柯文哲在上海雙城論壇致詞，提到兩岸「一家親」。他說不期待所有政黨接受，但至少可以容忍。', ['tp-tt-fam']]],
        impact: [
          ['柯文哲', 'IND', 'down', 'self', '獨派團體908台灣國運動', '論壇後的記者會', '要求柯文哲道歉：「台灣和中國是敵國，怎麼會是一家？」', ['tp-tt-908']],
          ['柯文哲', 'IND', 'down', 'view', '維基百科條目', '整理2018年選前報導', '2016年民進黨執政後，柯文哲屢屢批評中央政策並提出「兩岸一家親」，引起民進黨不滿，最終決定自推候選人。', ['tp-zh18']]] },
      { id: 'yao-2018', date: '2018-05-30', type: 'party', scene: { outline: true },
        title: '民進黨推出姚文智', blocks: [
          ['fact', '民進黨提名立委姚文智，不再支持柯文哲。國民黨則以初選民調提名丁守中，這是他第五度爭取臺北市長提名。', ['tp-zh18']]], impact: [] },
      { id: 'election-2018', date: '2018-11-24', type: 'election', vote: '2018', scene: { vote: '2018' },
        title: '柯文哲以3,567票連任', blocks: [
          ['calc', '柯文哲以3,567票險勝國民黨丁守中，差距0.25個百分點；姚文智得票17%。', ['@vote']],
          ['fact', '當天同時舉行十項公投，開票一直到隔天凌晨2時36分才結束。丁守中聲請重新計票並提起選舉無效之訴，驗票後差距反而擴大；2019年12月高等法院判他敗訴確定。', ['tp-zh18']]], nums: [
          ['calc', '柯文哲比2014年少273,320票。姚文智的244,342票，是丁柯差距的68倍。', ['@2014', '@vote']]] },
      { id: 'tpp-2019', date: '2019-08-06', type: 'party', scene: { outline: true },
        title: '柯文哲創立民眾黨', blocks: [
          ['fact', '柯文哲成立台灣民眾黨並擔任主席。', ['tp-tpp']]], impact: [] },
      { id: 'covid-2020', date: '2020-01-24', type: 'event', scene: { outline: true },
        title: '陳時中指揮防疫', blocks: [
          ['fact', '衛福部長陳時中出任中央流行疫情指揮中心指揮官，每天主持疫情記者會。', ['tp-zh-chen']]],
        impact: [
          ['陳時中', 'DPP', 'mixed', 'data', 'TVBS民調（假設性對決）', '2020年4月、2020年9月與2022年6月三次調查', '2020年4月陳時中49%、蔣萬安35%；同年9月蔣萬安50%、陳時中37%；2022年6月三人競爭時，陳時中只剩18%，落後黃珊珊的24%與蔣萬安的39%。', ['tp-zh22']]] },
      { id: 'nominations-2022', date: '2022-07-10', type: 'party', scene: { outline: true },
        title: '三強對決成形', blocks: [
          ['fact', '國民黨5月提名立委蔣萬安；民進黨7月10日提名陳時中，他7天後辭去衛福部長。8月28日，副市長黃珊珊以無黨籍參選，獲民眾黨支持。', ['tp-zh22', 'tp-zh-chen']]], impact: [] },
      { id: 'pride-2022', date: '2022-10-29', type: 'event', scene: { outline: true },
        title: '同志遊行缺席', blocks: [
          ['fact', '陳時中與黃珊珊出席臺灣同志遊行，蔣萬安沒有出席，被批評「假挺同」。他回應行程早已排定，立場沒有改變。', ['tp-zh-ccw']]], impact: [] },
      { id: 'election-2022', date: '2022-11-26', type: 'election', vote: '2022', scene: { vote: '2022' },
        title: '蔣萬安當選', blocks: [
          ['fact', '國民黨蔣萬安在12名候選人中勝出，擊敗民進黨陳時中，以及民眾黨支持、以無黨籍參選的黃珊珊。', ['@vote', 'tp-ccw']],
          ['fact', '他在12月25日就任，時年43歲，是臺北最年輕的市長。', ['tp-ccw']]], nums: [
          ['calc', '蔣萬安得票未過半。陳時中與黃珊珊合計776,699票，比蔣萬安多201,109票。', ['@vote']]] },
      { id: 'recall-2025', date: '2025-07-26', type: 'recall', national: true, scene: { outline: true },
        title: '大罷免全數未通過', blocks: [
          ['fact', '全臺24名國民黨立委面臨罷免投票，無一通過，其中包括臺北市的立委。8月23日的第二波罷免也全數未過。', ['tp-gti-r', 'reporter-823']],
          ['fact', '沈伯洋當時是民進黨不分區立委，公開力挺大罷免。', ['tp-tvbs-0422']]],
        impact: [
          ['民進黨', 'DPP', 'down', 'view', 'Global Taiwan Institute的Ben Levine', '投票後分析，引用台灣民意基金會5至7月的民調', '「反共護台」的訴求沒有打動選民；支持罷免的民意只有約四成。結果顯示民眾希望賴總統與在野黨主導的立法院合作。', ['tp-gti-r']],
          ['國民黨', 'KMT', 'up', 'view', 'Global Taiwan Institute的Abby Fu與Karyn Kao', '一年後的選前分析', '罷免失敗重挫民進黨士氣，連帶提升了國民黨的聲勢。', ['tp-gti']],
          ['沈伯洋', 'DPP', 'down', 'view', 'TVBS記者引述民進黨內人士', '2026年4月報導', '黨內擔心他力挺大罷免的鮮明形象，負面效應會外溢到新北市等地的選情。', ['tp-tvbs-0422']]] },
      { id: 'china-case-2025', date: '2025-10-28', type: 'china', scene: { outline: true },
        title: '重慶公安對沈伯洋立案', blocks: [
          ['fact', '重慶市公安局以涉嫌「分裂國家」為由，對沈伯洋立案偵查，指他透過黑熊學院從事分裂活動。國台辦早在2024年10月已將他列入「台獨頑固分子」清單。', ['tp-wj-cq']],
          ['fact', '沈伯洋回應：「台灣人沒在怕。」', ['tp-wj-cq']],
          ['note', '這時他還沒有表態參選臺北市長。', ['tp-tvbs-0422']]], impact: [] },
      { id: 'attack-2025', date: '2025-12-19', type: 'event', scene: { towns: ['中正', '中山'], label: '橘色：台北車站所在的中正區，及中山站所在的中山區。' },
        title: '北車與中山站隨機攻擊', blocks: [
          ['fact', '27歲的張文在台北車站與中山站一帶隨機攻擊路人，包括他本人在內共4人死亡、15人送醫。', ['tp-cna-atk']],
          ['fact', '蔣萬安宣布加強台北車站、中山站、西門與信義商圈的臨檢，演唱會必要時設置安檢門。', ['tp-tvbs-sec']],
          ['fact', '事發後第一個上班日，北捷的乘車數沒有減少，車站可見更多巡邏警力。', ['tp-cna-mrt']]], impact: [] },
      { id: 'forum-2025', date: '2025-12-28', type: 'china', scene: { outline: true },
        title: '雙城論壇，隔天軍演', blocks: [
          ['fact', '蔣萬安赴上海出席雙城論壇，致詞希望台海「和平繁榮」，兩市簽署兩項合作備忘錄，他當天即返臺。', ['tp-cna-forum']],
          ['fact', '論壇結束隔天，解放軍宣布「正義使命-2025」軍演。陸委會批評北京一面交流、一面威嚇，是「兩手策略」。蔣萬安也表示譴責。', ['tp-tvbs-drill', 'tp-udn-face']]],
        impact: [
          ['蔣萬安', 'KMT', 'mixed', 'self', '民進黨立委；民進黨立委王世堅', '軍演後的公開發言', '多位民進黨立委嘲諷蔣萬安「被打臉」；同黨的王世堅則認為他這次「做的剛剛好」。', ['tp-udn-face']],
          ['蔣萬安', 'KMT', 'down', 'self', '沈伯洋', '2026年10月電視辯論', '沈伯洋在辯論中舉出論壇隔天就有軍演，質疑蔣萬安的善意沒有換到回報。', ['tp-rep-deb']]] },
      { id: 'nvidia-2026', date: '2026-02', type: 'policy', scene: { towns: ['北投', '士林'], label: '橘色：北投士林科技園區所在的兩區。' },
        title: '輝達落腳北士科', blocks: [
          ['fact', '市府與輝達簽約，在北投士林科技園區設立臺灣總部：地上權50年，權利金122億元，預計投資逾400億元。', ['tp-ccw']],
          ['fact', '同年1月，市府宣布公私立國中小學生全面免費營養午餐，8月開學起實施。', ['tp-ccw']]],
        impact: [
          ['蔣萬安', 'KMT', 'up', 'self', '蔣萬安', '電視辯論', '他在辯論中以輝達總部進駐作為主要政績。', ['tp-rep-deb']],
          ['蔣萬安', 'KMT', 'mixed', 'self', '沈伯洋；在地居民代表', '2026年9月的公民討論會', '居民擔心交通回堵；沈伯洋說北士科周邊的基礎設施與人才培育都要提前布局。蔣萬安回應公車接駁與捷運規劃都在進行。', ['tp-pts-nv']]] },
      { id: 'emerge-2026', date: '2026-04-22', type: 'party', scene: { outline: true },
        title: '民進黨找人', blocks: [
          ['fact', '民進黨勸不動行政院副院長鄭麗君參選，沈伯洋浮上檯面。', ['tp-tvbs-0422']]],
        impact: [
          ['沈伯洋', 'DPP', 'mixed', 'view', 'TVBS記者引述民進黨人士', '選前分析', '黨內有人擔心他「仇恨值高」，拖累其他縣市；地方人士則認為推出他能「牽制」蔣萬安，讓蔣無法全力為他人輔選。', ['tp-tvbs-0422']]] },
      { id: 'nominated-2026', date: '2026-05-13', type: 'party', scene: { outline: true },
        title: '民進黨徵召沈伯洋', blocks: [
          ['fact', '民進黨正式徵召沈伯洋參選。兼任黨主席的賴清德總統稱他是臺北市長的「不二人選」。', ['tp-udn-nom']]],
        impact: [
          ['沈伯洋', 'DPP', 'down', 'data', 'TVBS民調', '5月21至26日調查', '蔣萬安58%、沈伯洋30%。20多歲選民有六成支持蔣萬安，中立選民57%比14%；沈伯洋只在中山大同一個立委選區領先。', ['tp-tvbs-0527']],
          ['沈伯洋', 'DPP', 'down', 'view', 'Global Taiwan Institute', '選前分析', '他參選時，外界普遍視為「沒有勝算的一戰」。', ['tp-gti']],
          ['沈伯洋', 'DPP', 'down', 'self', '前國民黨發言人楊智伃', '臉書發文', '她列舉沈伯洋推動大罷免等爭議，認為他可能拿不到民進黨在臺北約35%的基本盤。', ['tp-udn-yang']]] },
      { id: 'unknown-2026', date: '2026-08-14', type: 'poll', scene: { outline: true },
        title: '近半數不知他參選', blocks: [
          ['fact', '國民黨7月22日正式提名蔣萬安競選連任。', ['tp-ccw']]],
        impact: [
          ['沈伯洋', 'DPP', 'down', 'data', 'TPOC台灣議題研究中心民調', '8月5至7日調查', '46.6%的受訪者不知道沈伯洋要參選；蔣萬安48.4%、沈伯洋33.0%。沈陣營說會勤走拜票，提高能見度。', ['tp-ltn-0814']]] },
      { id: 'son-2026', date: '2026-09-04', type: 'event', scene: { outline: true },
        title: '蔣萬安長子赴美爭議', blocks: [
          ['fact', '媒體報導國教署曾向臺北市教育局詢問蔣萬安長子赴美交換的身分問題，教育部否認曾展開調查。蔣萬安以「圍蔣救賴」回應。', ['tp-cna-son']],
          ['fact', '沈伯洋說，外界關注的是程序與利益衝突，不是針對小孩。', ['tp-cna-son']]], impact: [] },
      { id: 'tsai-2026', date: '2026-10-04', type: 'china', scene: { outline: true },
        title: '蔡康永現身沈伯洋競總', blocks: [
          ['fact', '主持人蔡康永出席沈伯洋競選總部成立活動，隨即遭中國網友圍攻；與他合作的中國車廠零跑與《時尚芭莎》中國版撤下相關內容，國台辦也發言批評。10月26日，蔡康永發表聲明，表示不支持台獨。', ['tp-gti']]],
        impact: [
          ['沈伯洋', 'DPP', 'unclear', 'view', 'Global Taiwan Institute', '選前分析', '此事讓許多選民想起2016年的周子瑜事件，當時許多人相信那件事改變了部分選民的投票行為；但這次是否影響選票「仍有待觀察」。', ['tp-gti']]] },
      { id: 'swing-2026', date: '2026-10-08', type: 'poll', scene: { outline: true },
        title: '差距從28點縮到8點', blocks: [
          ['fact', '蔣萬安提出遷移松山機場、改建為AI科技園區的構想，沈伯洋批評。', ['tp-ccw']],
          ['fact', '10月19日，蔣萬安宣布由臺中市長盧秀燕擔任競選總部主委。', ['tp-ccw']],
          ['note', '「洋流」原是藍營揶揄沈伯洋支持者的說法，後來成為沈陣營自己的口號。', ['tp-zhwiki']]],
        impact: [
          ['沈伯洋', 'DPP', 'up', 'data', 'TVBS民調', '10月3日至7日調查，與同一家5月的調查相比', '蔣萬安49%、沈伯洋41%，差距由5月的28個百分點縮小為8個百分點。', ['tp-tvbs-1008']],
          ['沈伯洋', 'DPP', 'up', 'data', '信民協會、震傳媒、聯合報民調', '10月中下旬調查', '三家民調首度出現沈伯洋領先，幅度約4到17個百分點；同期TVBS與ETtoday則仍是蔣萬安領先。各家差異很大，見上方民調圖。', ['tp-wiki']]] },
      { id: 'debate-2026', date: '2026-10-31', type: 'debate', scene: { outline: true },
        title: '唯一一場電視辯論', blocks: [
          ['fact', '兩人互批對方「對市政不熟」、「雙重標準」。蔣萬安以輝達、大巨蛋與都更成果為主軸；沈伯洋質疑松山機場遷移，並提出三項百日承諾。', ['tp-rep-deb']],
          ['fact', '辯論當晚TVBS民調：蔣萬安46%、沈伯洋42%。', ['tp-wiki']]],
        impact: [
          ['蔣萬安', 'KMT', 'up', 'view', '台北大學教授劉嘉薇', '辯論後評論', '蔣萬安表現較好，有現任者的架勢；沈伯洋的「暖男」形象略受損。', ['tp-rep-deb']],
          ['蔣萬安', 'KMT', 'down', 'view', '中正大學教授蔡榮祥', '辯論後評論', '蔣萬安攻勢強但照稿念，結尾又向中間選民喊話，與攻擊策略矛盾，算是「相對失敗」；沈伯洋顯得緊張，但「你來當立委，我來當市長」一句奏效。', ['tp-rep-deb']]] },
      { id: 'final-polls-2026', date: '2026-11-16', type: 'poll', scene: { outline: true },
        title: '封關民調南轅北轍', blocks: [
          ['fact', '法定民調發布期限前，各家結果差距極大：信民協會沈伯洋領先14.8個百分點，ETtoday則是蔣萬安領先6.1個百分點，TVBS蔣萬安領先2個百分點。', ['tp-wiki']],
          ['note', '同一週的民調相差超過20個百分點，遠大於各家公布的抽樣誤差，差異應來自調查與加權方法的不同。', ['tp-wiki']]], impact: [] },
      { id: 'ko-2026', date: '2026-11-21', type: 'party', scene: { outline: true },
        title: '柯文哲與蔣萬安同台', blocks: [
          ['fact', '民眾黨在市府前廣場造勢，蔣萬安上台致詞，與前市長柯文哲同台。民眾黨沒有推出市長候選人。', ['tp-ccw', 'tp-udn-ko', '@2026']],
          ['fact', '柯文哲事後說，同台是順其自然，並反問：「難道真的要讓民進黨立委沈伯洋擔任台北市長嗎？」', ['tp-udn-ko']]],
        impact: [
          ['蔣萬安', 'KMT', 'up', 'view', '台北大學教授劉嘉薇', '10月底辯論後評論', '民眾黨選民當時還沒有明顯轉向國民黨，所以蔣萬安在辯論結尾特別感謝柯文哲，爭取這群人。', ['tp-rep-deb']]] },
      { id: 'election-2026', date: '2026-11-28', type: 'election', vote: '2026', scene: { vote: '2026' },
        title: '蔣萬安連任', blocks: [
          ['fact', '蔣萬安得票過半，在12個區中的10區領先；沈伯洋只贏大同與士林。沈伯洋在投票結束後不到四小時即承認落敗。', ['@vote', 'tp-hkfp']],
          ['calc', '沈伯洋得票率45.69%，在民進黨歷屆臺北市長候選人中僅次於1998年的陳水扁。', ['@vote', '@1998']],
          ['calc', '多數封關前民調顯示沈伯洋領先或差距在4點內，實際結果是蔣萬安勝8.05個百分點。', ['tp-wiki', '@vote']]], nums: [
          ['calc', '投票率由67.7%升至72.14%。蔣萬安比2022年多206,075票；沈伯洋比陳時中多230,028票，但少於陳時中與黃珊珊2022年的合計。', ['@2022', '@vote']]] }
    ]
  }
};
