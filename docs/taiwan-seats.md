# Taiwan, seat by seat (臺灣選區誌)

Page: `html/explainers/taiwan-seats.html`. Chinese only. The site listing is in English and says so.

## Files

| File | Holds | Made by |
|---|---|---|
| `js/taiwan-seats.js`, `css/taiwan-seats.css` | The page itself. Map styles are scoped under `#ts` | Hand |
| `js/taiwan-seats-results.js`, `js/taiwan-seats-geo.js` | Results and boundaries | `node scripts/build-taiwan-seats.mjs` (needs a network connection) |
| `js/taiwan-seats-reasons.js` | Sourced causes, by contest | Hand |
| `js/taiwan-seats-stories.js` | The two full stories (Taichung 2, Kaohsiung mayor) and the sources | Hand |
| `js/taiwan-seats-platforms.js`, `js/taiwan-seats-towns.js` | What winners proposed. Not evidence of why they won | Taiwan Policy Atlas and official bulletins |
| `data/taiwan-seats/` | Boundary files the build script reads | taiwan-atlas |

The first version, with its English text, is in `drafts/taiwan-seats-original/` (not tracked by git).

## Links

`#/<level>/<year>/<seat>/<event>`; the last two parts are optional. Levels: `ly`, `head`, `pres`, `council`, `town`.

## Rules for causes

```
"level/year/seat": { facts: [[text, [source]]], why: [[side, grade, who, basis, text, [source]]] }
```

`pres/<year>/*` applies to the whole country. `side` is `W` (why the winner won) or `L` (why the loser lost).

| Grade | Shown as | Use when |
|---|---|---|
| `data` | 有數據支持 | A poll, survey or voting study tested this cause for this contest |
| `view` | 分析者或媒體的看法 | A scholar, reporter or commentator said so without testing it |
| `self` | 候選人或政黨自己的說法 | The candidate or party said so |

- Never grade higher than the source supports.
- Vote arithmetic and policies are not causes. They have their own sections.
- If no source explains a result, add nothing. The page then says so.

The counts table on the page updates itself. The counts in `js/articles.js` do not.

## Known gaps

- Most legislative and township results have no researched cause. Councils have none.
- Platforms are missing for some early mayors, and for township heads before 2022.
- 2026 results are provisional until the official announcement, due on 4 December 2026. Recounts were requested in Yunlin and Hualien. Rebuild afterwards, then remove the notices in the page and scripts.
- Indigenous and party-list legislators are not covered.
- Three Kaohsiung steps (1994, 2006 and the 2007 recount) rest partly on Wikipedia.
- Boundaries date from 2021. An older legislative seat that shares under 90% of its electors with today's is hatched.
