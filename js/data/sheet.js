/* Google Sheet link ("Master Sheet" tab): lookup helper, and copying sheet values into the dashboard data.
   SHEET starts as the offline snapshot (js/data/sheet-snapshot.js) and is replaced by live rows from /api/sheet
   (loadSheet, called from boot.js). Indicators read from the sheet: 1 (headline), 3 (non-fossil generation share),
   3A (power-sector emissions intensity). Everything else is still hard-coded in js/data/indicators.js. */
let SHEET={rows:SHEET_SNAPSHOT.rows,live:false,fetched:SHEET_SNAPSHOT.fetched};

function sheetNum(ind,region,yr,metricStart){
  const r=SHEET.rows.find(x=>x.Indicator===String(ind)&&x.Region===region&&x.Year===String(yr)&&x.Metric.startsWith(metricStart));
  if(!r||r.Value==null||r.Value==="")return null;
  const n=parseFloat(String(r.Value).replace(/[%,\s]/g,"")); return isNaN(n)?null:n;
}
const GHGM="Reduction in GHG emissions intensity";           /* indicator 1 */
const GENM="Share of electricity generation from non-fossil";  /* indicator 3 */
const EIM="Power sector emissions intensity";                  /* indicator 3A */
const ghgCut=y=>sheetNum(1,"National",y,GHGM);

/* Overwrite D[geo].gen (indicator 3) and D[geo].ei (indicator 3A) with whatever the sheet has. Blank sheet cells keep the old value. */
function syncFromSheet(){
  GEOS.forEach(g=>[...YEARS,2030].forEach(y=>{
    const gen=sheetNum(3,g,y,GENM), ei=sheetNum(3,g,y,EIM)??sheetNum("3A",g,y,EIM);
    if(gen!=null) D[g].gen[y]=gen;
    if(ei!=null) D[g].ei[y]=ei;
  }));
}
syncFromSheet();

/* Fetch the live sheet through the Vercel function. Called once from boot.js, after every script has loaded.
   On failure the snapshot stays in use. */
function loadSheet(){
  fetch("/api/sheet").then(r=>r.ok?r.json():Promise.reject()).then(j=>{
    if(j&&j.rows&&j.rows.length){SHEET={rows:j.rows,live:true,fetched:j.fetched};syncFromSheet();render();}
  }).catch(()=>{});
}
