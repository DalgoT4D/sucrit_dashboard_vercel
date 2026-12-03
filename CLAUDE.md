# CLAUDE.md

Static SuCRIT dashboard on Vercel. See README.md for the overview; this file is what to know before editing.

## Layout and where to change what
See the tree in README.md. There is no build step; `index.html` links plain scripts that share globals.

| To change | Edit |
|---|---|
| A colour, or a section tint | `css/tokens.css` (CSS) and `js/config/colors.js` (colours used in JS charts) |
| Card, hero, KPI, label styling | `css/components.css` |
| Chart styling | `css/charts.css`; D3 chart code is in `js/lib/charts.js` |
| Mobile behaviour | `css/responsive.css` |
| A number | the Google Sheet (indicators 1, 3, 3A), else `js/data/indicators.js` / `EXTRA` in `js/config/model.js` |
| Sidebar order, names, units | `js/config/pages.js` |
| One indicator page | its file in `js/pages/` |
| Overview blocks | `js/pages/overview.js` and `js/components/` |
| Nav, filters, scroll behaviour | `js/app/` |

**Script order matters** (set in `index.html`): data (incl. sheet-snapshot before sheet), config/model, colors, lib, components, pages, then `config/pages.js` (it references page render functions at load), app, export, and `boot.js` last. A new page file goes in the pages group, before `config/pages.js`. Top-level code must not call functions from files that load later; do start-up work in `boot.js`.

## Rules that matter
- **Scroll:** in-page changes call `render()` with no argument, which keeps scroll position. Only navigation uses `go()`, which jumps to top. Do not call `window.scrollTo` yourself after a redraw.
- **Live data:** the sheet feeds indicators 1, 3 and 3A. Read values through `sheetNum(indicator, region, year, metricPrefix)`. `SHEET` starts as `js/data/sheet-snapshot.js` and is replaced when `/api/sheet` responds; `syncFromSheet()` then copies indicators 3 and 3A into `D[geo].gen` and `D[geo].ei`. After the sheet changes, refresh the snapshot with `node scripts/update-snapshot.mjs`. Use the plain CSV export, not gviz (it blanks cells).
- **Placeholders:** pages with no data use `p_await`, which shows only the title and a "Placeholder · Data currently not available" box. Do not add explanatory text there.
- **Colours:** page tint comes from `html[data-sec]` (set in `render()`), via `--page`. Cards use `--panel` (white). Navy is the brand colour. Energy-source colours (solar, wind, hydro, bio, nuclear) are reserved for those sources, and rose is for transport.
- **Corners:** boxes use a 10px radius (same as the `.ovr` Overview button). Grouped panels (`.kgrid`, `.detail-top`, `.two`) round the outer block with `overflow:hidden`, and their inner cards stay square.
- **Copy:** no "on track" claims on the overview. The narrative is national monitoring plus implementation in six states.
- Keep the page working as a plain local file (no server): anything using `/api/sheet` needs a fallback.

## Charts (D3)
Charts are built with D3 v7.9.0 (`js/vendor/d3.min.js`, loaded first in `index.html`). Each chart function returns an HTML/SVG string by building a detached element with D3 and returning its `outerHTML` (`D3U.out(sel)`), so pages still drop charts into templates. Reusable ones are in `js/lib/charts.js` (`spark`, `trend`, `ring`, `rail`, `rankBars`, `rankBarsAsc`); others sit next to their page or component (`stackArea`, `containment`, `builtUsed`, `fumeCloud`, `mapBlock`). Hover text goes in a `data-tip` attribute, which `render()` wires up after each redraw.
For live interaction (hover that follows a line, brushing, transitions), build the chart into the page after `render()` runs instead of returning a string, and re-bind it on each redraw.
The India map still uses pre-drawn state paths (`js/data/map-shapes.js`); D3 only colours them. A GeoJSON/TopoJSON boundary file would allow `d3.geoPath`.

## Checking changes
- Syntax: `for f in js/*.js js/*/*.js; do node --check $f; done`.
- Pages: render each entry of `PAGES` in a probe page and look for errors. Visual: headless Chrome, for example `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --window-size=1400,900 --virtual-time-budget=3000 --screenshot=out.png file://$PWD/index.html`.
- Live data: `npx vercel dev`. Opening the file directly shows the snapshot.

## Known gaps
- Indicators other than 1, 3 and 3A are still hard-coded and may be stale. Compare 2, 2A and 2B against the sheet next.
- The `SHORT` map (UP, MH, TN) remains in the code. Bracketed state abbreviations were removed from map callouts.
