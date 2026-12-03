# SuCRIT Dashboard

A static dashboard tracking India's clean energy transition nationally and in the six SuCRIT states (Assam, Bihar, Uttar Pradesh, Odisha, Maharashtra, Tamil Nadu). Deployed on Vercel.

## Structure

```
index.html            page shell only: links the CSS and scripts in order
css/                  tokens (all colours), base, layout, components, charts, widgets, visuals, responsive
js/data/              indicators.js (values), map-shapes.js (state outlines), sheet.js + sheet-snapshot.js (Google Sheet link)
js/config/            model.js (years, states, selection), colors.js (colour rules), pages.js (sidebar registry)
js/lib/               icons.js, format.js, charts.js (D3 chart templates)
js/vendor/            d3.min.js (D3 v7.9.0, copied in so the page works offline)
js/components/        reusable blocks: emissions visuals, overview visuals, map
js/pages/             one file per page (overview, capacity, elec, co2, ev, storage, capital, bus, emissions, shared)
js/app/               nav.js (sidebar + filters), router.js (go / render)
js/export.js          CSV downloads
js/boot.js            start-up, loads last
api/sheet.js          Vercel function that reads the Google Sheet
lib/sheet-csv.js      CSV fetch + parse shared by the function and the snapshot script
scripts/              update-snapshot.mjs (refreshes js/data/sheet-snapshot.js)
img/, sucrit-logo-t.png
```

There is no build step. Charts are drawn with D3 (loaded from `js/vendor/`). Scripts are plain `<script>` tags that share globals, so the dashboard still opens as a local file. Order in `index.html` matters.

## Pages

- **Overview**: headline emissions metric, six programme headline cards, capacity map, and mini charts.
- **Indicators**, grouped in the sidebar: Emissions, Clean power, Transport, Finance, Policy & learning. Pages without data show a "Placeholder" box.
- Each indicator page has a CSV download, and the sidebar has a download for all data.

## Live data from Google Sheets

These indicators are read from the **Master Sheet** tab of the SuCRIT indicators Google Sheet, not hard-coded:
- **1**: emissions intensity of GDP vs 2005 (overview headline, Emissions intensity page)
- **3**: non-fossil share of electricity generation (Non-fossil generation page, map, overview)
- **3A**: power-sector emissions intensity (CO₂ per unit page, Emissions intensity page)

How it works:
- The browser can't read Google's CSV export directly (no CORS headers), so `api/sheet.js` fetches the tab, parses it, and returns JSON. Responses are cached for 5 minutes. It uses the plain CSV export, not the gviz endpoint, because gviz blanked the Year column for some indicators.
- `js/data/sheet.js` copies the sheet values for indicators 3 and 3A into the dashboard data (`syncFromSheet`) and re-draws when live rows arrive.
- If `/api/sheet` can't be reached (for example when opening `index.html` as a local file), the page uses `js/data/sheet-snapshot.js`, an offline copy of the sheet. Refresh it with `node scripts/update-snapshot.mjs`.
- The sheet must stay shared as **"Anyone with the link can view"**. Optional env vars `SHEET_ID` and `SHEET_GID` override the sheet and tab.
- To read another indicator, add it to `KEEP` in `scripts/update-snapshot.mjs`, then use `sheetNum(indicator, region, year, metricPrefix)`. Other indicators are still hard-coded in `js/data/indicators.js` and `EXTRA` in `js/config/model.js`.

## Running locally

- Static only (uses the snapshot): open `index.html` in a browser.
- With the live sheet: `npx vercel dev`, then open the printed URL.

## Deploying

Push to the connected Vercel project. No build command is needed, and the root is served as static files with `api/` as functions.

## Known gaps

- Indicators other than 1, 3 and 3A are not yet linked to the sheet (capacity, storage, investment, EV and bus values are hard-coded and may be out of date).
- 2026 state generation shares in indicator 3 cover April to August only, so they can sit above a full-year share.
