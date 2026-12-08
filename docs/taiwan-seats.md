# Taiwan, seat by seat (臺灣選區誌)

Page: `html/explainers/taiwan-seats.html`. Chinese only. The site listing is in English and says so.

## Files

| File | Holds | Made by |
|---|---|---|
| `js/taiwan-seats.js`, `css/taiwan-seats.css` | The page itself. Map styles are scoped under `#ts` | Hand |
| `js/taiwan-seats-results.js`, `js/taiwan-seats-geo.js` | Results and boundaries | `node scripts/build-taiwan-seats.mjs` (needs a network connection) |
| `js/taiwan-seats-reasons.js` | Sourced causes, by contest | Hand |
| `js/taiwan-seats-recall.js` | The 2025 recall votes (31 legislators, plus Hsinchu City's mayor in that district's entry) | Hand. The Commission's database lists these votes but has no figures; every number was checked against its notices, linked in the file |
| `js/taiwan-seats-stories.js` | The three full stories (Taichung 2, Kaohsiung mayor, Taipei mayor) and the sources | Hand |
| `js/taiwan-seats-platforms.js`, `js/taiwan-seats-towns.js` | What winners proposed. Not evidence of why they won | Taiwan Policy Atlas and official bulletins |
| `data/taiwan-seats/` | Boundary files the build script reads | taiwan-atlas |

The first version, with its English text, is in `drafts/taiwan-seats-original/` (not tracked by git).

## Links

`#/<level>/<year>/<seat>/<event>`; the last two parts are optional. Levels: `ly`, `recall`, `head`, `pres`, `council`, `town`.

Township heads (`town`) work the same way: the county map is coloured by the party holding most township heads, and a county opens on the townships that elect one. A county with only one (Taichung: Heping) goes straight to it. Six-city districts other than the mountain indigenous ones are appointed and stay grey.

The recall map (`recall`) has no tab of its own: it is the "2025罷免" button at the end of the legislature's year buttons, and any year button there goes back to the legislature. Each of the 31 recalled seats also carries the vote as a step in its own timeline (`recallStep` in `js/taiwan-seats.js`), as the Kaohsiung story does for Han Kuo-yu. The Commission has no township figures for 2025, so that step shades the whole seat; if township results turn up, colour by township the way `drawScene` does for 2020. The recall map shows today's legislative districts, shaded by the share voting against the recall. A district opens on its vote(s), with a link to that seat's legislative history. The Taichung 2 and Taipei mayor stories already carry the 2025 recall as a step.

The legislature (`ly`) opens on a county map, coloured by the party that won most of each county's district seats (`seats` in each `ly` year of the results, counted from every seat, so older years with different boundaries still add up). `#/ly/<year>/<county>` opens one county on its districts; a one-seat county goes straight to its seat.

## Rules for causes

```
"level/year/seat": { facts: [[text, [source]]], why: [[side, grade, who, basis, text, [source]]] }
```

`pres/<year>/*` applies to the whole country. `pres/<year>/<county>` holds what a source says about that county; the panel shows it first, under its own heading, then the national causes. If a county has none, the panel says so. `side` is `W` (why the winner won), `L` (why the loser lost) or `X` (another candidate, president only).

| Grade | Shown as | Use when |
|---|---|---|
| `data` | 有數據支持 | A poll, survey or voting study tested this cause for this contest |
| `view` | 分析者或媒體的看法 | A scholar, reporter or commentator said so without testing it |
| `self` | 候選人或政黨自己的說法 | The candidate or party said so |

- Never grade higher than the source supports.
- Vote arithmetic and policies are not causes. They have their own sections.
- If no source explains a result, add nothing. The page then says so.

## Known gaps

- Taipei mayor story: events between elections carry an "effect on each side" list (`impact` in `js/taiwan-seats-stories.js`): `[who, party, up|down|mixed|unclear, grade, who says so, basis, text, [sources]]`, graded like causes. An empty list prints that no source assessed the event. The 2026 poll chart reads `polls`; most figures come from Wikipedia's poll table, and the May, August and October TVBS and TPOC numbers were checked against the original reports. Events run from the 1994 DPP primary onward; several 1994–2006 steps rest on Wikipedia, and some sources were unreachable (Taiwan Review 1999, SCMP, The Diplomat), so their claims are left out.

- Presidential county causes exist only for 2024, in Hsinchu County, Taipei, Hualien and Taitung (Kinmen has background only). Hualien and Taitung rest on a 2023 article about indigenous villages in general.
- Most legislative and township results have no researched cause. Councils have none.
- Platforms are missing for some early mayors, and for township heads before 2022.
- 2026: the Commission certified mayors, magistrates and councillors on 4 December 2026 (rebuilt 6 December, numbers unchanged). Court recounts are under way for the Yunlin and Hualien magistrates; the page flags those two. When the courts finish, rebuild, update their facts in `js/taiwan-seats-reasons.js`, and remove the two-county check in `autoStory` and the recount line in the key box (`js/taiwan-seats.js`). Township heads are certified by county commissions and have not been checked.
- Indigenous and party-list legislators are not covered.
- Three Kaohsiung steps (1994, 2006 and the 2007 recount) rest partly on Wikipedia.
- Boundaries date from 2021. An older legislative seat that shares under 90% of its electors with today's is hatched.
