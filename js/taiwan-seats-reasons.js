/* 臺灣選區誌: why a side won or lost, as given by a source for that contest. Every entry was read at its source.
   Key: level/year/seat key (js/taiwan-seats-results.js), or seat/step id for the two full stories. pres/year/* = the whole country; pres/year/<county> adds that county's own causes, shown before the national ones.
   facts: background that no source gives as a cause.   [text, [source ids]]
   why:   causes only.   [side, grade, who says so, on what basis, text, [source ids]]
     side   W = the winning side, L = the losing side, X = another candidate (president only)
     grade  data = polls, surveys or vote data that test the cause
            view = the opinion of an analyst or the press
            self = what a candidate or party says about itself or a rival
   Never grade higher than the source supports. Vote arithmetic shows how votes moved, not why: it is never 'data'.
   An entry with facts but no why means the sources listed were read and gave no cause. */
(function () {
  'use strict';
  var S = window.TS_SOURCES;
  Object.assign(S, {
    'r-ltn-yl': ['自由時報，2026年11月30日', 'https://news.ltn.com.tw/news/politics/paper/1780504'],
    's-batto': ['Nathan Batto，《選舉研究》28卷2期，2021年', 'https://jestw.nccu.edu.tw/uploads/paper/tw/The%20Impact%20of%20Han%20Kuo-yu%E2%80%99s%20Populist%20Rhetoric%20in%20the%202018%20Kaohsiung%20Mayoral%20Election.pdf'],
    's-wulin': ['吳親恩、林奕孜，《選舉研究》20卷2期，2013年', 'https://jestw.nccu.edu.tw/uploads/paper/tw/%E5%85%A9%E5%B2%B8%E7%B6%93%E8%B2%BF%E9%96%8B%E6%94%BE%E3%80%81%E8%AA%8D%E5%90%8C%E8%88%87%E6%8A%95%E7%A5%A8%E9%81%B8%E6%93%87%EF%BC%9A2008%E5%B9%B4%E8%88%872012%E5%B9%B4%E7%B8%BD%E7%B5%B1%E9%81%B8%E8%88%89%E7%9A%84%E5%88%86%E6%9E%90.pdf'],
    's-wuliao': ['吳介民、廖美，〈China’s influence on Taiwan’s elections〉，2021年', 'https://www.ios.sinica.edu.tw/people/personal/wujiehmin/Wu%20Jieh-min%20and%20Liao%20Mei_2021_China%27s%20influence%20on%20Taiwan%27s%20elections%20The%20impact%20of%20the%201992%20Consensus%20on%20presidential.pdf'],
    's-huang': ['Kai-Ping Huang，Asian Journal for Public Opinion Research，2023年', 'https://www.koreascience.or.kr/article/JAKO202331749330869.pdf'],
    's-wilson': ['Gang Lin，威爾遜中心，2000年3月', 'https://www.wilsoncenter.org/article/kmt-split-handed-chen-the-presidential-victory'],
    's-osu': ['Christopher A. Reed，Origins，2008年', 'https://origins.osu.edu/article/taiwans-2008-elections-new-direction-other-china'],
    's-rigger': ['Shelley Rigger，布魯金斯研究院，2024年2月', 'https://www.brookings.edu/articles/taiwans-2024-elections-everyones-a-winner-and-a-loser/'],
    's-apf': ['Yves Tiberghien、Chung-min Tsai，加拿大亞太基金會，2024年1月', 'https://asiapacific.ca/publication/taiwan-elections-2024-process-outcomes-implications-analysis'],
    's-ltn-hc': ['自由時報，2024年1月14日', 'https://news.ltn.com.tw/news/politics/breakingnews/4552440'],
    's-rep-24': ['報導者，〈35張圖表，帶你看2024大選關鍵結果〉，2024年1月15日', 'https://www.twreporter.org/a/2024-election-results-chart'],
    's-rep-ind': ['報導者，〈深入部落現場，看原住民鐵票倉如何煉成〉，2023年8月20日', 'https://www.twreporter.org/a/indigenous-iron-vote-relationship'],
    's-pts-km': ['公視新聞網，2023年10月6日', 'https://news.pts.org.tw/article/660684'],
    's-cfr': ['美國外交關係協會，2020年1月', 'https://www.cfr.org/blog/tsai-ing-wens-victory-few-initial-notes']
  });
  var TALK = '選後談話';

  window.TS_REASONS = {
    // ---------- President: causes for the whole country, shown in every county under their own heading ----------
    'pres/2000/*': { why: [
      ['L', 'view', '學者Gang Lin', '赴臺觀選後的分析', '國民黨分裂，連戰與宋楚瑜分別參選；黑金問題也使選民不信任國民黨。', ['s-wilson']]] },
    'pres/2004/*': { why: [
      ['W', 'view', '學者Frank Muyard', '期刊選後分析', '陳水扁的主張吸引1975年後出生的年輕選民，也有部分原本支持國民黨的選民轉向他。', ['p-cp04']]] },
    'pres/2008/*': { why: [
      ['W', 'data', '學者吳親恩、林奕孜', '選後面訪調查TEDS2008P，統計模型控制政黨認同與統獨立場', '認為開放兩岸經貿會使臺灣經濟變好的人，較可能投給馬英九；這項看法的影響大於對過去一年經濟好壞的評價。對主張獨立的選民則不顯著。調查呈現關聯，無法證明單向因果。', ['s-wulin']],
      ['L', 'view', '美國國會研究處', '選後報告', '現任總統陳水扁的施政評價不佳、民進黨的貪腐案，以及偏重獨立議題，拖累謝長廷。', ['p-crs08']],
      ['L', 'view', '歷史學者Christopher A. Reed', '選後文章', '陳水扁任內的紀錄、貪腐與經濟疲弱不利民進黨。', ['s-osu']]] },
    'pres/2012/*': { why: [
      ['W', 'data', '學者吳介民、廖美', '中研院選後調查（China Impact Survey），統計模型控制政黨偏好等因素', '支持「九二共識」的人明顯較可能投給馬英九，關聯強度僅次於政黨偏好。調查呈現關聯，無法證明單向因果。', ['s-wuliao']],
      ['W', 'data', '學者吳親恩、林奕孜', '選後面訪調查TEDS2012，統計模型控制政黨認同與統獨立場', '認為簽訂ECFA後臺灣整體經濟變好的人，較可能投給馬英九。對泛綠與主張獨立的選民則不顯著。', ['s-wulin']]] },
    'pres/2016/*': { why: [
      ['L', 'data', '學者吳介民、廖美', '中研院選後調查（China Impact Survey），與2012年同一模型比較', '「九二共識」對投票的影響比2012年大幅減弱，國民黨失去上次的助力。作者歸因於太陽花運動，這部分是解讀，調查本身未檢驗。', ['s-wuliao']],
      ['W', 'view', '學者川島真', '選後評論', '蔡英文領導民進黨多年表現穩定，並以維持現狀處理兩岸議題。', ['p-np16']],
      ['L', 'view', '學者川島真', '選後評論', '馬英九政績不佳，國民黨選戰又屢有失誤。', ['p-np16']]] },
    'pres/2020/*': { why: [
      ['W', 'data', '臺大學者Kai-Ping Huang', '選後面訪調查TEDS，1,680份，依政黨支持者分組的統計模型', '無政黨傾向者與國民黨支持者中，越肯定蔡英文能力的人越可能投給她；越肯定韓國瑜能力的人越不會。作者認為，治理能力的影響被低估，反中情緒則被高估。', ['s-huang']],
      ['W', 'view', '羅伊研究所、美國外交關係協會的評論', '選後評論', '香港反送中與「一國兩制」引發的憂慮，加上對手較弱，有利蔡英文。這與上一項研究的重點不同。', ['p-lo20', 's-cfr']]] },
    'pres/2024/*': { why: [
      ['L', 'view', '學者Shelley Rigger', '選後評論，作者表示仍待民調釐清', '柯文哲的支持者求變且對民進黨疲乏，其中許多人原本可能投給侯友宜。', ['s-rigger']],
      ['L', 'view', '學者Yves Tiberghien、Chung-min Tsai', '選後評論', '國民黨未能爭取年輕與未決定的選民，也未能說服民眾黨支持者策略性投票。', ['s-apf']]] },

    // County causes for 2024: only what a source says about that county
    'pres/2024/新竹縣': { why: [
      ['X', 'self', '民眾黨新竹縣黨部副主委、縣議員林碩彥', '選後受訪，個人分析', '柯文哲在新竹縣得票35.6%，原因是：他的個人魅力與新竹同鄉關係；黨籍公職與志工長期在竹北、新豐經營，這兩地柯文哲得票最高；竹北、竹東移入許多科技業年輕家庭，容易認同他的訴求。', ['s-ltn-hc']],
      ['X', 'view', '自由時報引述未具名的地方人士', '選後評論', '新竹縣約七成人口住在傳統客家鄉鎮，柯文哲的個人魅力在這些地方難以轉為選票。', ['s-ltn-hc']]] },
    'pres/2024/臺北市': { facts: [['賴清德與侯友宜在臺北市只差641票。', ['s-rep-24']]], why: [
      ['X', 'view', '報導者記者簡毅慧、柯皓翔', '選後開票資料分析', '柯文哲曾任兩屆臺北市長，這次在臺北市得票率降至23.8%。報導認為他在藍綠夾殺下，沒有在任何一區領先。', ['s-rep-24']]] },
    'pres/2024/花蓮縣': { why: [['W', 'view', '報導者記者嚴文廷，及淡江大學學者包正豪', '部落實地採訪；包正豪2015年的原住民投票研究', '原住民部落投票重人情與選民服務，多過政黨顏色；部落的基層民代多屬泛藍，國民黨長期在地經營。包正豪認為，族人支持國民黨是因為受到照顧，而不是出於政黨認同。此文寫於2024年選前，談的是部落的一般情形，沒有專門分析這次結果。', ['s-rep-ind']]] },
    'pres/2024/臺東縣': { why: [['W', 'view', '報導者記者嚴文廷，及淡江大學學者包正豪', '部落實地採訪；包正豪2015年的原住民投票研究', '原住民部落投票重人情與選民服務，多過政黨顏色；部落的基層民代多屬泛藍，國民黨長期在地經營。包正豪認為，族人支持國民黨是因為受到照顧，而不是出於政黨認同。此文寫於2024年選前，談的是部落的一般情形，沒有專門分析這次結果。', ['s-rep-ind']]] },
    'pres/2024/金門縣': { facts: [['選前公視在金門採訪，受訪居民多表示感受不到兩岸緊張，並期待金廈大橋帶來的經濟效益；侯友宜主張金廈大橋公投，柯文哲提出「金門和平試驗區」。這是選前的態度報導，沒有說明投票結果。', ['s-pts-km']]], why: [] },

    // ---------- Mayors and magistrates ----------
    'head/2001/臺北市': { why: [
      ['W', 'view', '社會學者瞿海源', '選後評論，引用多次市政滿意度民調', '約七成市民滿意馬英九的市政表現，使他從一開始就幾乎篤定當選。作者也提醒，滿意度不必然轉為選票。', ['p-tt-ma']],
      ['L', 'view', '《基督科學箴言報》採訪的觀察者', '選前報導', '李應元訴諸省籍對立，似乎適得其反。', ['p-csm-ma']]] },

    'head/2026/臺中市': { facts: [
      ['盧秀燕2022年贏得全市29區，但已任滿兩屆。她擔任臺北市長選戰的主委，最後一週才回到臺中。', ['r-rep', 'r-focus-tc']]], why: [
      ['W', 'self', '當選人何欣純', TALK, '結果反映市民想要改變。', ['r-focus-tc']],
      ['L', 'self', '落選人江啟臣', TALK, '自己努力不夠。', ['r-tt-tc']]] },
    'head/2026/彰化縣': { why: [
      ['L', 'view', '聯合報', '選舉快評', '國民黨提名紛爭不斷，未經初選即徵召魏平政，起步晚了約半年；地方派系與縣長王惠美態度保留。', ['r-udn-ch']],
      ['W', 'view', '聯合報', '選舉快評', '陳素月長期經營地方，並有中央支持與沈伯洋的聲勢外溢。', ['r-udn-ch']],
      ['W', 'self', '當選人陳素月', TALK, '多年的基層服務獲得肯定。', ['r-yam-ch']],
      ['L', 'self', '落選人魏平政', TALK, '自己努力不夠。', ['r-yam-ch']],
      ['L', 'self', '落選人邱建富', TALK, '沒有政黨奧援。', ['r-yam-ch']]] },
    'head/2026/雲林縣': { facts: [
      ['此結果仍有爭議。張嘉郡先自行宣布當選，後聲請驗票，並指出無效票逾8,000張。', ['r-pts-yl', 'r-udn-yl']],
      ['兩人差距173票，約為有效票的千分之0.48，低於可聲請重新計票的千分之3。張嘉郡已向法院聲請重新計票。', ['r-udn-yl2']],
      ['中選會於12月4日依原計票結果公告劉建國當選。法院重新計票仍未完成，結果可能變動。', ['r-cna-cert']]], why: [
      ['W', 'view', '自由時報', '記者特稿', '總統賴清德擔任劉建國競選總部主委，五度到雲林輔選。', ['r-ltn-yl']],
      ['L', 'view', '自由時報', '記者特稿', '斗六市長選舉使藍營分裂，農會動員不如以往，支持者又以為穩贏。', ['r-ltn-yl']],
      ['L', 'view', '自由時報', '記者特稿', '民進黨未在虎尾、土庫提名鎮長，兩地同額競選，投票意願降低，藍營在票倉流失選票。', ['r-ltn-yl']]] },
    'head/2026/花蓮縣': { facts: [
      ['此結果仍有爭議，落選一方已要求驗票。三名候選人都出自藍營。', ['r-udn-hl']],
      ['張峻以357票之差落敗，聲請重新計票。花蓮地方法院12月4日開始清點近17萬張選票，依法應於20天內完成。', ['r-pts-hl2']],
      ['中選會同日依原計票結果公告游淑貞當選；重新計票結果可能改變此結果。', ['r-cna-cert']]], why: [
      ['L', 'view', '聯合報、太報', '選後分析', '反對傅崐萁家族的力量未能整合，魏嘉賢分走張峻需要的選票。', ['r-udn-hl', 'r-ts-hl']],
      ['W', 'view', '聯合報、太報', '選後分析，說明為何贏得驚險', '傅家的支持未完全轉移給游淑貞，加上她本身的爭議，原本穩固的選情變得接近。', ['r-ts-hl', 'r-udn-hl']]] },
    'head/2026/嘉義市': { facts: [
      ['黃敏惠任滿兩屆。國、眾兩黨在此首度為市長選舉合辦初選，由民眾黨張啓楷出線。', ['r-yh-cy']]], why: [
      ['L', 'self', '落選人張啓楷', TALK, '難以追上王美惠22年的地方經營。', ['r-yh-cy']]] },
    'head/2026/宜蘭縣': { facts: [
      ['民進黨票數增加、國民黨減少，八個鄉鎮市翻轉。當地報導提醒，這不代表選民直接由一黨轉投另一黨。', ['r-kml']]], why: [] },
    'head/2026/新竹縣': { facts: [
      ['全縣人口最多的竹北市，約三分之二選票投給鄭朝方。', ['r-ltn-hc']]], why: [
      ['W', 'view', '政治學者小笠原欣幸', '選後分析', '鄭朝方的竹北市長政績，以及淡化政黨色彩的選法。', ['r-storm-hc']],
      ['L', 'view', '政治學者小笠原欣幸', '選後分析', '國民黨初選留下裂痕，藍白在竹北的合作破局。', ['r-storm-hc']]] },
    'head/2026/澎湖縣': { facts: [
      ['縣長陳光復2026年初跌倒重傷，由妻子吳淑瑾代為參選。', ['r-pts-ph', 'r-yh-ph']]], why: [
      ['W', 'view', 'Yahoo新聞', '選後報導', '三方競爭下，國民黨呼籲集中選票給陳振中，「棄保」奏效。', ['r-yh-ph']],
      ['L', 'view', 'Yahoo新聞', '選後報導', '吳淑瑾未能完全承接丈夫的現任優勢。', ['r-yh-ph']]] },
    'head/2026/新竹市': { facts: [
      ['高虹安2024年因助理費案退出民眾黨，這次以無黨籍競選連任，國、眾兩黨都支持她，未另推人選。', ['r-ebc-hc', 'r-mir-hc']]], why: [
      ['W', 'view', '鏡報', '選後報導', '脫離國民黨參選的何志勇影響極小，未明顯分走選票；藍白合作也擋下民進黨沈伯洋的聲勢外溢。', ['r-mir-hc']],
      ['W', 'self', '當選人高虹安', TALK, '感謝國、眾兩黨支持，表示沒有兩黨會更艱難。', ['r-ebc-hc']],
      ['L', 'self', '落選人莊競程', TALK, '自己努力不夠。', ['r-ebc-hc']]] },
    'head/2026/苗栗縣': { facts: [
      ['鍾東錦2022年在國民黨初選失利後以無黨籍參選。他回到黨內後，以政績與滿意度調查競選連任，並任用民眾黨人士為副縣長。', ['r-focus-ml']]], why: [] },
    'head/2026/金門縣': { why: [
      ['W', 'self', '國民黨籍前縣長楊鎮浯', TALK, '黨中央、地方黨部與民代合作，加上宗親與基層支持，以及陳玉珍多年的服務。', ['r-udn-km']]] },
    'head/2026/臺北市': { why: [
      ['W', 'view', '風傳媒', '選後評論，由票數推論', '國民黨的勝差小於民眾黨的議員總得票，而民眾黨未推市長人選；評論據此認為民眾黨支持者對勝負很有份量。票數本身無法證明他們投給誰。', ['r-storm-tp']]] },
    'head/2026/新北市': { facts: [
      ['侯友宜已任滿兩屆。', ['r-storm-tp']]], why: [
      ['W', 'view', '風傳媒', '選後評論，由票數推論', '國民黨的勝差小於民眾黨的議員總得票，而民眾黨未推市長人選；評論據此認為民眾黨支持者對勝負很有份量。票數本身無法證明他們投給誰。', ['r-storm-tp']]] },
    'head/2026/桃園市': { why: [
      ['W', 'view', '今周刊', '選後報導', '張善政採低強度選戰、不參加辯論，使選情冷卻，民進黨沈伯洋的聲勢未能影響桃園。', ['r-bt-ty']],
      ['W', 'self', '當選人張善政', TALK, '結果是對市政團隊四年表現的肯定。', ['r-bt-ty']]] },
    'head/2026/基隆市': { why: [
      ['W', 'view', '文化大學教授莊伯仲', '選後受訪分析', '謝國樑2024年挺過罷免，基隆又長期藍大於綠；施政與捷運動工打動選民，藍白共同執政也打下基礎。', ['r-yh-kl']],
      ['W', 'view', '聯合報', '選後觀察', '守住藍白基本盤與年長選民，157位里長中有131位支持他。', ['r-udn-kl']]] },
    'head/2026/南投縣': { why: [
      ['W', 'view', '聯合報', '選舉快評', '許淑華的政績（包括清償債務與長者福利）、組織實力，以及藍白團結。', ['r-udn-nt']],
      ['L', 'view', '聯合報', '選舉快評', '温世政的地方連結較弱。', ['r-udn-nt']]] },
    'head/2026/臺東縣': { why: [
      ['W', 'view', '世界新聞網採訪的地方人士', '選後報導', '組織穩固，前縣長黃健庭與卸任縣長饒慶鈴力挺，並守住原住民選票。', ['r-wj-tt']],
      ['W', 'view', '世界新聞網採訪的地方人士', '選後報導', '對手就農路開發等案的攻擊，反而凝聚支持者。', ['r-wj-tt']]] },
    'head/2026/連江縣': { facts: [
      ['兩人在2022年已交手過。', ['r-udn-lc']]], why: [
      ['W', 'view', '聯合報引述的地方看法', '選後報導', '王忠銘有現任優勢、民生政見與政策延續性，幾乎所有地方公職人員都支持他。', ['r-udn-lc']]] },
    'head/2026/嘉義縣': { facts: [
      ['無黨籍的吳品叡整合藍營與無黨籍力量，得票率高於國民黨2022年的表現。', ['r-udn-cy']]], why: [] },
    'head/2026/屏東縣': { facts: [
      ['2022年，民進黨初選激烈加上大環境不利，周春米險勝。', ['r-udn-pt']]], why: [
      ['W', 'view', '聯合報', '選後分析', '周春米的政績、黨的組織，以及中央與地方合作。', ['r-udn-pt']],
      ['L', 'view', '聯合報', '選後分析', '蘇清泉受2024年家族醫院火災（9人死亡）與爭議言論所累；國民黨在屏東也缺乏縣長人才。', ['r-udn-pt']]] },
    'head/2026/臺南市': { facts: [
      ['陳亭妃在民進黨初選中小勝，落敗的林俊憲隨後支持她。', ['r-tt-tn']]], why: [] },

    // ---------- Legislature, 13 January 2024 ----------
    'ly/2024/66000-4': { facts: [['廖偉翔從未參選過，對手從政26年。', ['r-nt-tc']]], why: [
      ['W', 'view', 'Newtalk', '選後分析', '市長盧秀燕全力輔選，民眾黨柯文哲也在最後階段拍攝推薦影片。', ['r-nt-tc']],
      ['W', 'view', '政治學者沈有忠', '選後受訪分析', '臺中外來人口多，與立委連結較淡，因此較受短期因素影響。', ['r-shen']]] },
    'ly/2024/66000-5': { why: [
      ['W', 'view', '政治學者沈有忠', '選後受訪分析', '黃健豪與市長盧秀燕緊密合作；此區正是她過去的立委選區。', ['r-shen']]] },
    'ly/2024/66000-6': { why: [
      ['W', 'view', '政治學者沈有忠', '選後受訪分析', '羅廷瑋與市長盧秀燕緊密合作。', ['r-shen']],
      ['W', 'view', 'Newtalk', '選後分析', '民眾黨柯文哲拍攝推薦影片，有助爭取民眾黨選民。', ['r-nt-tc']]] },
    'ly/2024/68000-1': { why: [
      ['W', 'view', '政治學者沈有忠', '選後受訪分析，談桃園整體', '桃園本來就偏藍，2020年民進黨的斬獲來自蔡英文連任的氣勢；市長張善政也輔選有功。', ['r-shen']],
      ['L', 'self', '落選人鄭運鵬', TALK, '大環境對民進黨非常不利。', ['r-tv-ty']]] },
    'ly/2024/68000-2': { why: [
      ['W', 'view', '政治學者沈有忠', '選後受訪分析，談桃園整體', '桃園本來就偏藍，2020年民進黨的斬獲來自蔡英文連任的氣勢。', ['r-shen']]] },
    'ly/2024/68000-6': { why: [
      ['W', 'view', '政治學者沈有忠', '選後受訪分析，談桃園整體', '桃園本來就偏藍，2020年民進黨的斬獲來自蔡英文連任的氣勢。', ['r-shen']]] },
    'ly/2024/63000-4': { facts: [['與民進黨立場相近的台灣基進吳欣岱也參選。', ['r-pts-ng']]], why: [
      ['L', 'self', '落選人高嘉瑜', TALK, '當地藍大於綠，必須團結才能守住；問題在自己未能團結綠營支持者。', ['r-pts-ng']]] },
    'ly/2024/63000-5': { facts: [['林昶佐未競選連任。', ['r-tv-zw']]], why: [
      ['L', 'view', 'TVBS新聞', '選後報導', '藍營呼籲集中選票給鍾小平，「棄保」操作失利，求變的選票由他與于美人分散。', ['r-tv-zw']],
      ['L', 'self', '落選人鍾小平', TALK, '在野若整合成一對一就會贏。', ['r-tv-zw']]] },
    'ly/2024/65000-7': { why: [
      ['W', 'self', '當選人葉元之', TALK, '認真問政，加上黨內前輩助選。', ['r-tv-bq']]] },
    'ly/2024/10005-1': { facts: [['陳超明因收賄案一審判刑遭國民黨停權，改以無黨籍參選。', ['r-cna-ml']]], why: [
      ['W', 'view', '中央社採訪的在地選民', '選後報導', '他勤跑基層；縣長鍾東錦主持競選總部，是鞏固藍營票源的關鍵。', ['r-cna-ml']]] },
    'ly/2024/10007-3': { why: [
      ['W', 'view', 'TVBS新聞', '選後報導', '謝衣鳳在國會與地方都有基礎，並有強大的家族政治力量。', ['r-tv-yl']],
      ['L', 'self', '落選人吳音寧', TALK, '面對的是金權政治與三代從政的家族。', ['r-tv-yl']]] },
    'ly/2024/10008-1': { why: [
      ['W', 'self', '當選人馬文君', TALK, '選戰中受到的攻擊凝聚了更多支持者。', ['r-tv-yl']]] },
    'ly/2024/10008-2': { facts: [['民進黨蔡培慧在2023年3月補選中拿下這個偏藍選區。', ['r-tv-yl']]], why: [
      ['W', 'view', '公視新聞', '選後報導', '縣長許淑華助選有助游顥奪回此席。', ['r-pts-tc']]] },
    'ly/2024/10009-1': { facts: [['這是蘇治芬首次落敗。', ['r-tv-yl']]], why: [
      ['W', 'view', '公視新聞', '選後報導', '丁學忠時任虎尾鎮長，在虎尾大贏9,000多票，並有張榮味家族支持，是勝選關鍵。', ['r-pts-yl24']],
      ['L', 'self', '民進黨雲林縣黨部主委', TALK, '藍白在總統選舉未合作，在雲林立委選舉卻實際合作。', ['r-pts-yl24']],
      ['W', 'view', '政治學者沈有忠', '選後受訪分析', '國民黨候選人爭取民眾黨選票的做法奏效。', ['r-shen']]] },
    'ly/2024/10013-2': { facts: [
      ['蘇震清因索賄案受「排黑條款」限制無法競選連任，改由兒子蘇孟淳以無黨籍參選。曾任縣府民政處長的徐富癸為民進黨贏得此席。', ['r-ltn-pt']]], why: [] },
    'ly/2024/10014-1': { facts: [
      ['現任立委劉櫂豪在民進黨初選輸給賴坤成，隨後退黨以無黨籍參選。藍營同樣有前縣府官員退黨參選。', ['r-tv-tt']]], why: [] },

    // ---------- Full story: Taichung City 2 ----------
    'taichung-2/election-2008': { facts: [['國民黨未提名，禮讓顏清標。', ['storm-2015']]], why: [
      ['L', 'view', '風傳媒', '2015年的選情分析，回顧2008年', '民進黨遇上重量級對手，又受中央執政拖累。', ['storm-2015']]] },
    'taichung-2/election-2012': { facts: [['國民黨再度禮讓顏清標。', ['storm-2015']]], why: [] },
    'taichung-2/by-election-2013': { facts: [['顏清標無法替兒子助選。', ['storm-2015']]], why: [
      ['W', 'view', '風傳媒', '2015年的選情分析，回顧2013年', '顏家的地方實力讓顏寬恒驚險過關。', ['storm-2015']]] },
    'taichung-2/election-2016': { facts: [['沙鹿、龍井、大肚是顏家重要票源；烏日、霧峰外來人口較多，較不受派系影響。', ['pts-why']]], why: [] },
    'taichung-2/election-2020': { facts: [['民進黨未提名，禮讓陳柏惟。', ['pts-why']]], why: [
      ['W', 'view', '學者張峻豪等人（公視新聞）', '選後受訪分析', '香港反送中後的反中情緒，以及對國民黨總統候選人韓國瑜的反感。', ['pts-2020', 'pts-why']],
      ['W', 'view', '公視新聞', '選後報導', '陳柏惟靠網路宣傳與勤走基層吸引年輕選民。', ['pts-2020']]] },
    'taichung-2/recall-2021': { why: [] },
    'taichung-2/by-election-2022': { why: [
      ['L', 'view', '政治學者張峻豪', '選後受訪分析', '選民是討厭顏家，而非支持林靜儀。', ['pts-why']],
      ['W', 'view', '政治學者王業立', '選後受訪分析', '民進黨全黨動員、拉高為政黨對決，國民黨輔選消極；外來年輕人口移入也使派系動員式微。', ['pts-why']]] },
    'taichung-2/election-2024': { why: [
      ['W', 'view', '公視新聞、政治學者沈有忠', '選後報導與受訪分析，談臺中整體', '市長盧秀燕輔選，以及爭取民眾黨選票的做法。', ['pts-2024b', 'r-shen']],
      ['W', 'self', '當選人顏寬恒', TALK, '落選後仍持續耕耘地方。', ['pts-2024']],
      ['L', 'self', '落選人林靜儀', TALK, '自己努力不夠。', ['pts-2024']]] },
    'taichung-2/recall-2025': { why: [] },

    // ---------- Full story: mayor of Kaohsiung ----------
    'kaohsiung-mayor/election-1994': { facts: [['吳敦義參選時已主政四年。', ['wiki-wu']]], why: [] },
    'kaohsiung-mayor/election-1998': { why: [
      ['L', 'view', '香港01', '2019年的回顧報導', '錄音帶被視為吳敦義落敗的關鍵因素之一。', ['hk01']],
      ['L', 'view', 'Taipei Times引述的分析人士', '2005年報導', '選民認為吳敦義建設不足，捷運在他任內延宕。', ['tt-krtc']]] },
    'kaohsiung-mayor/election-2002': { facts: [['《今周刊》選前認為，李登輝與陳水扁同台後謝長廷聲勢趨穩。這是選前判斷，不是對結果的解釋。', ['bt-2002']]], why: [] },
    'kaohsiung-mayor/election-2006': { why: [
      ['L', 'self', '落選人黃俊英', '法庭主張，未獲確定判決支持', '選前之夜的賄選指控使他落敗。', ['tt-2007', 'ltn-2007']]] },
    'kaohsiung-mayor/election-2010': { facts: [['楊秋興與黃昭順合計仍少於陳菊，所以票源分裂本身不能解釋陳菊勝選。', ['@vote']]], why: [
      ['L', 'data', 'Newtalk新聞', '選前多份民調的支持者結構', '楊秋興的支持者以藍營為多，他未能如預期分走綠營選票。', ['newtalk-oct']]] },
    'kaohsiung-mayor/election-2014': { facts: [['陳菊以投入災後重建為訴求，楊秋興則追究她的氣爆責任。', ['tt-gas', 'tt-culprit']]], why: [] },
    'kaohsiung-mayor/election-2018': { why: [
      ['W', 'data', '中研院學者Nathan Batto', '選後面訪調查TEDS，925人的統計模型，控制政黨認同、國族認同與對韓國瑜的好感', '不滿高雄經濟發展、擔憂青年外流的人，較可能投給韓國瑜，藍綠與中立選民皆然。', ['s-batto']],
      ['W', 'data', '中研院學者Nathan Batto', '同一份調查', '認為韓國瑜最了解民眾需要、最值得信任的人，也較可能投給他。調查呈現關聯，作者提醒部分因素的因果方向不明。', ['s-batto']],
      ['L', 'view', '風傳媒、《報導者》', '選後評論', '民進黨執政20年，薪資與就業仍落後；年金改革與勞基法修法使中央政府流失支持。', ['storm-2018', 'rep-2018']],
      ['W', 'view', '風傳媒', '選後評論', '韓國瑜的草根語言打動基層；8月豪雨後上千個坑洞也成為具體例證。', ['storm-2018']]] },
    'kaohsiung-mayor/recall-2020': { why: [
      ['W', 'self', '罷免方與受訪的夜市攤商', '選後談話與《報導者》訪談', '韓國瑜當選後即投入總統選舉、荒廢市政，攤商的期待落空。', ['rep-recall', 'rep-market']],
      ['L', 'self', '遭罷免的韓國瑜', TALK, '民進黨政府動用中央力量全力攻擊他。', ['rep-recall']]] },
    'kaohsiung-mayor/by-election-2020': { why: [
      ['L', 'self', '藍營人士', '自由時報年度回顧引述', '論文風波打亂選戰節奏。', ['ltn-by']]] },
    'kaohsiung-mayor/election-2022': { facts: [['柯志恩備戰僅約四個月。', ['tvbs-2022']]], why: [] },
    'kaohsiung-mayor/election-2026': { facts: [['賴瑞隆選前在多數民調領先，結果大致符合預期。', ['focus-lai']]], why: [
      ['W', 'self', '當選人賴瑞隆', TALK, '陳其邁的市政成績讓選民有信心。', ['focus-lai']]] }
  };
})();
