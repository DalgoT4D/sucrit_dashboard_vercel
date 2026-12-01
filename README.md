# SuCRIT Dashboard

A static dashboard tracking India's clean energy transition nationally and in the six SuCRIT states (Assam, Bihar, Uttar Pradesh, Odisha, Maharashtra, Tamil Nadu). Deployed on Vercel.

## Structure

```
index.html            page shell only: links the CSS and scripts in order
css/                  tokens (all colours), base, layout, components, charts, widgets, visuals, responsive
js/data/              indicators.js (values), map-shapes.js (state outlines), sheet.js (Google Sheet link)
js/config/            model.js (years, states, selection), colors.js (colour rules), pages.js (sidebar registry)
js/lib/               icons.js, format.js, charts.js (chart templates)
js/components/        reusable blocks: emissions visuals, overview visuals, map
js/pages/             one file per page (overview, capacity, elec, co2, ev, storage, capital, bus, emissions, shared)
js/app/               nav.js (sidebar + filters), router.js (go / render)
js/export.js          CSV downloads
js/boot.js            start-up, loads last
api/sheet.js          Vercel function that reads the Google Sheet
img/, sucrit-logo-t.png
```

There is no build step. Scripts are plain `<script>` tags that share globals, so the dashboard still opens as a local file. Order in `index.html` matters.

## Pages

- **Overview**: headline emissions metric, six programme headline cards, capacity map, and mini charts.
- **Indicators**, grouped in the sidebar: Emissions, Clean power, Transport, Finance, Policy & learning. Pages without data show a "Placeholder" box.
- Each indicator page has a CSV download, and the sidebar has a download for all data.

## Live data from Google Sheets

The overview headline (emissions intensity reduction vs 2005, indicator 1) is read from the **Master Sheet** tab of the SuCRIT indicators Google Sheet, not hard-coded.

- The browser can't read Google's CSV export directly (no CORS headers), so `api/sheet.js` fetches the tab, parses it, and returns JSON. Responses are cached for 5 minutes.
- If `/api/sheet` can't be reached (for example when opening `index.html` as a local file), the page falls back to a built-in snapshot of the indicator 1 rows.
- The sheet must stay shared as **"Anyone with the link can view"**.
- Environment variables (optional): `SHEET_ID` and `SHEET_GID` override the sheet and tab. Defaults are in `api/sheet.js`.
- To read more indicators from the sheet, use the `sheetNum(indicator, region, year, metricPrefix)` helper in `js/data/sheet.js`. Other indicators are still hard-coded in `js/data/indicators.js` and `EXTRA` in `js/config/model.js`.

## Running locally

- Static only (uses the snapshot): open `index.html` in a browser.
- With the live sheet: `npx vercel dev`, then open the printed URL.

## Deploying

Push to the connected Vercel project. No build command is needed, and the root is served as static files with `api/` as functions.

## Known gaps

- The Emissions intensity detail page still shows an older modelled figure (21.7% vs business-as-usual) and needs updating from the sheet.
- Most indicators besides indicator 1 are not yet linked to the sheet.
