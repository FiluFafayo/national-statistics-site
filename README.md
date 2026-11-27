# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/FiluFafayo/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/FiluFafayo/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Nusantara Data is a national statistics site for Indonesia: 8 headline indicators with 2015–2024 trends, data for all 38 provinces, and a province comparison tool. Every figure carries its source and year (BPS 2024, World Bank 2024); estimates are labelled as estimates.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the dashboard, indicators, provinces, province detail pages, and the compare tool are all hash routes in one static site.

## What it includes

- **Dashboard** — 8 headline indicators for 2024 (population, GDP, GDP per capita, inflation, unemployment, poverty, life expectancy, literacy), each with a 2015–2024 sparkline, a switchable trend chart, and a GDP-by-sector donut.
- **Indicators** — one page per indicator with a full trend chart and a yearly values table.
- **Provinces** — all 38 provinces in a searchable, sortable table (population, GRDP per capita, poverty, unemployment), each row linking to a province detail page with its own charts and national comparison.
- **Compare provinces** — pick 2–3 provinces and see four measures side by side in bar charts.
- **About** — sources, year, and what each tool does.

## How it is built

Static files under `app/`, no build step, no framework, no chart library, no webfonts, no network requests at all:

- `app/data.js` — all figures (indicators, 38 provinces, GDP sectors)
- `app/charts.js` — hand-rolled inline SVG charts (line, sparkline, bar, donut)
- `app/views.js` — page renderers for every hash route
- `app/main.js` — hash router and app shell
- `app/style.css`, `app/index.html` — styling and shell
- `main.ts` — the hand-in program (Node 22, stdlib only): copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`
- `serve.ts` — local static server for development

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=rwevgj6r&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
