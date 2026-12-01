# CLAUDE.md

Static SuCRIT dashboard on Vercel. See README.md for the overview; this file is what to know before editing.

## Layout and where to change what
See the tree in README.md. There is no build step; `index.html` links plain scripts that share globals.

| To change | Edit |
|---|---|
| A colour, or a section tint | `css/tokens.css` (CSS) and `js/config/colors.js` (colours used in JS charts) |
| Card, hero, KPI, label styling | `css/components.css` |
| Chart styling | `css/charts.css`; chart code templates are in `js/lib/charts.js` |
| Mobile behaviour | `css/responsive.css` |
| A number | `js/data/indicators.js`, `EXTRA` in `js/config/model.js`, or the Google Sheet |
| Sidebar order, names, units | `js/config/pages.js` |
| One indicator page | its file in `js/pages/` |
| Overview blocks | `js/pages/overview.js` and `js/components/` |
| Nav, filters, scroll behaviour | `js/app/` |

**Script order matters** (set in `index.html`): data, config/model, sheet, colors, lib, components, pages, then `config/pages.js` (it references page render functions at load), app, export, and `boot.js` last. A new page file goes in the pages group, before `config/pages.js`. Top-level code must not call functions from files that load later; do start-up work in `boot.js`.

## Rules that matter
- **Scroll:** in-page changes call `render()` with no argument, which keeps scroll position. Only navigation uses `go()`, which jumps to top. Do not call `window.scrollTo` yourself after a redraw.
- **Live data:** read sheet values through `sheetNum(indicator, region, year, metricPrefix)`. `SHEET` starts as an embedded snapshot and is replaced when `/api/sheet` responds, then the home page re-renders. Keep the snapshot in step if the sheet's indicator 1 rows change.
- **Placeholders:** pages with no data use `p_await`, which shows only the title and a "Placeholder · Data currently not available" box. Do not add explanatory text there.
- **Colours:** page tint comes from `html[data-sec]` (set in `render()`), via `--page`. Cards use `--panel` (white). Navy is the brand colour. Energy-source colours (solar, wind, hydro, bio, nuclear) are reserved for those sources, and rose is for transport.
- **Corners:** boxes use a 10px radius (same as the `.ovr` Overview button). Grouped panels (`.kgrid`, `.detail-top`, `.two`) round the outer block with `overflow:hidden`, and their inner cards stay square.
- **Copy:** no "on track" claims on the overview. The narrative is national monitoring plus implementation in six states.
- Keep the page working as a plain local file (no server): anything using `/api/sheet` needs a fallback.

## Checking changes
- Syntax: `for f in js/*.js js/*/*.js; do node --check $f; done`.
- Pages: render each entry of `PAGES` in a probe page and look for errors. Visual: headless Chrome, for example `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --window-size=1400,900 --virtual-time-budget=3000 --screenshot=out.png file://$PWD/index.html`.
- Live data: `npx vercel dev`. Opening the file directly shows the snapshot.

## Known gaps
- `p_emissions` (Emissions intensity detail page) still shows the old 21.7% modelled-vs-BAU figure and hard-coded values. Rewrite it from the sheet.
- Indicators other than indicator 1 are still hard-coded.
- The `SHORT` map (UP, MH, TN) remains in the code. Bracketed state abbreviations were removed from map callouts.
