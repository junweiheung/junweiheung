/* Western Jin timeline data, 265-318, in English and Simplified Chinese.
   The backbone is the annals of the Book of Jin (《晋书》: 武帝纪, 惠帝纪, 孝怀帝纪, 孝愍帝纪, 元帝纪), with the
   biographies of the princes (八王传), the empresses, and the "records" (载记) of Liu Yuan and Shi Le.
   Same shape as js/three-kingdoms-data.js: each step has id/y (year), yr (label), era (reign title),
   own (province changes from the step before), nm (faction renames), zh/en {t: title, x: text} and, where a
   well-known line exists, q (a quotation: s = source, c = original, en = translation).
   The Book of Jin was compiled in the 640s, over three centuries later, and is hostile to some of these people
   (Jia Nanfeng above all); the cards say "the Book of Jin says" where that matters. */
window.WJ_DATA = {
  steps: [
    { id: '265', y: 265, yr: '265', era: '咸熙二年 / 泰始元年',
      own: { liang: 'jin', yong: 'jin', sili: 'jin', bingN: 'jin', bingS: 'jin', ji: 'jin', you: 'jin', liaodong: 'jin', qing: 'jin', yan: 'jin', xu: 'jin', yu: 'jin', huainan: 'jin', jingN: 'jin', hanzhong: 'jin', yi: 'jin', jiaozhi: 'jin', jingS: 'wu', jiangdong: 'wu', jiao: 'wu' },
      zh: { t: '司马炎代魏', x: '265年八月，晋王司马昭去世，儿子司马炎继位。十二月，魏帝曹奂把帝位“禅让”给他，晋朝建立，定都洛阳。这是司马懿249年政变后、一家三代经营了十六年的结果。司马炎吸取曹魏宗室孤弱、被权臣篡夺的教训，一口气把二十七位叔伯兄弟封为王。北方和蜀地已归晋，只有长江以南的吴国还在。' },
      en: { t: 'Sima Yan takes the throne', x: 'In the eighth month of 265 Sima Zhao, King of Jin, dies and his son Sima Yan succeeds him. In the twelfth month the last Wei emperor, Cao Huan, “yields” the throne to him. Jin is founded, with its capital at Luoyang: the end of sixteen years of work by three generations of the Sima since Sima Yi’s coup in 249. Wei fell because its own princes were powerless, so Sima Yan does the opposite and makes twenty-seven of his uncles, brothers and cousins kings. The north and Shu are already Jin’s; only Wu, south of the Yangtze, remains.' },
      q: { s: '《三国志·陈留王奂纪》', c: '天禄永终，历数在晋。', en: '“Heaven’s mandate has run its course; the succession now lies with Jin.”' } },

    { id: '268', y: 268, yr: '266–268', era: '泰始二年至四年',
      own: {},
      zh: { t: '泰始律', x: '新朝着手立制度。268年正月，晋朝颁行重新修订的法典，史称《泰始律》，比汉律简明得多，是此后数百年中国法律的范本。同年，晋武帝亲耕籍田，下诏劝课农桑。' },
      en: { t: 'A new law code', x: 'The new dynasty sets about building its institutions. In the first month of 268 it issues a revised code of laws, the Taishi code, much shorter and clearer than the Han laws it replaces; it becomes the model for Chinese law for centuries. The same year the emperor ploughs the sacred field himself and orders officials to encourage farming.' } },

    { id: '270', y: 270, yr: '270', era: '泰始六年',
      own: { liang: 'tufa' },
      zh: { t: '秃发树机能起兵', x: '西北连年旱灾，河西的鲜卑首领秃发树机能起兵反晋。六月，他在万斛堆击杀秦州刺史胡烈；次年又杀凉州刺史牵弘。此后近十年，凉州与朝廷的联系几乎断绝。' },
      en: { t: 'Tufa Shujineng rises', x: 'After years of drought in the north-west, the Xianbei chief Tufa Shujineng rises against Jin. In the sixth month he kills Hu Lie, Inspector of Qin province, and the next year Qian Hong, Inspector of Liang. For almost a decade Liang province, the corridor to Central Asia, is all but cut off from the court.' } },

    { id: '271', y: 271, yr: '271', era: '泰始七年 / 建衡三年（吴）',
      own: { jiaozhi: 'wu' },
      zh: { t: '吴收复交阯', x: '吴将陶璜等攻破交阯，九真、日南重归吴国。同年，蜀汉后主刘禅在洛阳去世。' },
      en: { t: 'Wu takes back Jiaozhi', x: 'Wu’s general Tao Huang retakes Jiaozhi in the far south, and Jiuzhen and Rinan return to Wu with it. In Luoyang, Liu Shan, the last ruler of Shu, dies.' } },

    { id: '272', y: 272, yr: '272', era: '泰始八年 / 凤皇元年（吴）',
      own: {},
      zh: { t: '太子娶贾南风', x: '二月，太子司马衷娶开国功臣贾充之女贾南风为妃。太子资质平庸，朝中早有疑虑，晋武帝本想为他娶卫瓘之女，经杨皇后和荀勖等人劝说才改主意。同年在长江中游，吴国西陵督步阐降晋，陆抗围城，攻破西陵，诛杀步阐。' },
      en: { t: 'The crown prince marries Jia Nanfeng', x: 'In the second month the crown prince, Sima Zhong, marries Jia Nanfeng, daughter of the founding minister Jia Chong. The prince is slow-witted and the court already has doubts about him; the emperor had wanted Wei Guan’s daughter for him, but Empress Yang and the minister Xun Xu talk him round. On the middle Yangtze the same year, Wu’s commander at Xiling, Bu Chan, goes over to Jin; Lu Kang besieges and takes the city and kills him.' },
      q: { s: '《晋书·惠贾皇后传》', c: '卫公女有五可，贾公女有五不可。卫家种贤而多子，美而长白；贾家种妒而少子，丑而短黑。', en: 'Emperor Wu, as the Book of Jin reports him: “Lord Wei’s daughter has five merits and Lord Jia’s five faults. The Wei stock is worthy and has many sons, fair, tall and pale; the Jia stock is jealous and has few sons, plain, short and dark.”' } },

    { id: '278', y: 278, yr: '274–278', era: '泰始十年至咸宁四年',
      own: {},
      zh: { t: '羊祜的伐吴之策', x: '274年，吴国名将陆抗去世。镇守荆州的羊祜上疏，主张从长江上游的梁、益二州造船，水陆并进，一举灭吴；王濬奉命在蜀地建造大船。278年十一月羊祜去世，杜预接替。同年，有太医献上一件用野鸡头毛织成的华美裘衣，晋武帝下令当殿烧掉，以示节俭。' },
      en: { t: 'Yang Hu’s plan for Wu', x: 'In 274 Lu Kang, Wu’s best general, dies. Yang Hu, Jin’s commander in Jing, proposes building fleets upstream in Liang and Yi and attacking down the Yangtze by water and land at once; Wang Jun is set to building great ships in Shu. Yang Hu dies in the eleventh month of 278 and Du Yu takes his place. The same year a court physician presents the emperor with a coat woven from pheasant-head feathers, and he has it burned in front of the hall as a lesson in frugality.' } },

    { id: '280', y: 280, yr: '279–280', era: '咸宁五年 / 太康元年',
      own: { liang: 'jin', jingS: 'jin', jiangdong: 'jin', jiao: 'jin', jiaozhi: 'jin' },
      zh: { t: '灭吴，天下一统', x: '279年十二月，马隆击杀秃发树机能，凉州平定。同月，晋军分六路伐吴；王濬的楼船从蜀地顺江而下，280年三月直抵建业，吴主孙皓投降。自184年黄巾起义以来近百年的分裂结束。群臣祝贺时，晋武帝举杯流泪，说这是已故羊祜的功劳。' },
      en: { t: 'Wu falls: China is one again', x: 'In the twelfth month of 279 Ma Long kills Tufa Shujineng and Liang is won back. The same month Jin attacks Wu on six fronts; Wang Jun’s fleet of tower ships sails down the Yangtze from Shu and reaches Jianye in the third month of 280, and Sun Hao, Wu’s last ruler, surrenders. Nearly a century of division since the Yellow Turbans is over. When the court offers its congratulations, the emperor raises his cup in tears and gives the credit to the dead Yang Hu.' },
      q: { s: '《晋书·羊祜传》', c: '帝执爵流涕曰：“此羊太傅之功也。”', en: 'The emperor held his cup and wept: “This is Grand Tutor Yang’s achievement.”' } },

    { id: '282', y: 282, yr: '280–282', era: '太康元年至三年',
      own: {},
      zh: { t: '太康年间', x: '统一后，朝廷颁行占田制与户调式，按户收取绢绵；又裁撤州郡兵，规定大郡只留武吏百人，小郡五十人。280年统计全国户二百四十五万，口一千六百一十六万。宫中收纳了孙皓的五千名宫女，晋武帝渐渐怠于政事。豪门竞相斗富：石崇与晋武帝的舅舅王恺比阔，皇帝赐给王恺一株二尺高的珊瑚树，石崇当场用铁如意把它打碎，再取出六七株三四尺高的赔给他。282年，晋武帝问司隶校尉刘毅自己可比汉朝哪位皇帝，刘毅答：桓帝、灵帝。' },
      en: { t: 'The Taikang years', x: 'With the country united, the court brings in a new land-allotment system and a household tax paid in silk and floss, and disbands the provincial armies: a large commandery may keep a hundred armed men, a small one fifty. The registers of 280 count 2.46 million households and 16.16 million people. Five thousand of Sun Hao’s palace women are taken into the emperor’s palace, and he grows idle. The rich compete openly: when Shi Chong vies in luxury with the emperor’s uncle Wang Kai, the emperor gives Wang Kai a coral tree two feet tall; Shi Chong smashes it with an iron sceptre and replaces it with six or seven of three and four feet. In 282 the emperor asks his censor Liu Yi which Han emperor he resembles. Huan and Ling, Liu Yi answers, the two who sold offices.' },
      q: { s: '《晋书·刘毅传》', c: '桓灵卖官，钱入官库；陛下卖官，钱入私门。以此言之，殆不如也。', en: '“Huan and Ling sold offices, but the money went into the state treasury. Your Majesty sells offices, and the money goes into private hands. By that measure, you fall short of them.”' } },

    { id: '283', y: 283, yr: '283', era: '太康四年',
      own: {},
      zh: { t: '齐王攸之死', x: '朝中许多人认为，晋武帝的同母弟、齐王司马攸比太子更适合继承大业。晋武帝和外戚杨氏视他为威胁，282年底下令他离京就国。群臣力谏无效，司马攸愤恨发病，283年三月呕血而死，年三十六。太子的地位从此再无挑战者。' },
      en: { t: 'The death of the Prince of Qi', x: 'Many at court think the emperor’s full brother, Sima You, Prince of Qi, would make a far better heir than the crown prince. The emperor and his wife’s Yang family see him as a threat, and at the end of 282 he is ordered out of the capital to his fief. The ministers protest in vain. Sick with anger, Sima You dies vomiting blood in the third month of 283, aged thirty-six. No one is left to challenge the slow-witted crown prince.' } },

    { id: '289', y: 289, yr: '284–289', era: '太康五年至十年',
      own: {},
      zh: { t: '诸王出镇', x: '晋武帝晚年多病，权力渐归皇后之父杨骏。289年十一月，他把儿子们派往各战略要地：楚王司马玮镇荆州，淮南王司马允镇扬州，秦王司马柬镇关中，并让宗室诸王都督地方军事，带兵出镇。州郡兵已经裁撤，各地真正的兵权于是落到诸王手中。同年，辽东的鲜卑首领慕容廆归附晋朝。' },
      en: { t: 'The princes take command', x: 'Often ill in his last years, the emperor lets power drift to Yang Jun, his empress’s father. In the eleventh month of 289 he sends his sons out to the key regions with armies: the Prince of Chu to Jing, the Prince of Huainan to Yang, the Prince of Qin to Guanzhong, and other princes of the family to command provinces. The provincial armies have been disbanded, so the princes now hold most of the real military power outside the capital. The same year the Xianbei chief Murong Hui of Liaodong submits to Jin.' } },

    { id: '290', y: 290, yr: '290', era: '太熙元年 / 永熙元年',
      own: {},
      zh: { t: '晋武帝驾崩', x: '四月，晋武帝在洛阳去世，年五十五。杨骏篡改遗诏，独揽辅政大权，排斥宗室汝南王司马亮。太子司马衷即位，就是晋惠帝；贾南风成为皇后。' },
      en: { t: 'Emperor Wu dies', x: 'In the fourth month Sima Yan dies at Luoyang, aged fifty-five. Yang Jun alters the dying emperor’s instructions to make himself sole regent, shutting out Sima Liang, the senior prince of the family. The crown prince takes the throne as Emperor Hui, and Jia Nanfeng becomes empress.' } },

    { id: '291', y: 291, yr: '291', era: '永平元年 / 元康元年',
      own: {},
      zh: { t: '贾后夺权：八王之乱开始', x: '三月，贾后联合楚王司马玮，诬杨骏谋反，发兵诛杀杨骏及其党羽数千人，废黜杨太后。汝南王司马亮与元老卫瓘入朝辅政。六月，贾后又让司马玮持诏杀死司马亮和卫瓘，随即以矫诏之罪处死司马玮。一年之内，两位亲王被杀，贾后独揽朝政。后世把此后十六年间诸王相继起兵、互相残杀称为“八王之乱”，这是第一幕。' },
      en: { t: 'Empress Jia seizes power', x: 'In the third month Empress Jia and Sima Wei, Prince of Chu, accuse Yang Jun of treason and kill him and thousands of his followers; the dowager empress Yang is deposed. Sima Liang and the elder statesman Wei Guan become regents. In the sixth month the empress has Sima Wei kill them both on a written order, then has Sima Wei executed for forging it. Within a year two princes are dead and the empress rules alone. The sixteen years of princes rising against each other that follow are called the War of the Eight Princes; this is its first act.' },
      q: { s: '《晋书·惠贾皇后传》', c: '后性酷虐，尝手杀数人。', en: 'The Book of Jin’s portrait: “The empress was cruel by nature, and had killed several people with her own hand.”' } },

    { id: '296', y: 296, yr: '292–298', era: '元康二年至八年',
      own: { yong: 'other' },
      nm: { other: ['Qi Wannian’s rising', '齐万年起义'] },
      zh: { t: '元康年间与关中之乱', x: '贾后执政期间，起用张华、裴頠等名臣，朝局反而安定了七八年，史称“元康之治”。洛阳的文人围绕贾后的外甥贾谧结成“二十四友”，陆机、陆云、潘岳、石崇、刘琨都在其中。296年，关中的氐、羌各族不堪官吏压迫，拥立氐人齐万年为帝。名将周处奉命讨伐，统帅梁王司马肜与他有隙，不给援兵，297年周处在六陌力战而死。' },
      en: { t: 'Calm at court, war in the west', x: 'Under Empress Jia the court is, oddly, steadier for seven or eight years: she relies on able ministers such as Zhang Hua and Pei Wei. In Luoyang the empress’s nephew Jia Mi gathers a circle of writers called the “twenty-four friends”, among them Lu Ji, his brother Lu Yun, Pan Yue, Shi Chong and Liu Kun. In 296 the Di and Qiang peoples of Guanzhong, driven to revolt by Jin officials, make the Di leader Qi Wannian emperor. The general Zhou Chu is sent against him; his commander, a prince who hates him, refuses him support, and in 297 he dies fighting at Liumo.' } },

    { id: '299', y: 299, yr: '299', era: '元康九年',
      own: { yong: 'jin' },
      zh: { t: '《徙戎论》与太子被废', x: '正月，孟观击败并擒获齐万年。太子洗马江统写下《徙戎论》，指出关中百余万人口，“戎狄居半”，主张把各族迁回塞外。朝廷没有采纳。十二月，贾后设计废黜太子司马遹：先把他灌醉，再让他抄写一篇谋反的文字，以此为证据。太子不是她亲生的。' },
      en: { t: 'A warning, and a crown prince framed', x: 'In the first month Meng Guan defeats and captures Qi Wannian. A court official, Jiang Tong, writes an essay, “On Moving the Rong”, warning that half of Guanzhong’s million people are now non-Chinese peoples and urging that they be moved back beyond the frontier. The court ignores it. In the twelfth month Empress Jia gets rid of the crown prince, Sima Yu, who is not her son: she has him made drunk and tricked into copying out a treasonous text, which is used as evidence.' },
      q: { s: '江统《徙戎论》（《晋书·江统传》）', c: '夫关中之人百余万口，率其少多，戎狄居半。', en: '“Of the million-odd people of Guanzhong, taking more and less together, the Rong and Di make up half.”' } },

    { id: '300', y: 300, yr: '300', era: '永康元年',
      own: {},
      zh: { t: '赵王伦杀贾后', x: '三月，贾后派人在许昌杀害废太子。四月，掌握禁军的赵王司马伦以替太子报仇为名发动政变，把贾后废为庶人，囚于金墉城，逼她饮金屑酒而死，又杀张华、裴頠等大臣。八月，司马伦的亲信孙秀向石崇索要他的侍妾绿珠不得，诬他谋反，石崇、潘岳被杀。淮南王司马允起兵攻伦，兵败被杀。' },
      en: { t: 'The Prince of Zhao kills the empress', x: 'In the third month Empress Jia has the deposed crown prince murdered at Xuchang. In the fourth month Sima Lun, Prince of Zhao, who commands part of the palace guard, stages a coup in the dead prince’s name. The empress is deposed, locked in the Jinyong fortress and made to drink wine laced with gold dust; the ministers Zhang Hua and Pei Wei are killed. In the eighth month Sima Lun’s right-hand man Sun Xiu demands Shi Chong’s concubine Green Pearl; refused, he has Shi Chong and Pan Yue executed for treason. Sima Yun, Prince of Huainan, fights Sima Lun in the streets of Luoyang and is killed.' } },

    { id: '301a', y: 301, yr: '301', era: '永宁元年',
      own: {},
      zh: { t: '赵王伦称帝，三王起兵', x: '正月，司马伦逼晋惠帝让位，自己称帝。他滥封官爵，连奴仆走卒都有爵位，官员帽上装饰的貂尾都不够用了。三月，镇守许昌的齐王司马冏首先起兵，镇守邺城的成都王司马颖、镇守长安的河间王司马颙响应。地图上的圆点标出各王的根据地：他们名义上都是晋臣。' },
      en: { t: 'The Prince of Zhao makes himself emperor', x: 'In the first month Sima Lun forces Emperor Hui to abdicate and takes the throne himself. He hands out titles so freely, down to slaves and runners, that there are not enough sable tails to decorate the officials’ caps. In the third month Sima Jiong, Prince of Qi, rises against him from Xuchang, and Sima Ying, Prince of Chengdu, at Ye and Sima Yong, Prince of Hejian, at Chang’an join him. The dots on the map mark the princes’ bases; all of them are still, in name, servants of Jin.' },
      q: { s: '《晋书·赵王伦传》', c: '每朝会，貂蝉盈坐，时人为之谚曰：“貂不足，狗尾续。”', en: '“At every court assembly the hall was full of sable-tailed caps, and people made up a saying: ‘When the sable runs out, carry on with dog tails.’”' } },

    { id: '301b', y: 301, yr: '301', era: '永宁元年',
      own: { liang: 'zhang' },
      zh: { t: '赵王伦败死，李特起兵', x: '四月，司马伦的军队连战皆败，禁军将领王舆反戈，司马伦被迫饮金屑酒而死，晋惠帝复位。据《晋书》，自起兵六十余日，交战死者近十万人。齐王司马冏入洛阳辅政；司马颖辞去辅政之职回到邺城，声望大增。同年，张轨出任凉州刺史，河西从此由张氏经营。益州的秦、雍流民被官府逼迫回乡，十月推举氐人李特起兵。' },
      en: { t: 'The Prince of Zhao falls; Li Te rises', x: 'In the fourth month Sima Lun’s armies are beaten; a palace commander turns on him, and he too is made to drink gold-dust wine. Emperor Hui is put back on the throne. The Book of Jin says the sixty-odd days of fighting cost close to 100,000 lives. Sima Jiong enters Luoyang as regent; Sima Ying declines a share of power and goes back to Ye, and his reputation soars. The same year Zhang Gui becomes Inspector of Liang, and his family will run the Gansu corridor for generations. In Yi, refugees from the famine in Qin and Yong, ordered home by the governor, rise in the tenth month under Li Te, a man of the Di people.' } },

    { id: '302', y: 302, yr: '302', era: '永宁二年 / 太安元年',
      own: {},
      zh: { t: '长沙王乂杀齐王冏', x: '司马冏辅政后骄奢专横，不朝天子。十二月，河间王司马颙传檄讨伐，在洛阳的长沙王司马乂抢先动手，两军在城中巷战三日，司马冏兵败被杀。司马乂控制了朝廷。' },
      en: { t: 'The Prince of Changsha kills the regent', x: 'As regent Sima Jiong grows arrogant and stops attending court. In the twelfth month Sima Yong calls for his overthrow, and Sima Ai, Prince of Changsha, who is in Luoyang, strikes first. After three days of fighting in the city streets Sima Jiong is beaten and killed, and Sima Ai controls the court.' } },

    { id: '303', y: 303, yr: '303', era: '太安二年',
      own: { jingN: 'other', yi: 'cheng' },
      nm: { other: ['Zhang Chang’s rising', '张昌起义'], cheng: ['Li Te’s refugees', '李特流民军'] },
      zh: { t: '洛阳之战，陆机兵败', x: '八月，司马颖与司马颙合兵进攻洛阳的司马乂。司马颖任命南方人陆机为前锋都督，统兵二十余万，北方将领多不服。十月，陆机在建春门外大败，七里涧中尸体堆积，涧水为之不流。司马颖听信谗言，处死陆机及其兄弟。同年在益州，李特战死，其侄李雄继续作战；荆州的张昌也聚众起事。' },
      en: { t: 'The battle for Luoyang; Lu Ji is killed', x: 'In the eighth month Sima Ying and Sima Yong march on Sima Ai in Luoyang. Sima Ying gives command of more than 200,000 men to Lu Ji, a southerner from the old Wu nobility, and the northern generals resent it. In the tenth month Lu Ji is routed outside the Jianchun gate; the bodies pile up so thickly in the Qili stream that it stops flowing. Sima Ying believes the slanders against him and has Lu Ji and his brothers executed. In Yi, Li Te is killed but his nephew Li Xiong fights on; in Jing, Zhang Chang raises a rebel army.' },
      q: { s: '《晋书·陆机传》', c: '华亭鹤唳，岂可复闻乎！', en: 'Lu Ji’s last words, remembering his home: “The cry of the cranes at Huating: shall I never hear it again!”' } },

    { id: '304a', y: 304, yr: '304', era: '永安元年',
      own: { jingN: 'jin', you: 'wangjun' },
      zh: { t: '荡阴之战', x: '正月，东海王司马越在洛阳拘捕司马乂，交给司马颙的部将张方，张方将他活活烤死。司马颖被立为皇太弟，在邺城遥控朝政。七月，司马越挟晋惠帝北伐邺城，在荡阴大败，惠帝脸上中箭，侍中嵇绍以身护帝，被杀于帝侧，血溅帝衣。惠帝被带往邺城。八月，幽州的王浚率鲜卑、乌桓骑兵攻邺，司马颖挟惠帝逃回洛阳。鲜卑兵大掠邺城，王浚下令私藏所掠妇女者斩，八千人因此被沉入易水。' },
      en: { t: 'Dangyin', x: 'In the first month Sima Yue, Prince of Donghai, seizes Sima Ai in Luoyang and hands him to Sima Yong’s general Zhang Fang, who roasts him alive. Sima Ying is made heir to the throne and runs the court from Ye. In the seventh month Sima Yue takes Emperor Hui north to attack Ye and is crushed at Dangyin. The emperor is hit in the face by an arrow; his attendant Ji Shao shields him with his body and is cut down beside him, spattering the emperor’s robe with blood. The emperor is carried off to Ye. In the eighth month Wang Jun, governor of You, attacks Ye with Xianbei and Wuhuan horsemen, and Sima Ying flees to Luoyang with the emperor. The Xianbei loot Ye; when Wang Jun orders that anyone hiding captured women be beheaded, eight thousand women are drowned in the Yi river.' },
      q: { s: '《晋书·嵇绍传》', c: '及事定，左右欲浣衣，帝曰：“此嵇侍中血，勿去。”', en: 'When it was over his attendants wanted to wash his robe. The emperor said: “This is Attendant Ji’s blood. Do not wash it out.”' } },

    { id: '304b', y: 304, yr: '304', era: '永兴元年',
      own: { bingS: 'hanzhao' },
      nm: { cheng: ['Cheng (Li Xiong)', '成（李雄）'] },
      zh: { t: '刘渊称汉王，李雄称成都王', x: '十月，匈奴贵族刘渊在离石左国城自称汉王，以汉朝外甥自居，追尊蜀汉后主刘禅。同月，李雄占据成都，自称成都王。十一月，张方把晋惠帝和司马颖劫往长安，临行大掠洛阳宫室。朝廷从此落入河间王司马颙手中。北方民族建立政权的时代开始了。' },
      en: { t: 'Liu Yuan proclaims Han; Li Xiong takes Chengdu', x: 'In the tenth month the Xiongnu noble Liu Yuan proclaims himself King of Han at Lishi. He claims the Han dynasty’s mantle through old marriage ties and honours Liu Shan, the last ruler of Shu, as an ancestor. The same month Li Xiong takes Chengdu and calls himself King of Chengdu. In the eleventh month Zhang Fang carries Emperor Hui and Sima Ying off to Chang’an, looting the Luoyang palaces as he goes; the court now belongs to Sima Yong. The age of states founded by the northern peoples has begun.' },
      q: { s: '《晋书·刘元海载记》', c: '吾又汉氏之甥，约为兄弟，兄亡弟绍，不亦可乎？', en: 'Liu Yuan: “I am, besides, a nephew of the Han house by marriage; our peoples swore to be brothers. When the elder brother dies, the younger carries on. Why not?”' } },

    { id: '305', y: 305, yr: '305', era: '永兴二年',
      own: { ji: 'other', jiangdong: 'other' },
      nm: { other: ['Rebels and local strongmen', '叛军与地方豪强'] },
      zh: { t: '东海王越起兵', x: '七月，司马越在山东起兵，号称迎还天子，各地州郡纷纷响应。河北的公师藩为司马颖起兵，牧马人汲桑和奴隶出身的石勒都在他军中。十二月，广陵度支陈敏在江东起兵，占据扬州。' },
      en: { t: 'Sima Yue rises in the east', x: 'In the seventh month Sima Yue raises an army in the east, promising to bring the emperor home, and province after province joins him. In Hebei Gongshi Fan rises for Sima Ying, with a horse-herder named Ji Sang and a former slave named Shi Le in his band. In the twelfth month Chen Min, a grain official at Guangling, rises in the south-east and takes Yang province.' } },

    { id: '306', y: 306, yr: '306', era: '永兴三年 / 光熙元年',
      own: { ji: 'jin' },
      zh: { t: '惠帝之死', x: '司马越的鲜卑骑兵攻入长安，大肆杀掠，死者二万余人。六月，晋惠帝回到洛阳。十月，司马颖在邺城被缢杀；十二月，司马颙在赴洛途中被杀。十一月，晋惠帝在洛阳去世，有人说是吃了司马越下毒的饼。其弟司马炽即位，是为晋怀帝，司马越辅政。八王之中，只剩司马越一人。同年六月，李雄在成都称帝，国号大成。' },
      en: { t: 'Emperor Hui dies', x: 'Sima Yue’s Xianbei cavalry storm Chang’an and kill more than 20,000 people. In the sixth month Emperor Hui returns to Luoyang. In the tenth month Sima Ying is strangled at Ye; in the twelfth Sima Yong is killed on his way to Luoyang. In the eleventh month Emperor Hui dies in Luoyang, some say from a poisoned cake sent by Sima Yue. His brother Sima Chi takes the throne as Emperor Huai, with Sima Yue as regent. Of the eight princes, only Sima Yue is left alive. In the sixth month Li Xiong declares himself emperor of Cheng at Chengdu.' },
      q: { s: '《晋书·惠帝纪》', c: '及天下荒乱，百姓饿死，帝曰：“何不食肉糜？”其蒙蔽皆此类也。', en: 'The Book of Jin on Emperor Hui: “When the realm was in chaos and people were starving to death, the emperor said: ‘Why don’t they eat minced meat?’ That was how little he understood.”' } },

    { id: '307', y: 307, yr: '307', era: '永嘉元年',
      own: { jiangdong: 'rui', liaodong: 'murong' },
      zh: { t: '琅邪王睿渡江', x: '三月，江东士族顾荣等倒戈，陈敏兵败被杀。五月，汲桑、石勒攻破邺城，杀新蔡王司马腾，焚烧邺宫，大火十日不灭；后被苟晞击败，石勒投奔刘渊。九月，琅邪王司马睿在王导的谋划下移镇建业。辽东的慕容廆自称鲜卑大单于。' },
      en: { t: 'The Prince of Langya crosses the Yangtze', x: 'In the third month the southern gentry led by Gu Rong turn on Chen Min, and he is beaten and killed. In the fifth month Ji Sang and Shi Le storm Ye, kill Sima Teng and set fire to the palaces, which burn for ten days; beaten afterwards by Gou Xi, Shi Le goes over to Liu Yuan. In the ninth month Sima Rui, Prince of Langya, moves his headquarters to Jianye, on the advice of Wang Dao. In Liaodong, Murong Hui styles himself Great Chanyu of the Xianbei.' } },

    { id: '308', y: 308, yr: '308', era: '永嘉二年',
      own: {},
      zh: { t: '刘渊称帝', x: '五月，王弥率流民军攻到洛阳城下，被击退；凉州张轨派北宫纯率兵入援。十月，刘渊在蒲子即皇帝位。在江南，司马睿初到建业时，当地士族冷眼旁观；据《晋书·王导传》，王导与堂兄王敦在三月上巳节簇拥司马睿出游，江东名士顾荣、纪瞻等见状纷纷拜见，南方人心渐附。' },
      en: { t: 'Liu Yuan becomes emperor', x: 'In the fifth month Wang Mi’s army of refugees reaches the walls of Luoyang before it is driven off, with help from troops sent by Zhang Gui of Liang. In the tenth month Liu Yuan takes the title of emperor at Puzi. In the south, the local gentry at first ignore Sima Rui. According to the Book of Jin, Wang Dao and his cousin Wang Dun escort him in state at the spring purification festival; seeing that, southern grandees such as Gu Rong and Ji Zhan come to pay their respects, and the south begins to rally to him.' } },

    { id: '310', y: 310, yr: '309–310', era: '永嘉三年至四年',
      own: { ji: 'hanzhao' },
      nm: { hanzhao: ['Han (Liu Cong)', '汉（刘聪）'] },
      zh: { t: '刘渊去世，司马越出京', x: '309年，刘渊迁都平阳，两次派刘聪等围攻洛阳，均被击退。七月，刘渊去世；其子刘聪杀死继位的兄长刘和，自立为帝。石勒在河北收罗汉族士人，另立“君子营”。洛阳饥荒日甚。310年十一月，司马越率甲士四万和大批朝官离开洛阳，名为讨伐石勒，京城几乎不设防。' },
      en: { t: 'Liu Yuan dies; Sima Yue leaves Luoyang', x: 'In 309 Liu Yuan moves his capital to Pingyang and twice sends armies under his son Liu Cong against Luoyang; both are beaten off. In the seventh month of 310 Liu Yuan dies, and Liu Cong kills his elder brother, the new emperor, and takes the throne himself. In Hebei Shi Le gathers Chinese scholars and officials into a corps of his own, the “gentlemen’s camp”. Luoyang is starving. In the eleventh month of 310 Sima Yue marches out of the capital with 40,000 armoured troops and most of the court, to fight Shi Le, he says, leaving the city almost undefended.' } },

    { id: '311a', y: 311, yr: '311', era: '永嘉五年',
      own: { yan: 'other', yu: 'other' },
      zh: { t: '宁平城之战', x: '晋怀帝下诏讨伐司马越。三月，司马越在项县忧惧而死。太尉王衍率十余万军队护送灵柩东归，四月在宁平城被石勒的骑兵追上包围，乱箭射杀，王公士卒十余万人几乎全军覆没。石勒焚烧了司马越的棺柩，又在夜里推倒墙壁压死王衍。晋朝的最后一支主力就此覆灭。' },
      en: { t: 'Ningping', x: 'Emperor Huai issues an order condemning Sima Yue. In the third month Sima Yue dies at Xiang, of anxiety, it is said. Wang Yan, the Grand Commandant, leads his army of more than 100,000 east with the coffin. In the fourth month Shi Le’s horsemen catch and surround them at Ningping and shoot them down; nobles, officials and soldiers die almost to a man. Shi Le burns Sima Yue’s coffin, and has a wall pushed over on Wang Yan at night. Jin’s last great army is gone.' },
      q: { s: '《晋书·王衍传》', c: '吾曹虽不如古人，向若不祖尚浮虚，戮力以匡天下，犹可不至今日。', en: 'Wang Yan, before he died: “We were not the equals of the ancients. But had we not loved empty talk, and had we worked together to set the realm right, it need not have come to this.”' } },

    { id: '311b', y: 311, yr: '311', era: '永嘉五年',
      own: { sili: 'hanzhao', yong: 'hanzhao', huainan: 'rui', xu: 'rui', jingN: 'rui', jingS: 'other', jiao: 'rui', jiaozhi: 'rui', qing: 'other' },
      zh: { t: '永嘉之乱：洛阳陷落', x: '六月，汉军呼延晏、王弥、刘曜攻入洛阳，焚烧宫庙，屠杀王公士民三万余人，俘获晋怀帝送往平阳；刘曜强纳惠帝的皇后羊献容。八月，刘曜又攻下长安。中原士族百姓大批南逃，史称“永嘉南渡”；南方各州转而以建业的司马睿为首。荆、湘一带，流民首领杜弢起事。' },
      en: { t: 'The fall of Luoyang', x: 'In the sixth month the Han armies of Huyan Yan, Wang Mi and Liu Yao break into Luoyang, burn the palaces and ancestral temples and kill more than 30,000 nobles, officials and townspeople. Emperor Huai is taken prisoner to Pingyang, and Liu Yao takes Emperor Hui’s widow, Empress Yang, as his own wife. In the eighth month Liu Yao takes Chang’an too. The gentry and people of the north flood south across the Yangtze, and the southern provinces now look to Sima Rui at Jianye. In Jing and Xiang the refugee leader Du Tao rises in revolt.' },
      q: { s: '《晋书·王导传》', c: '洛京倾覆，中州士女避乱江左者十六七。', en: '“When Luoyang fell, six or seven in ten of the gentlemen and ladies of the central provinces fled the chaos south of the Yangtze.”' } },

    { id: '312', y: 312, yr: '312', era: '永嘉六年',
      own: { yong: 'jin' },
      zh: { t: '石勒定都襄国', x: '石勒本想渡江南下，在葛陂遇上连续三个月的大雨，军中饥疫死者过半。他采纳谋士张宾之计，北返河北，七月以襄国为根据地，从流寇变成了一方之主。晋将贾疋收复长安，九月拥立晋武帝之孙司马邺为皇太子。' },
      en: { t: 'Shi Le settles at Xiangguo', x: 'Shi Le means to cross the Yangtze, but at Gepi three months of rain bring hunger and disease, and more than half his army dies. On his adviser Zhang Bin’s advice he turns back north, and in the seventh month makes Xiangguo his base: the raider becomes a ruler. Jin loyalists under Jia Pi retake Chang’an, and in the ninth month make Sima Ye, a grandson of Emperor Wu, crown prince.' } },

    { id: '313', y: 313, yr: '313', era: '永嘉七年 / 建兴元年',
      own: {},
      zh: { t: '怀帝遇害，祖逖北伐', x: '正月，刘聪在平阳大宴群臣，让晋怀帝穿上仆役的青衣为众人斟酒，随后将他毒死。四月，司马邺在长安即位，是为晋愍帝。为避新帝名讳，建业改名建康。祖逖请求北伐，司马睿只给他千人粮饷和三千匹布，不给兵器铠甲，让他自行招募。祖逖率宗族部曲渡江，船到中流，他敲着船桨发誓。' },
      en: { t: 'Emperor Huai is killed; Zu Ti goes north', x: 'In the first month Liu Cong holds a feast at Pingyang and makes Emperor Huai pour the wine dressed in a servant’s blue clothes; soon afterwards he has him poisoned. In the fourth month Sima Ye takes the throne at Chang’an as Emperor Min, and Jianye is renamed Jiankang so as not to use the new emperor’s name. Zu Ti asks to lead an army north; Sima Rui gives him food for a thousand men and 3,000 bolts of cloth, but no weapons or armour, and tells him to raise his own troops. Halfway across the Yangtze with his kinsmen and followers, Zu Ti beats the oar and swears an oath.' },
      q: { s: '《晋书·祖逖传》', c: '中流击楫而誓曰：“祖逖不能清中原而复济者，有如大江！”', en: 'In midstream he struck the oar and swore: “If I, Zu Ti, cannot clear the central plain and cross back again, let this great river be my witness!”' } },

    { id: '314', y: 314, yr: '314', era: '建兴二年',
      own: { you: 'shile', hanzhong: 'cheng' },
      nm: { zhang: ['Zhang Shi (Liang)', '张寔（凉州）'] },
      zh: { t: '石勒取幽州', x: '三月，石勒假意向王浚称臣，赶着数千头牛羊作为“贡礼”进入蓟城，堵塞街道，随即擒杀王浚，夺取幽州。五月，凉州刺史张轨去世，其子张寔继任。成汉攻取汉中。' },
      en: { t: 'Shi Le takes You', x: 'In the third month Shi Le pretends to submit to Wang Jun and enters Ji, the modern Beijing, driving thousands of cattle and sheep ahead of him as “gifts” to block the streets. He seizes Wang Jun, kills him and takes You province. In the fifth month Zhang Gui of Liang dies and his son Zhang Shi takes his place. Cheng takes Hanzhong.' } },

    { id: '316', y: 316, yr: '315–316', era: '建兴三年至四年',
      own: { jingS: 'rui', yong: 'hanzhao', bingN: 'shile' },
      zh: { t: '长安陷落，西晋灭亡', x: '315年，陶侃等平定杜弢之乱。316年，刘曜围攻长安，城中米价一斗值金二两，人相食。十一月，晋愍帝坐着羊车，袒露上身，口衔玉璧，带着棺材出城投降。十二月，石勒击败并州刺史刘琨，刘琨投奔鲜卑段氏。西晋灭亡。' },
      en: { t: 'Chang’an falls: the end of Western Jin', x: 'In 315 Tao Kan and others put down Du Tao’s revolt. In 316 Liu Yao besieges Chang’an; inside, a measure of rice costs two ounces of gold and people eat each other. In the eleventh month Emperor Min rides out in a goat cart, stripped to the waist, a jade disc in his mouth and his coffin carried behind him, and surrenders. In the twelfth month Shi Le beats Liu Kun, the last Jin commander in Bing, who flees to the Duan Xianbei. Western Jin is over.' },
      q: { s: '《晋书·孝愍帝纪》', c: '帝乘羊车，肉袒衔璧，舆榇出降。', en: '“The emperor rode out in a goat cart, bare to the waist, a jade disc in his mouth, with his coffin carried behind, and surrendered.”' } },

    { id: '317', y: 317, yr: '317', era: '建武元年',
      own: {},
      nm: { rui: ['Eastern Jin (Sima Rui)', '东晋（司马睿）'] },
      zh: { t: '王与马，共天下', x: '三月，司马睿在建康称晋王。南渡的士族为他撑起了朝廷：王导在内主持政务，王敦在外统领大军，时人说“王与马，共天下”。据《世说新语》，南渡名士常在建康城外的新亭聚饮，周顗叹息“风景不殊，正自有山河之异”，众人相对流泪，王导正色说：“当共戮力王室，克复神州，何至作楚囚相对！”' },
      en: { t: 'The Wang and the Ma share the realm', x: 'In the third month Sima Rui takes the title King of Jin at Jiankang. The northern families who crossed the river hold his court together: Wang Dao runs the government and his cousin Wang Dun commands the armies, so that people say “the Wang and the Ma share the realm” (Ma, “horse”, is the Sima family’s character). The New Account of Tales of the World tells how the exiles would drink together at the Xin pavilion outside the city. “The scenery is no different,” Zhou Yi sighed, “only the rivers and hills are not ours,” and they all wept, until Wang Dao told them sharply that they should be working to win back the homeland, not weeping like captives.' },
      q: { s: '《晋书·王敦传》', c: '时人为之语曰：“王与马，共天下。”', en: 'People of the time said: “The Wang and the Ma share the realm.”' } },

    { id: '318', y: 318, yr: '318', era: '大兴元年',
      own: {},
      zh: { t: '东晋与十六国', x: '晋愍帝在平阳遇害的消息传来，三月，司马睿在建康即皇帝位，东晋开始。同年刘聪去世，平阳发生政变，刘氏宗族几乎被杀尽；刘曜在长安继承汉国，次年改国号为赵，石勒也在襄国自立为赵王。北方进入后世所说的“五胡十六国”时代，南方则是东晋。从此南北分裂，直到589年隋朝统一，长达二百七十余年。' },
      en: { t: 'Eastern Jin and the Sixteen Kingdoms', x: 'News comes that Emperor Min has been killed at Pingyang, and in the third month Sima Rui takes the throne at Jiankang: Eastern Jin begins. Liu Cong dies the same year, and a coup at Pingyang wipes out almost all of his family. Liu Yao carries on the Han state from Chang’an, renaming it Zhao the next year, and Shi Le declares himself King of Zhao at Xiangguo. The north enters what later historians call the Sixteen Kingdoms; the south belongs to Eastern Jin. China stays divided between north and south for more than 270 years, until the Sui reunite it in 589.' } }
  ],

  /* The fourteen lives: three of the court, the eight princes, two of the south and two of the northern peoples. Entries keyed by step id: [place, Chinese, English] or [place, Chinese, English, 1] in the
     step they die. Entries after death have no place. `she: 1` marks a woman, for the "silent"/"died" lines. */
  people: {
    simayan: {
      n: ['Sima Yan', '司马炎'], zh: '司馬炎', ch: ['炎', '炎'], born: 236, died: 290, fac: 'jin', rule: ['jin', 1],
      life: {
        '265': ['luoyang', '继承父亲司马昭的晋王之位，十二月受魏禅称帝，史称晋武帝，年约三十。', 'Succeeds his father as King of Jin and in the twelfth month takes the throne from Wei, as Emperor Wu of Jin. He is about thirty.'],
        '268': ['luoyang', '颁行《泰始律》，亲耕籍田。', 'Issues the Taishi law code and ploughs the sacred field himself.'],
        '270': ['luoyang', '西北鲜卑叛乱，屡派刺史征讨不利。', 'Sends governor after governor against the Xianbei rising in the north-west, without success.'],
        '272': ['luoyang', '为太子司马衷娶贾充之女贾南风。他对太子的能力心存疑虑，但始终没有换人。', 'Marries his son, the crown prince, to Jia Chong’s daughter. He has doubts about the boy’s abilities, but never replaces him.'],
        '278': ['luoyang', '当殿焚烧太医进献的雉头裘，下诏禁止奇技异服。', 'Burns the pheasant-feather coat a physician has given him, in front of the hall, and bans extravagant dress.'],
        '280': ['luoyang', '灭吴，统一全国。他把功劳归于已故的羊祜。', 'Conquers Wu and reunites China, giving the credit to the dead Yang Hu.'],
        '282': ['luoyang', '纳孙皓宫女五千人，后宫近万。据《晋书·后妃传》，他常乘羊车在宫中游走，羊车停在哪里就在哪里过夜；宫人便在门上插竹叶、地上洒盐水，引羊停下。', 'He takes in five thousand of Sun Hao’s palace women, bringing his harem near ten thousand. The Book of Jin says he would ride a cart drawn by goats around the palace and spend the night wherever the goats stopped, so the women put bamboo leaves in their doorways and sprinkled salt water on the ground to lure them.'],
        '283': ['luoyang', '逼同母弟齐王司马攸离京，司马攸病死。他哭得很伤心，但太子的位子保住了。', 'Forces his brother, the Prince of Qi, out of the capital; the prince dies. He weeps bitterly, but the crown prince’s place is safe.'],
        '289': ['luoyang', '病重，派诸子带兵出镇四方，以为宗室掌兵可保江山。', 'Gravely ill, he sends his sons out with armies to the regions, trusting that a family in arms will keep the dynasty safe.'],
        '290': ['luoyang', '四月在洛阳去世，年五十五（虚岁），葬峻阳陵。', 'Dies at Luoyang in the fourth month, aged fifty-five by Chinese count.', 1],
        '291': [null, '他死后一年，宗室诸王开始互相残杀。他让诸王掌兵，本为保护皇室，结果恰恰毁了皇室。', 'Within a year of his death the princes are killing each other. The armies he gave them to protect the throne will tear it apart.'],
        '316': [null, '他建立的王朝在北方覆灭，距他统一天下仅三十六年。', 'The dynasty he founded falls in the north, thirty-six years after he united China.']
      }
    },
    jianan: {
      n: ['Jia Nanfeng', '贾南风'], zh: '賈南風', ch: ['贾', '贾'], born: 257, died: 300, fac: 'jin', she: 1,
      life: {
        '265': ['luoyang', '晋朝开国功臣贾充的女儿。260年，正是贾充指使部下杀死了魏帝曹髦。', 'A daughter of Jia Chong, a founding minister of Jin. In 260 it was Jia Chong who had his men kill the Wei emperor Cao Mao.'],
        '272': ['luoyang', '十五岁时嫁给比她小两岁的太子司马衷，成为太子妃。', 'At fifteen by Chinese count she marries the crown prince, two years her junior.'],
        '283': ['luoyang', '据《晋书》，她生性妒忌，曾亲手杀人，晋武帝一度想把她废掉，因杨皇后、荀勖等人说情才作罢。', 'The Book of Jin says she was so jealous she killed with her own hands, and that the emperor once meant to depose her until Empress Yang and others spoke up for her.'],
        '290': ['luoyang', '丈夫即位，她成为皇后，但朝政被杨骏把持。', 'Her husband takes the throne and she becomes empress, but Yang Jun holds the government.'],
        '291': ['luoyang', '先借楚王之手诛杀杨骏，再借楚王之手除掉汝南王和卫瓘，最后处死楚王。从此独揽大权。', 'Uses the Prince of Chu to destroy Yang Jun, then to kill the Prince of Runan and Wei Guan, then has the Prince of Chu executed. She now rules.'],
        '296': ['luoyang', '执政期间任用张华、裴頠，朝局大体安定。《晋书》说她荒淫放恣，但现代学者指出，该书对她的描写充满敌意。', 'Ruling through able ministers such as Zhang Hua and Pei Wei, she keeps the court broadly steady. The Book of Jin calls her debauched, but modern historians note how hostile its picture of her is.'],
        '299': ['luoyang', '设计让太子醉后抄写谋反之文，将他废黜。太子是谢才人所生，不是她的儿子。', 'Has the crown prince made drunk and tricked into copying a treasonous text, then deposed. He was the son of a concubine, not hers.'],
        '300': ['luoyang', '三月派人杀死废太子。四月赵王伦发动政变，她被废为庶人，囚于金墉城，被逼饮金屑酒而死，年四十四。', 'In the third month she has the deposed prince killed. In the fourth the Prince of Zhao overthrows her; she is locked in the Jinyong fortress and made to drink gold-dust wine. She is forty-four.', 1],
        '301a': [null, '杀她的赵王伦以替太子报仇为名起事，转眼就自己篡位称帝。', 'The prince who killed her in the name of the murdered heir makes himself emperor within the year.']
      }
    },
    simaliang: {
      n: ['Sima Liang', '司马亮'], zh: '司馬亮', ch: ['亮', '亮'], born: null, died: 291, fac: 'pliang',
      life: {
        '265': ['luoyang', '司马懿之子，晋武帝的叔父。侄子称帝后，他被封为王，是宗室中辈分最高的长辈之一。', 'A son of Sima Yi and uncle of the new emperor, who makes him a king; he is one of the senior elders of the family.'],
        '270': ['changan', '坐镇关中。秦州刺史胡烈被秃发树机能所杀，他派兵救援不及，因此被免官，不久复起。', 'Commanding in Guanzhong when Tufa Shujineng kills the governor Hu Lie, he fails to relieve him in time and is dismissed, though soon restored.'],
        '289': ['xuchang', '晋武帝临终前安排他出镇许昌，都督豫州诸军事，并有意让他与杨骏共同辅政。', 'The dying emperor sends him to Xuchang to command Yu province, and means him to share the regency with Yang Jun.'],
        '290': ['xuchang', '杨骏篡改遗诏独揽大权，他担心被害，不敢入宫奔丧，留在许昌。', 'Yang Jun alters the will and takes sole power. Afraid for his life, he does not dare go to court for the funeral and stays at Xuchang.'],
        '291': ['luoyang', '杨骏被杀后，他与卫瓘入朝辅政，想把骄横的楚王玮调离京城。六月，楚王玮持贾后的手诏，派兵包围他的府第将他杀死。八王之中，他第一个死去。', 'After Yang Jun’s fall he becomes regent with Wei Guan and tries to send the overbearing Prince of Chu away from the capital. In the sixth month the prince, carrying a written order from the empress, has his house surrounded and kills him. He is the first of the eight to die.', 1]
      }
    },
    simawei: {
      n: ['Sima Wei', '司马玮'], zh: '司馬瑋', ch: ['玮', '玮'], born: 271, died: 291, fac: 'pwei',
      life: {
        '272': ['luoyang', '271年生，晋武帝的第五子。', 'Born in 271, the emperor’s fifth son.'],
        '289': ['xiangyang', '十九岁时受封楚王，出镇襄阳，都督荆州诸军事。史书说他年少果锐，好立威，部下多亡命之徒。', 'At nineteen he is made Prince of Chu and sent to Xiangyang to command Jing province. The history calls him young, bold and fond of showing his power, with many desperadoes among his men.'],
        '291': ['luoyang', '三月为贾后领兵诛杀杨骏。六月持贾后手诏杀汝南王亮和卫瓘；贾后随即以“矫诏”之罪将他处死，年二十一。临刑前他拿出手诏哭诉自己冤枉。', 'In the third month he leads the troops that destroy Yang Jun for the empress. In the sixth he kills the Prince of Runan and Wei Guan on her written order, and she has him executed at once for “forging” it. He is twenty-one, and goes to his death holding out the order and weeping that he has been wronged.', 1]
      }
    },
    simalun: {
      n: ['Sima Lun', '司马伦'], zh: '司馬倫', ch: ['伦', '伦'], born: null, died: 301, fac: 'lun',
      life: {
        '265': ['luoyang', '司马懿的幼子，晋武帝的叔父，受封为王，277年改封赵王。史书说他才智平庸，不通文墨。', 'Sima Yi’s youngest son and the emperor’s uncle, made a king, and Prince of Zhao from 277. The history says he was dull and barely literate.'],
        '296': ['changan', '坐镇关中，任用亲信孙秀，赏罚不公，激起氐、羌反叛，被召回京城。', 'Commanding in Guanzhong with his favourite Sun Xiu, he rules so unjustly that the Di and Qiang rise in revolt, and he is recalled.'],
        '299': ['luoyang', '回京后讨好贾后，求为尚书令未果。', 'Back in the capital, he courts the empress’s favour and angles for high office.'],
        '300': ['luoyang', '孙秀劝他借太子之死除掉贾后。四月他发动政变，杀贾后、张华、裴頠，自任相国，独揽朝政。', 'Sun Xiu persuades him to use the crown prince’s murder against the empress. In the fourth month he seizes power, kills the empress, Zhang Hua and Pei Wei, and makes himself chancellor.'],
        '301a': ['luoyang', '正月篡位称帝，把晋惠帝迁到金墉城，尊为“太上皇”。他大封官爵，以致“貂不足，狗尾续”。', 'In the first month he takes the throne, moving Emperor Hui to the Jinyong fortress as “retired emperor”, and hands out titles until the sable tails run out.'],
        '301b': ['luoyang', '三王联军攻来，他的军队连败。四月禁军反戈，他被逼饮金屑酒而死，孙秀被杀。', 'The three princes’ armies beat his. In the fourth month the guards turn on him; he is made to drink gold-dust wine, and Sun Xiu is killed.', 1]
      }
    },
    simajiong: {
      n: ['Sima Jiong', '司马冏'], zh: '司馬冏', ch: ['冏', '冏'], born: null, died: 302, fac: 'jiong',
      life: {
        '283': ['luoyang', '齐王司马攸之子。父亲被逼离京、愤恨而死后，他继承齐王爵位，以孝行闻名。', 'Son of Sima You, Prince of Qi. When his father dies after being forced from the capital, he inherits the title and is known for his filial devotion.'],
        '300': ['xuchang', '四月参与赵王伦的政变，亲自带兵入宫逮捕贾后。事后不满所得封赏，被司马伦打发到许昌。', 'In the fourth month he joins Sima Lun’s coup and leads the troops into the palace to arrest the empress. Unhappy with his reward, he is sent off to Xuchang.'],
        '301a': ['xuchang', '三月在许昌首倡起兵讨伐篡位的司马伦，各地纷纷响应。', 'In the third month he is the first to rise against the usurper, and the provinces answer his call.'],
        '301b': ['luoyang', '率数十万大军入洛阳，以大司马身份辅政。', 'Enters Luoyang at the head of a vast army and becomes regent as Grand Marshal.'],
        '302': ['luoyang', '辅政后大兴土木，沉湎酒色，不朝天子。十二月长沙王乂起兵，城中激战三日，他兵败被斩。', 'As regent he builds lavishly, drinks and stops attending court. In the twelfth month the Prince of Changsha attacks; after three days’ fighting in the city he is beaten and beheaded.', 1]
      }
    },
    simaai: {
      n: ['Sima Ai', '司马乂'], zh: '司馬乂', ch: ['乂', '乂'], born: 277, died: 304, fac: 'pai',
      life: {
        '278': ['luoyang', '277年生，晋武帝的第六子，楚王玮的同母弟。', 'Born in 277, the emperor’s sixth son and full brother of the Prince of Chu.'],
        '289': ['luoyang', '受封长沙王。', 'Made Prince of Changsha.'],
        '291': ['luoyang', '哥哥楚王玮被处死后，他受牵连被贬为常山王，赶回封国。', 'When his brother the Prince of Chu is executed he is demoted and sent away to a small fief.'],
        '301b': ['luoyang', '参加讨伐司马伦，恢复长沙王爵位，留在洛阳。', 'Joins the war on Sima Lun, gets his old title back and stays in Luoyang.'],
        '302': ['luoyang', '十二月起兵攻杀专权的齐王冏，从此掌握朝政。史书说他对晋惠帝始终恭敬。', 'In the twelfth month he attacks and kills the overbearing regent Sima Jiong, and takes control of the court. The history says he always treated the emperor with respect.'],
        '303': ['luoyang', '司马颖、司马颙联兵来攻，他坚守洛阳，大败陆机的二十万大军，但城中粮尽。', 'Besieged by Sima Ying and Sima Yong, he holds Luoyang and routs Lu Ji’s army of 200,000, but the city runs out of food.'],
        '304a': ['luoyang', '正月，东海王越与城中禁军将领把他拘捕，交给张方。张方用火把他活活烤死，年二十八。', 'In the first month Sima Yue and the palace commanders seize him and hand him to Zhang Fang, who has him roasted alive. He is twenty-eight.', 1]
      }
    },
    simaying: {
      n: ['Sima Ying', '司马颖'], zh: '司馬穎', ch: ['颖', '颖'], born: 279, died: 306, fac: 'ying',
      life: {
        '280': ['luoyang', '279年生，晋武帝的第十六子。', 'Born in 279, the emperor’s sixteenth son.'],
        '289': ['luoyang', '受封成都王。', 'Made Prince of Chengdu.'],
        '299': ['ye', '与贾后的外甥贾谧下棋争执，被贾后赶出京城，出镇邺城。', 'Quarrels with the empress’s nephew Jia Mi over a board game and is sent away from court to command at Ye.'],
        '301a': ['ye', '响应齐王冏，起兵讨伐司马伦，先败后胜，率先攻入洛阳。', 'Rises with Sima Jiong against Sima Lun; after an early defeat his army wins and is first into Luoyang.'],
        '301b': ['ye', '他把辅政之权让给齐王冏，回到邺城，又收葬阵亡将士，声望大增。', 'He leaves the regency to Sima Jiong, goes back to Ye and has the war dead buried, and his reputation soars.'],
        '303': ['ye', '与司马颙联兵进攻洛阳，任用陆机为大都督。兵败后听信谗言，杀了陆机兄弟。', 'Marches on Luoyang with Sima Yong, putting Lu Ji in command. After the defeat he listens to slander and has Lu Ji and his brothers killed.'],
        '304a': ['ye', '被立为皇太弟，在邺城遥控朝政。七月在荡阴大败司马越，把晋惠帝带回邺城。八月王浚的鲜卑骑兵来攻，他挟惠帝逃往洛阳。他手下的匈奴人刘渊借机回到并州。', 'Made heir to the throne, he runs the court from Ye. In the seventh month he crushes Sima Yue at Dangyin and brings the emperor to Ye. In the eighth Wang Jun’s Xianbei horsemen attack, and he flees to Luoyang with the emperor. His Xiongnu officer Liu Yuan uses the moment to go home to Bing.'],
        '304b': ['changan', '被张方挟持到长安，不久被废去皇太弟之位。', 'Carried off to Chang’an by Zhang Fang, and soon stripped of his place as heir.'],
        '305': ['changan', '河北的公师藩、汲桑、石勒打着他的旗号起兵。', 'In Hebei, Gongshi Fan, Ji Sang and Shi Le rise in his name.'],
        '306': ['ye', '司马颙失败后他逃往河北，被顿丘太守冯嵩擒获，送到邺城。十月被缢杀，年二十八。', 'When Sima Yong falls he flees to Hebei, is captured and taken to Ye, and in the tenth month is strangled. He is twenty-eight.', 1]
      }
    },
    simayong: {
      n: ['Sima Yong', '司马颙'], zh: '司馬顒', ch: ['颙', '颙'], born: null, died: 306, fac: 'yong',
      life: {
        '268': ['luoyang', '司马懿之弟司马孚的孙子，晋武帝的远房兄弟，277年改封河间王。', 'A grandson of Sima Fu, Sima Yi’s brother, and so a distant cousin of the emperor; Prince of Hejian from 277.'],
        '299': ['changan', '出镇长安，都督关中诸军事。', 'Sent to Chang’an to command Guanzhong.'],
        '301a': ['changan', '起初依附司马伦，派兵助他；见三王兵势强盛，又转而倒向齐王冏。', 'At first he backs Sima Lun and sends him troops; seeing the princes’ armies winning, he switches sides.'],
        '302': ['changan', '传檄讨伐齐王冏，引发洛阳巷战。', 'Calls for Sima Jiong’s overthrow, setting off the street fighting in Luoyang.'],
        '303': ['changan', '派部将张方率兵与司马颖合攻洛阳。', 'Sends his general Zhang Fang to attack Luoyang alongside Sima Ying.'],
        '304b': ['changan', '张方把晋惠帝劫到长安，他从此挟天子号令天下。', 'Zhang Fang brings the emperor to Chang’an, and he now gives orders in the emperor’s name.'],
        '305': ['changan', '东海王越起兵讨伐，东方各州纷纷响应。', 'Sima Yue rises against him and the eastern provinces join in.'],
        '306': ['changan', '为求和，他杀了自己的大将张方，把首级送给司马越，但对方仍然进兵。长安被攻破后他逃入山中。年底朝廷征召他入洛阳，途中在新安被南阳王司马模的部将掐死。', 'Hoping for peace, he has his own general Zhang Fang killed and sends the head to Sima Yue, who attacks anyway. When Chang’an falls he flees into the hills. Summoned to Luoyang at the end of the year, he is strangled on the road by a rival prince’s officer.', 1]
      }
    },
    simayue: {
      n: ['Sima Yue', '司马越'], zh: '司馬越', ch: ['越', '越'], born: null, died: 311, fac: 'yue',
      life: {
        '291': ['luoyang', '司马懿之弟司马馗的孙子，皇室远支。因参与诛杀杨骏有功，被封为东海王。', 'A grandson of Sima Yi’s brother, from a minor branch of the family. For his part in destroying Yang Jun he is made Prince of Donghai.'],
        '300': ['luoyang', '在朝任职，没有卷入赵王伦与贾后的争斗。', 'Holds office at court and keeps clear of the struggle between the Prince of Zhao and the empress.'],
        '302': ['luoyang', '在洛阳任司空，长沙王乂掌权。', 'Serves as Minister of Works in Luoyang while the Prince of Changsha rules.'],
        '303': ['luoyang', '洛阳被围，城中缺粮。', 'Luoyang is under siege and short of food.'],
        '304a': ['dangyin', '正月拘捕长沙王乂，交给张方处死。七月挟惠帝北征邺城，在荡阴大败，只身逃回封国东海。', 'In the first month he seizes the Prince of Changsha and hands him over to be killed. In the seventh he takes the emperor north against Ye, is crushed at Dangyin and flees to his fief of Donghai.'],
        '305': ['tan', '七月在东海起兵，以迎回天子为号召，东方州郡纷纷响应。', 'In the seventh month he raises an army in Donghai to bring the emperor home, and the eastern provinces rally to him.'],
        '306': ['luoyang', '他的军队攻破长安，迎惠帝回洛阳。惠帝死后，他拥立晋怀帝，自任太傅辅政。', 'His armies take Chang’an and bring the emperor back to Luoyang. When the emperor dies he puts Emperor Huai on the throne and makes himself regent.'],
        '307': ['xuchang', '出镇许昌，遥控朝政。', 'Moves his headquarters to Xuchang and rules the court from there.'],
        '310': ['xiang', '309年回洛阳，诛杀怀帝亲信。310年十一月率四万精兵和大批朝官离开洛阳，屯驻项县。君臣彼此猜忌，怀帝密令苟晞讨伐他。', 'In 309 he returns to Luoyang and kills the emperor’s confidants. In the eleventh month of 310 he leaves with 40,000 picked troops and most of the court and camps at Xiang. Emperor and regent now distrust each other, and the emperor secretly orders Gou Xi to attack him.'],
        '311a': ['xiang', '三月在项县忧惧而死。一个月后，护送他灵柩的大军在宁平城全军覆没，石勒焚其棺柩，说：“乱天下者，此人也。”', 'Dies at Xiang in the third month, of anxiety, it is said. A month later the army escorting his coffin is destroyed at Ningping, and Shi Le burns the coffin: “This is the man who brought chaos to the realm.”', 1],
        '311b': [null, '他的世子和数十位宗室亲王逃出洛阳后，在洧仓被石勒截杀；王妃裴氏被掳，后来辗转渡江。', 'His heir and dozens of princes of the family flee Luoyang and are caught and killed by Shi Le at Weicang; his widow, Lady Pei, is captured and later escapes south.']
      }
    },
    luji: {
      n: ['Lu Ji', '陆机'], zh: '陸機', ch: ['陆', '陆'], born: 261, died: 303, fac: 'wu',
      life: {
        '265': ['huating', '吴国人，陆逊之孙、陆抗之子，生于吴郡华亭（今上海松江）的陆氏庄园。', 'A child of Wu: grandson of Lu Xun, son of Lu Kang, born on the Lu family estates at Huating, in today’s Shanghai.'],
        '278': ['lexiang', '274年父亲陆抗去世，十四岁的他和兄弟们分领父亲的部队，任牙门将。', 'When his father dies in 274 he and his brothers share out command of their father’s troops; he is fourteen.'],
        '280': ['huating', '吴国灭亡，两位兄长战死。他回到华亭，闭门读书近十年，写下《辨亡论》，探讨吴国为何灭亡。', 'Wu falls and two of his elder brothers die fighting. He goes home to Huating and studies behind closed doors for almost ten years, writing “On the Fall”, an essay on why Wu was lost.'],
        '289': ['luoyang', '与弟弟陆云入洛阳。名臣张华十分赏识，说伐吴最大的收获，是得到了二陆这两位俊才。但北方士族常常嘲笑他们的南方口音和出身。', 'Goes north to Luoyang with his brother Lu Yun. The minister Zhang Hua says the real prize of the war against Wu was gaining these two brilliant men; but northern grandees often mock their southern accents and origins.'],
        '296': ['luoyang', '加入贾谧的“二十四友”。他的《文赋》是中国最早系统讨论写作的文章之一。', 'Joins Jia Mi’s circle of “twenty-four friends”. His “Rhapsody on Literature” is one of the first Chinese works to treat the craft of writing systematically.'],
        '301b': ['ye', '赵王伦倒台，他被怀疑参与起草禅位诏书，险些被杀，经成都王司马颖营救获释，从此投入司马颖幕下。', 'When the Prince of Zhao falls he is suspected of drafting the abdication decree and nearly executed; Sima Ying saves him, and he joins Sima Ying’s staff at Ye.'],
        '302': ['ye', '在邺城为司马颖出谋划策。朋友劝他回江南，他不肯。', 'Advises Sima Ying at Ye. Friends urge him to go home to the south; he refuses.'],
        '303': ['heqiao', '受命统率二十余万大军进攻洛阳，北方将领不服调度。兵败后遭宦官孟玖等人诬陷，被司马颖处死，年四十三，两个弟弟和两个儿子同时遇害。', 'Given command of 200,000 men against Luoyang, he cannot make the northern generals obey him. After the defeat the eunuch Meng Jiu and others accuse him of treason, and Sima Ying has him executed, aged forty-three, with two brothers and two sons.', 1],
        '318': [null, '他的《文赋》流传至今；故宫博物院所藏的《平复帖》传为他的手迹，是现存最早的名家法书之一。', 'His “Rhapsody on Literature” is still read; the Pingfu letter in the Palace Museum, attributed to him, is one of the oldest surviving works of calligraphy by a known hand.']
      }
    },
    simarui: {
      n: ['Sima Rui', '司马睿'], zh: '司馬睿', ch: ['睿', '睿'], born: 276, died: 322, fac: 'rui', rule: ['jin', 5],
      life: {
        '278': ['luoyang', '276年生于洛阳，司马懿的曾孙，琅邪王司马觐之子。', 'Born at Luoyang in 276, a great-grandson of Sima Yi and son of the Prince of Langya.'],
        '290': ['luoyang', '父亲去世，十五岁的他继承琅邪王爵位。他为人低调，在诸王的争斗中不显山露水。', 'On his father’s death he inherits the title Prince of Langya, aged fifteen. He keeps his head down while the other princes fight.'],
        '304a': ['ye', '随惠帝亲征，荡阴战败后被带到邺城。他的叔父被司马颖杀害，他担心自己受牵连，连夜出逃；司马颖下令不许贵人过河，他被渡口守吏拦下，随从宋典故意用鞭子抽他的马，笑说“舍长，官府禁贵人，你也被拦了吗”，守吏信以为真，放他过河。', 'With the emperor at Dangyin, he is taken to Ye after the defeat. Sima Ying has killed his uncle, so he slips away at night. Nobles are forbidden to cross the Yellow River, and the ford guard stops him, until his attendant Song Dian flicks his horse with a whip and laughs, “Sir, are they holding the likes of you too?” The guard takes him for a commoner and lets him through.'],
        '305': ['xiapi', '投靠东海王司马越，被任命为平东将军，镇守下邳。', 'Joins Sima Yue, who makes him General Who Pacifies the East, in charge at Xiapi.'],
        '307': ['jianye', '九月，按王导的计划移镇建业，远离中原的混战。', 'In the ninth month, on Wang Dao’s plan, he moves to Jianye, far from the fighting in the north.'],
        '308': ['jianye', '初到江南，当地士族不理睬他；王导、王敦为他造势后，顾荣、纪瞻等南方名士才来拜见。', 'At first the southern gentry ignore him; only after Wang Dao and Wang Dun stage his public procession do Gu Rong, Ji Zhan and other southern leaders come to call.'],
        '311b': ['jianye', '洛阳陷落后，大批北方士族南渡，王导劝他广纳贤才，他的幕府一下子聚集了一百多名属官，号称“百六掾”。', 'After Luoyang falls the northern gentry pour south; on Wang Dao’s advice he takes them into his service, and his staff swells to more than a hundred officers.'],
        '313': ['jianye', '愍帝任命他为左丞相、大都督，号召他北上勤王。他只给北伐的祖逖千人粮饷，自己按兵不动。', 'Emperor Min makes him Chancellor of the Left and supreme commander and calls on him to march north. He gives Zu Ti supplies for a thousand men and stays where he is.'],
        '316': ['jiankang', '长安陷落，愍帝被俘，北方再无晋朝皇帝。', 'Chang’an falls and Emperor Min is a prisoner; there is no Jin emperor left in the north.'],
        '317': ['jiankang', '三月在建康称晋王，改元建武。', 'In the third month he takes the title King of Jin at Jiankang.'],
        '318': ['jiankang', '三月即皇帝位，是为晋元帝，东晋开始。四年后王敦起兵攻入建康，他忧愤成疾，于322年去世。', 'In the third month he takes the throne as Emperor Yuan of Eastern Jin. Four years later Wang Dun turns on him and takes Jiankang, and he dies of grief and illness in 322.']
      }
    },
    liuyuan: {
      n: ['Liu Yuan', '刘渊'], zh: '劉淵', ch: ['渊', '渊'], born: null, died: 310, fac: 'hanzhao', rule: ['han', 1],
      life: {
        '265': ['luoyang', '南匈奴左部首领刘豹之子，自幼作为人质住在洛阳。他熟读《左氏春秋》《孙吴兵法》和《史记》《汉书》，弓马过人，与洛阳名士交游。', 'Son of Liu Bao, chief of the Left division of the Southern Xiongnu, and a hostage in Luoyang since boyhood. He has studied the Zuo commentary, the classics of war and the histories of Sima Qian and Ban Gu, rides and shoots superbly, and moves among the capital’s literary men.'],
        '278': ['luoyang', '有大臣推荐他领兵伐吴，孔恂、杨珧反对，说他才能无人可比，若给他兵权，灭吴之后恐怕不会再回来，“非我族类，其心必异”。', 'Ministers propose him to lead troops against Wu. Kong Xun and Yang Yao object that his talents are matchless and, given an army, he might never come back: “not of our kind, his heart must be different.”'],
        '280': ['lishi', '279年父亲去世，他继任匈奴左部帅，回到并州。', 'When his father dies in 279 he succeeds him as commander of the Xiongnu Left division, back in Bing.'],
        '290': ['lishi', '杨骏辅政，任命他为建威将军、匈奴五部大都督。', 'The regent Yang Jun makes him chief commander of all five Xiongnu divisions.'],
        '303': ['ye', '在邺城为成都王司马颖效力，被任命为宁朔将军，实际上被留作人质。', 'Serves Sima Ying at Ye with a general’s title, in effect a hostage again.'],
        '304b': ['lishi', '王浚进攻邺城时，他向司马颖请命回去发动匈奴五部援救。回到左国城后，族人推他为大单于；十月他自称汉王，建立汉国。', 'When Wang Jun attacks Ye he asks leave to go home and raise the Xiongnu for Sima Ying. Back at Lishi his people make him Great Chanyu, and in the tenth month he proclaims himself King of Han.'],
        '305': ['lishi', '与并州刺史司马腾交战，屡次获胜。', 'Fights and repeatedly beats Sima Teng, the Jin governor of Bing.'],
        '308': ['puzi', '十月在蒲子即皇帝位。王弥、石勒等各路流民军和胡族首领纷纷归附。', 'In the tenth month he declares himself emperor at Puzi. Refugee armies and tribal leaders, Wang Mi and Shi Le among them, come over to him.'],
        '310': ['pingyang', '309年迁都平阳，两次进攻洛阳失败。310年七月病逝。', 'Moves his capital to Pingyang in 309 and twice fails to take Luoyang. Dies of illness in the seventh month of 310.', 1],
        '311b': [null, '他死后不到一年，他的汉国攻破洛阳，俘获晋怀帝。', 'Within a year of his death his Han state takes Luoyang and captures the Jin emperor.'],
        '316': [null, '他的族侄刘曜攻下长安，西晋灭亡。', 'His kinsman Liu Yao takes Chang’an, and Western Jin is finished.']
      }
    },
    shile: {
      n: ['Shi Le', '石勒'], zh: '石勒', ch: ['勒', '勒'], born: 274, died: 333, fac: 'shile',
      life: {
        '278': ['wuxiang', '274年生于并州上党武乡，羯族人，祖上是匈奴的别部。父亲是部落小帅。', 'Born in 274 at Wuxiang in Shangdang, in Bing, of the Jie people, a branch of the Xiongnu; his father is a minor chief.'],
        '303': ['chiping', '并州饥荒，并州刺史司马腾派人捕捉胡人，两人一枷押到山东贩卖，换取军费。二十多岁的他被卖给茌平人师懽为奴，在田间耕作。', 'Famine strikes Bing, and its governor Sima Teng has non-Chinese men rounded up, two to a cangue, and sold in the east to pay for his army. In his twenties, Shi Le is sold as a slave to a landowner at Chiping and works his fields.'],
        '305': ['chiping', '被主人放免后，与牧马人汲桑结伙，聚集“十八骑”劫掠，投奔公师藩。汲桑给他取了汉名“石勒”。', 'Freed by his master, he joins up with the horse-herder Ji Sang and a band of eighteen riders, and they join Gongshi Fan’s rising. Ji Sang gives him the Chinese name Shi Le.'],
        '307': ['ye', '随汲桑攻破邺城，杀死当年卖他为奴的司马腾，焚烧邺宫。兵败后投奔刘渊。', 'With Ji Sang he storms Ye and kills Sima Teng, the man who had him sold as a slave, and burns the palace. After a defeat he goes over to Liu Yuan.'],
        '308': ['ye', '作为汉国将领转战河北，攻城略地。', 'Campaigns across Hebei as a general of Han, taking city after city.'],
        '310': ['ye', '在河北收罗汉族士人，组成“君子营”，以谋士张宾为谋主。冬天南渡黄河，转战河南、荆北。', 'Gathers Chinese scholars and officials into his “gentlemen’s camp”, with Zhang Bin as his chief adviser. In winter he crosses the Yellow River and campaigns south into Henan and Jing.'],
        '311a': ['ningping', '在宁平城追上司马越的送葬大军，以骑兵围射，十余万人几乎无一生还。他焚烧司马越的棺木，又推墙压死王衍。', 'At Ningping he catches the army escorting Sima Yue’s coffin and has his horsemen shoot it to pieces; of more than 100,000 men almost none survive. He burns Sima Yue’s coffin and has a wall pushed over on Wang Yan.'],
        '311b': ['mengcheng', '九月擒杀晋朝大将苟晞，吞并王弥的部众。', 'In the ninth month he captures and kills the Jin general Gou Xi, and takes over Wang Mi’s army.'],
        '312': ['xiangguo', '在葛陂受困于大雨和疫病，听从张宾建议北返，以襄国为都城，开始屯田积谷、设官治民。', 'Trapped by rain and disease at Gepi, he follows Zhang Bin’s advice, goes back north and makes Xiangguo his capital, settling farmers and appointing officials.'],
        '314': ['ji', '假意称臣，以献礼为名赶着牛羊进入蓟城，擒杀王浚，夺取幽州。', 'Pretends to submit to Wang Jun, drives herds into Ji as gifts, seizes and kills him, and takes You.'],
        '316': ['jinyang', '击败刘琨，夺取并州。', 'Beats Liu Kun and takes Bing.'],
        '318': ['xiangguo', '次年自立为赵王，史称后赵，330年称帝，333年去世。他目不识丁，却常让儒生为他读史书；听到郦食其劝刘邦分封六国后人时，他大惊：“此法当失，何得遂有天下！”', 'The next year he makes himself King of Zhao, emperor in 330, and dies in 333. He never learned to read, but had scholars read the histories to him; hearing that Li Yiji urged the founder of Han to restore the old kingdoms, he cried out that it would have lost him the empire.']
      }
    },
    /* The other rulers of Jin and of Liu Yuan's Han (later Zhao). rule: [state, place in its line of rulers];
       Sima Yan, Sima Rui and Liu Yuan carry rule too. The "next ruler" button sits on the card where each dies. */
    simazhong: {
      n: ['Sima Zhong', '司马衷'], zh: '司馬衷', ch: ['衷', '衷'], born: 259, died: 306, fac: 'jin', rule: ['jin', 2],
      life: {
        '268': ['luoyang', '晋武帝的次子，267年被立为太子。', 'Emperor Wu’s second son, made crown prince in 267.'],
        '272': ['luoyang', '娶贾充之女贾南风为太子妃。', 'Marries Jia Nanfeng, daughter of the minister Jia Chong.'],
        '290': ['luoyang', '四月父亲去世，他即位，是为晋惠帝；太后之父杨骏以太傅辅政。', 'His father dies in the fourth month and he takes the throne as Emperor Hui. Yang Jun, the empress dowager’s father, rules as regent.'],
        '291': ['luoyang', '贾后发动政变，杀杨骏。此后朝政由贾后掌握，而不是他。', 'Empress Jia has Yang Jun killed. From now on she, not he, governs.'],
        '296': ['luoyang', '《晋书·惠帝纪》记载，天下荒乱，百姓饿死，他听说后问：“何不食肉糜？”', 'The Book of Jin says that when he was told people were starving for want of grain, he asked, “Why don’t they eat meat porridge?”'],
        '299': ['luoyang', '贾后诬陷太子司马遹谋反，他下诏把太子废为庶人。', 'Empress Jia frames his son, the crown prince Sima Yu, for treason, and he signs the order deposing him.'],
        '301a': ['luoyang', '正月司马伦篡位，把他迁到金墉城，尊为“太上皇”。', 'In the first month Sima Lun takes his throne and moves him to the Jinyong fortress as “Retired Emperor”.'],
        '301b': ['luoyang', '四月司马伦败亡，他复位。', 'Sima Lun falls in the fourth month and he is restored.'],
        '304a': ['dangyin', '随东海王司马越北伐司马颖，在荡阴大败，面部受伤，侍中嵇绍以身护驾被杀，血溅帝衣。事后左右要洗衣，他说：“此嵇侍中血，勿去。”他被带到邺城。', 'Sent north with Sima Yue against Sima Ying, he is wounded in the face in the rout at Dangyin, where his attendant Ji Shao dies shielding him. When his servants want to wash the robe he says, “This is Attendant Ji’s blood. Do not wash it out.” He is taken to Ye.'],
        '304b': ['changan', '十一月被张方挟持到长安，处于司马颙的控制之下。', 'In the eleventh month Zhang Fang carries him off to Chang’an, into the hands of Sima Yong.'],
        '306': ['luoyang', '六月被迎回洛阳，十一月在洛阳去世，年四十八（虚岁）。《晋书》说有人怀疑是东海王司马越下毒。', 'Brought back to Luoyang in the sixth month, he dies there in the eleventh, aged forty-eight by Chinese count. The Book of Jin says some suspected Sima Yue of poisoning him.', 1]
      }
    },
    simachi: {
      n: ['Sima Chi', '司马炽'], zh: '司馬熾', ch: ['炽', '炽'], born: 284, died: 313, fac: 'jin', rule: ['jin', 3],
      life: {
        '289': ['luoyang', '284年出生，晋武帝的第二十五子。', 'Born in 284, the twenty-fifth son of Emperor Wu.'],
        '304b': [null, '司马颖被废去皇太弟之位后，他被立为皇太弟，成为惠帝的继承人。', 'When Sima Ying is stripped of his title as heir, he is named heir to his brother, Emperor Hui, in his place.'],
        '306': ['luoyang', '十一月惠帝去世，他即位，是为晋怀帝。', 'When Emperor Hui dies in the eleventh month he takes the throne as Emperor Huai.'],
        '307': ['luoyang', '想亲自理政，与掌握大权的东海王司马越渐生矛盾。', 'He wants to govern for himself, and falls out with Sima Yue, who holds the real power.'],
        '311a': ['luoyang', '下诏宣布司马越的罪状。司马越在项城忧惧病死，他的大军在宁平被石勒全歼。', 'He issues an edict denouncing Sima Yue. Yue dies of worry at Xiang, and his army is wiped out by Shi Le at Ningping.'],
        '311b': ['pingyang', '六月洛阳陷落，他出逃被俘，被押到平阳，刘聪封他为会稽郡公。', 'When Luoyang falls in the sixth month he is caught trying to escape and taken to Pingyang, where Liu Cong makes him Duke of Kuaiji.'],
        '313': ['pingyang', '正月刘聪大宴群臣，命他穿青衣为众人斟酒，晋朝旧臣见了放声痛哭。刘聪厌恶此事，二月毒杀了他，年三十（虚岁）。', 'At a New Year feast Liu Cong makes him pour wine in a servant’s blue robe, and the Jin officials present weep aloud. Displeased, Liu Cong has him poisoned in the second month.', 1]
      }
    },
    simaye: {
      n: ['Sima Ye', '司马邺'], zh: '司馬鄴', ch: ['邺', '邺'], born: 300, died: 318, fac: 'jin', rule: ['jin', 4],
      life: {
        '300': [null, '出生，晋武帝之孙，吴王司马晏之子，后来过继给秦王司马柬。', 'Born, a grandson of Emperor Wu and son of the Prince of Wu; he is later made heir to his uncle, the Prince of Qin.'],
        '311b': [null, '洛阳陷落时他逃出城，辗转往关中去。', 'He escapes when Luoyang falls and makes his way west.'],
        '312': ['changan', '晋军收复长安，九月他在长安被立为皇太子。', 'Jin troops retake Chang’an, and in the ninth month he is set up there as crown prince.'],
        '313': ['changan', '四月得知怀帝死讯，他在长安即位，是为晋愍帝。', 'In the fourth month the news of Emperor Huai’s death arrives, and he takes the throne at Chang’an as Emperor Min.'],
        '314': ['changan', '长安残破，《晋书》说城中“户不盈百”，公私车辆总共只有四辆。', 'Chang’an is a ruin: the Book of Jin says it has fewer than a hundred households, and only four carriages, public or private.'],
        '316': ['changan', '刘曜围城，城中粮尽，十一月他乘羊车、口衔玉璧、带着棺材出城投降，被押往平阳。', 'Besieged by Liu Yao until the food runs out, in the eleventh month he surrenders, riding a goat cart with a jade disc in his mouth and a coffin carried behind him. He is taken to Pingyang.'],
        '318': ['pingyang', '刘聪出猎时令他执戟前导，宴会上又让他斟酒洗杯，晋朝旧臣痛哭失声。317年十二月刘聪杀了他，年十八（虚岁）。', 'Liu Cong makes him march ahead of the hunt carrying a halberd, and pour wine and wash cups at feasts; the Jin officials there weep. Liu Cong has him killed in the twelfth month of 317, early in 318 by the Western calendar.', 1]
      }
    },
    liuhe: {
      n: ['Liu He', '刘和'], zh: '劉和', ch: ['和', '和'], born: null, died: 310, fac: 'hanzhao', rule: ['han', 2],
      life: {
        '310': ['pingyang', '刘渊的长子和太子。七月父亲死后即位，听信谗言，要除掉手握重兵的弟弟们，先攻刘聪，反被刘聪攻破宫城，即位七天就被杀。', 'Liu Yuan’s eldest son and heir. He succeeds in the seventh month and, urged to strike first at his brothers who command the armies, attacks Liu Cong. Liu Cong storms the palace and kills him, a week into his reign.', 1]
      }
    },
    liucong: {
      n: ['Liu Cong', '刘聪'], zh: '劉聰', ch: ['聪', '聪'], born: null, died: 318, fac: 'hanzhao', rule: ['han', 3],
      life: {
        '304b': ['lishi', '刘渊的第四子，随父起兵，是汉国的主将之一。', 'Liu Yuan’s fourth son, who rises with his father and is one of his chief generals.'],
        '310': ['pingyang', '309年两次领兵进攻洛阳，都没有攻下。310年七月兄长刘和对他动手，他攻入宫中杀死刘和，自己即位。', 'He leads both failed attacks on Luoyang in 309. In the seventh month of 310 his brother Liu He moves against him; he storms the palace, kills Liu He and takes the throne.'],
        '311b': ['pingyang', '派刘曜、王弥、石勒攻陷洛阳，俘虏晋怀帝。', 'His generals Liu Yao, Wang Mi and Shi Le take Luoyang and capture Emperor Huai.'],
        '313': ['pingyang', '让晋怀帝穿青衣斟酒，随后毒杀了他。', 'He makes Emperor Huai pour wine in a servant’s robe, then has him poisoned.'],
        '316': ['pingyang', '刘曜攻下长安，晋愍帝投降，西晋灭亡。', 'Liu Yao takes Chang’an and Emperor Min surrenders. Western Jin is finished.'],
        '318': ['pingyang', '杀死晋愍帝后不久，七月病逝。', 'Soon after having Emperor Min killed, he dies of illness in the seventh month.', 1]
      }
    },
    liucan: {
      n: ['Liu Can', '刘粲'], zh: '劉粲', ch: ['粲', '粲'], born: null, died: 318, fac: 'hanzhao', rule: ['han', 4],
      life: {
        '317': ['pingyang', '刘聪之子。他诬陷皇太弟刘乂谋反，刘乂被废后遇害，他被立为皇太子。', 'Liu Cong’s son. He has the emperor’s brother and heir, Liu Yi, framed for treason; Liu Yi is deposed and killed, and Liu Can becomes crown prince.'],
        '318': ['pingyang', '七月即位，把朝政交给岳父靳准。八月靳准发动政变，杀了他和平阳的刘氏宗族。', 'He takes the throne in the seventh month and leaves government to his father-in-law Jin Zhun, who in the eighth month kills him and the Liu clan in Pingyang.', 1]
      }
    },
    liuyao: {
      n: ['Liu Yao', '刘曜'], zh: '劉曜', ch: ['曜', '曜'], born: null, died: 329, fac: 'hanzhao', rule: ['han', 5],
      life: {
        '304b': ['lishi', '刘渊的族侄，自幼由刘渊抚养，随他起兵。', 'Liu Yuan’s kinsman, raised by him from childhood, who rises with him.'],
        '311b': ['luoyang', '与王弥、石勒攻破洛阳，俘虏晋怀帝，纵兵烧掠。', 'With Wang Mi and Shi Le he takes Luoyang and captures Emperor Huai; his men burn and loot the city.'],
        '316': ['changan', '围攻长安，迫使晋愍帝出降。', 'He besieges Chang’an until Emperor Min surrenders.'],
        '318': ['changan', '靳准之乱后，他在十月即皇帝位，随后平定靳准。次年定都长安，改国号为赵。329年被石勒俘杀。', 'After Jin Zhun’s coup he declares himself emperor in the tenth month and destroys Jin Zhun. The next year he makes Chang’an his capital and renames the state Zhao. Shi Le captures and kills him in 329.']
      }
    }
  }
};
