/* Google Sheet link: snapshot rows, lookup helper, live loader (loadSheet, called from boot.js). */
/* ===================== live data: Google Sheet "Master Sheet" tab (via /api/sheet) ===================== */
let SHEET={rows:[{"Indicator": "1", "Region": "National", "Year": "2023", "Metric": "Reduction in GHG emissions intensity of GDP % (base: 2005)", "Value": "38.7%", "Units": "%", "Source": "", "Definition": "NDC trajectory: reduction in GHG emissions intensity of GDP vs 2005 (%)", "Comments": "Mandatory"}, {"Indicator": "1", "Region": "National", "Year": "2024", "Metric": "Reduction in GHG emissions intensity of GDP % (base: 2005)", "Value": "39.6%", "Units": "%", "Source": "", "Definition": "", "Comments": "Mandatory"}, {"Indicator": "1", "Region": "National", "Year": "2025", "Metric": "Reduction in GHG emissions intensity of GDP % (base: 2005)", "Value": "40.5%", "Units": "%", "Source": "", "Definition": "", "Comments": "Mandatory"}, {"Indicator": "1", "Region": "National", "Year": "2026", "Metric": "Reduction in GHG emissions intensity of GDP % (base: 2005)", "Value": "41.4%", "Units": "%", "Source": "", "Definition": "", "Comments": "Mandatory"}, {"Indicator": "1", "Region": "National", "Year": "2030", "Metric": "Reduction in GHG emissions intensity of GDP % (base: 2005)", "Value": "45.0%", "Units": "%", "Source": "", "Definition": "", "Comments": "Mandatory"}, {"Indicator": "1", "Region": "National", "Year": "2035", "Metric": "Reduction in GHG emissions intensity of GDP % (base: 2005)", "Value": "47.0%", "Units": "%", "Source": "", "Definition": "", "Comments": "Mandatory - NDC 2031-35"}, {"Indicator": "1", "Region": "National", "Year": "2050", "Metric": "Reduction in GHG emissions intensity of GDP % (base: 2005)", "Value": "", "Units": "%", "Source": "", "Definition": "", "Comments": "Mandatory - WRI/NITI"}, {"Indicator": "1", "Region": "National", "Year": "2070", "Metric": "Reduction in GHG emissions intensity of GDP % (base: 2005)", "Value": "", "Units": "%", "Source": "", "Definition": "", "Comments": "Mandatory - WRI/NITI"}],live:false,fetched:"snapshot 1 Dec 2026"};
function sheetNum(ind,region,yr,metricStart){
  const r=SHEET.rows.find(x=>x.Indicator===String(ind)&&x.Region===region&&x.Year===String(yr)&&x.Metric.startsWith(metricStart));
  if(!r||r.Value==null||r.Value==="")return null;
  const n=parseFloat(String(r.Value).replace(/[%,\s]/g,"")); return isNaN(n)?null:n;
}
const GHGM="Reduction in GHG emissions intensity";
const ghgCut=y=>sheetNum(1,"National",y,GHGM);

/* Fetch the live sheet through the Vercel function. Called once from boot.js, after every script has loaded.
   On failure the embedded snapshot stays in use. */
function loadSheet(){
  fetch("/api/sheet").then(r=>r.ok?r.json():Promise.reject()).then(j=>{
    if(j&&j.rows&&j.rows.length){SHEET={rows:j.rows,live:true,fetched:j.fetched};if(view==="home")render();}
  }).catch(()=>{});
}
