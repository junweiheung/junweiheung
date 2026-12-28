/* Classical idioms / allusions (成语 · 典故) mapped to the historical figure they come from.
   Each entry: { idiom, person (id in PERSON_LABELS/PERSON_LORE), note, year? }.
   Searching the idiom text resolves to that person's chronicle. Hand-curated; only idioms
   with a well-attested single source figure are included (no fabricated attributions). */
window.PERSON_IDIOMS = [
  // 韩信 (Han Xin) — 与韩信相关的经典成语
  { idiom: '胯下之辱', person: 'hanxin', note: '少年受辱于淮阴屠中少年，忍胯下之辱', year: -210 },
  { idiom: '一饭千金', person: 'hanxin', note: '报答曾施饭的漂母以千金', year: -210 },
  { idiom: '国士无双', person: 'hanxin', note: '萧何荐韩信：诸将易得，至如信者，国士无双', year: -206 },
  { idiom: '明修栈道，暗度陈仓', person: 'hanxin', note: '佯修栈道，暗出陈仓袭取关中', year: -206 },
  { idiom: '明修栈道暗度陈仓', person: 'hanxin', note: '佯修栈道，暗出陈仓袭取关中', year: -206 },
  { idiom: '暗度陈仓', person: 'hanxin', note: '暗出陈仓奇袭关中', year: -206 },
  { idiom: '背水一战', person: 'hanxin', note: '井陉之战背水列阵破赵', year: -204 },
  { idiom: '置之死地而后生', person: 'hanxin', note: '井陉背水阵，陷之死地而后生', year: -204 },
  { idiom: '十面埋伏', person: 'hanxin', note: '垓下合围项羽', year: -202 },
  { idiom: '四面楚歌', person: 'xiangyu', note: '垓下被围，夜闻四面楚歌', year: -202 },
  { idiom: '多多益善', person: 'hanxin', note: '韩信将兵，多多益善（降为淮阴侯后与高祖论兵）', year: -201 },
  { idiom: '成也萧何，败也萧何', person: 'hanxin', note: '成于萧何之荐，败于萧何之谋', year: -196 },
  { idiom: '成也萧何败也萧何', person: 'hanxin', note: '成于萧何之荐，败于萧何之谋', year: -196 },
  { idiom: '妇人之仁', person: 'hanxin', note: '韩信评项羽，不能任贤授能', year: -206 },
  { idiom: '独当一面', person: 'hanxin', note: '张良荐韩信可独当一面', year: -205 },
  { idiom: '愚者千虑', person: 'hanxin', note: '广武君语：智者千虑必有一失，愚者千虑必有一得', year: -204 },

  // 项羽 (Xiang Yu)
  { idiom: '破釜沉舟', person: 'xiangyu', note: '巨鹿之战破釜沉舟，以示死战', year: -207 },
  { idiom: '沐猴而冠', person: 'xiangyu', note: '时人讥项羽：楚人沐猴而冠' },
  { idiom: '霸王别姬', person: 'xiangyu', note: '垓下别虞姬', year: -202 },
  { idiom: '取而代之', person: 'xiangyu', note: '见秦始皇出巡，曰：彼可取而代之' },
  { idiom: '无颜见江东父老', person: 'xiangyu', note: '乌江自刎，无颜见江东父老', year: -202 },

  // 刘邦 (Liu Bang)
  { idiom: '约法三章', person: 'liubang', note: '入关中与民约法三章', year: -206 },
  { idiom: '明修栈道', person: 'hanxin', note: '汉军佯修栈道（韩信之计）', year: -206 },

  // 刘禅 (Liu Shan)
  { idiom: '乐不思蜀', person: 'liushan', note: '降魏后答司马昭：此间乐，不思蜀', year: 263 },
  { idiom: '扶不起的阿斗', person: 'liushan', note: '后世讥蜀汉后主刘禅' },

  // 诸葛亮 (Zhuge Liang)
  { idiom: '三顾茅庐', person: 'zhugeliang', note: '刘备三顾草庐', year: 207 },
  { idiom: '鞠躬尽瘁', person: 'zhugeliang', note: '《后出师表》：鞠躬尽瘁，死而后已' },
  { idiom: '七擒七纵', person: 'zhugeliang', note: '南征孟获，七擒七纵' },
  { idiom: '空城计', person: 'zhugeliang', note: '街亭失守后设空城计退司马懿' },
  { idiom: '草船借箭', person: 'zhugeliang', note: '演义：赤壁前草船借箭' },

  // 曹操 (Cao Cao)
  { idiom: '望梅止渴', person: 'caocao', note: '行军缺水，诳军士前有梅林' },
  { idiom: '老骥伏枥', person: 'caocao', note: '《龟虽寿》：老骥伏枥，志在千里' },
  { idiom: '对酒当歌', person: 'caocao', note: '《短歌行》：对酒当歌，人生几何' },

  // 项羽/刘邦 鸿门
  { idiom: '项庄舞剑，意在沛公', person: 'xiangyu', note: '鸿门宴项庄舞剑', year: -206 },
  { idiom: '人为刀俎我为鱼肉', person: 'liubang', note: '鸿门宴樊哙语', year: -206 },

  // 其他名将/名士
  { idiom: '闻鸡起舞', person: 'zuti', note: '祖逖与刘琨闻鸡起舞' },
  { idiom: '中流击楫', person: 'zuti', note: '祖逖北伐渡江击楫而誓', year: 313 },
  { idiom: '枕戈待旦', person: 'liukun', note: '刘琨与祖逖共勉，枕戈待旦' },
  { idiom: '势如破竹', person: 'duyu', note: '杜预伐吴，兵势如破竹', year: 280 },
  { idiom: '堕泪碑', person: 'yanghu', note: '羊祜镇襄阳，百姓望碑堕泪' }
];
