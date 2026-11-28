# NusaData — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dikrimuhammad291-ship-it/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dikrimuhammad291-ship-it/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: population, economy, provinces, education, and health — real published figures (BPS and ministries, each labelled with its year and source), canvas charts, sortable and filterable tables, a province comparison tool, and a working search, all as plain static files with no network requests. Works on desktop and on a phone.

## Pages

- **Beranda** — key indicators, population and GDP growth charts, highlights
- **Penduduk** — population 2015–2024 (line/bar toggle), age-structure donut, yearly table
- **Ekonomi** — GDP growth / sector / trade chart tabs, poverty, unemployment, inflation, trade table
- **Provinsi** — top-10 population chart, sortable + filterable province table, two-province comparison
- **Pendidikan & Kesehatan** — education and health indicator tables with reading notes
- **Sumber Data** — full source list and methodology

## How to run

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no dependencies. `app/` is served as-is.

## How to hand in (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` library.

## License

MIT — see `LICENSE`.
