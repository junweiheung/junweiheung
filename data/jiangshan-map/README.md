# Jiangshan Atlas map data

This directory contains standard RFC 7946 GeoJSON exported from
[江山时序 / Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map),
commit `eaea62959a9ad0249ba774db3ba7842f2dc280ec`.

The export was generated with the upstream command:

```sh
node scripts/export_geojson.js <output-directory>
```

The `--with-prefectures` option was deliberately **not** used. Consequently,
this copy excludes the CHGIS/Hartwell-derived prefecture-level boundaries,
which upstream marks as non-redistributable.

## Contents

- `index.json`: dynasty phases and matching snapshot filenames.
- `snapshots/*.geojson`: historical polity and first-level region boundaries,
  covering 403 BCE through 1948 CE.
- `settlements.geojson`: historical settlements.
- `milestones.geojson`: dated historical events and places.
- `corridors.geojson`: walls, canals, roads and sea routes.
- `neighbors.geojson`: neighboring-country context.
- `modern/`: rivers, lakes and hydrographic labels.

## License and attribution

The exported project-authored data is licensed under GPL-3.0. Keep `LICENSE`
with redistributed copies and credit:

> 江山时序 Jiangshan Atlas — https://github.com/DeanChensj/jiangshan-map

Historical borders are schematic approximations, not surveyed or authoritative
boundaries. See `UPSTREAM_DATA_SOURCES.md` for the upstream provenance and
licensing notes.
