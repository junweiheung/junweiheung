# Pre-Qin boundary data (西周 / 春秋 / 战国)

Real, open-licensed boundary snapshots for extending the atlas before its current
403 BCE floor. These are **actual researched polygons**, not hand-traced sketches.

## Sources

### Territory polygons (春秋/战国 state areas)
- **[Seshat Global History Databank — Cliopatria](https://github.com/Seshat-Global-History-Databank/cliopatria)**
- License: **CC-BY 4.0** (use, adapt, redistribute with attribution + note of changes)
- Academic dataset, 3400 BCE–2024 CE, ~1600 polities, EPSG:4326 polygons,
  each with Wikipedia/Wikidata links.
- Changes made here: subset to the China region, translated English names to Chinese
  labels (`name`), kept the English name in `name_en`.

### 春秋 city/state points (the "100+ states" point layer)
- **[QuinnyXu/chunqiu (经纬春秋)](https://github.com/QuinnyXu/chunqiu)** — `site/data/places.json`
- License: **MIT** (free use with attribution)
- 《左传》-sourced Spring-Autumn gazetteer: 104 geolocated places across 39 states
  (都城, 诸侯国, 城邑, 会盟地, 战场…), each with lat/lng, certainty, and a coord_basis
  citing 谭其骧《中国历史地图集》.
- Loaded into the 春秋 dynasty's `settlements` in `js/jiangshan-map-data.js` as labeled
  points (capitals get the 都城 marker). These are **approximate points, not surveyed
  borders** — consistent with the historical reality that 春秋 states held cities, not
  bordered territory.

Attribution to carry wherever these are shown:
> Boundaries derived from Seshat Cliopatria (CC-BY 4.0), clipped to China and relabeled.

## Files

| File | Era | Year | States |
|---|---|---|---|
| `preqin_xizhou_1000.geojson` | 西周 | 1000 BCE | 西周 (single entity, as modeled upstream) |
| `preqin_chunqiu_700.geojson` | 春秋早期 | 700 BCE | 17: 晋 秦 齐 宋 滕 陈 卫 曹 鲁 郑 蔡 邾 燕 徐 吴 楚 + 东周王畿 |
| `preqin_chunqiu_500.geojson` | 春秋晚期 | 500 BCE | 18 (adds 越) |
| `preqin_zhanguo_350.geojson` | 战国中期 | 350 BCE | 14: 韩 赵 魏 中山 齐 楚 秦 燕 越 鲁 宋 卫 徐 + 东周王畿 |

Cliopatria also has **夏 (Xia, ~2100 BCE)** and **商 (Shang, ~1600 BCE)** if you want to
go further back. Each state is finely time-sliced upstream (territory changes across
dozens of year ranges), so snapshots can be regenerated at any year — see the extract
script history in the chat / commit.

## Feature schema

| Property | Meaning |
|---|---|
| `name` | Chinese state label (晋/楚/齐…) |
| `name_en` | Cliopatria English name |
| `era` / `year` | Era label and snapshot year (negative = BCE) |
| `wikipedia` / `wikidata` | Upstream reference links (useful for citations) |
| `source` / `source_license` | `Seshat Cliopatria` / `CC-BY-4.0` |
| `status` | `import` (straight from source; refine if desired) |

## Caveats (honesty)

- Historical extents are **approximate** — Cliopatria says so itself, and this atlas
  already treats all its borders as "schematic approximations, not surveyed boundaries."
- 西周 at 1000 BCE is one polygon upstream (sub-states not individuated that early).
  The multi-state detail starts in the Spring & Autumn snapshots.

## Wired into the atlas (done)

春秋 is live in the atlas as a 5-phase era (770–476 BCE):

- **Snapshots**: `js/jiangshan-preqin-snapshots.js` merges `s_chunqiu_a..e` into
  `window.ATLAS_SNAPSHOTS` in the renderer's `{title, role, tint, anchor, shape}` format.
  Loaded in `html/jiangshan-atlas-ui.html` right after the private snapshots file.
- **Dynasty + phases + milestones**: added to `js/jiangshan-map-data.js`.
- **Timeline floor**: `js/jiangshan-atlas-ui.js` now derives `START_YEAR` from the
  earliest dynasty (−770) instead of a hardcoded −403.

| Phase snapshot | Anchor year | States | Character |
|---|---|---|---|
| `s_chunqiu_a` | 700 BCE | 17 | 诸侯并立 |
| `s_chunqiu_b` | 550 BCE | 17 | 晋楚争霸 |
| `s_chunqiu_c` | 500 BCE | 18 | 吴越崛起 (越 enters) |
| `s_chunqiu_d` | 450 BCE | 13 | 小国渐亡 |
| `s_chunqiu_e` | 404 BCE | 11 | 三家分晋前夜 |

### Still open
- 西周 (1000 BCE, single polygon upstream) and 夏/商 are available in Cliopatria but
  not yet wired.
- Phase anchor years follow Cliopatria's slice boundaries, not hand-tuned to each battle.
- The raw CC-BY snapshot GeoJSONs in this folder remain the source of record if you want
  to regenerate or refine.
