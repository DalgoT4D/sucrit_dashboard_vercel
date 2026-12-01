/* Shared page pieces: page header (phead), ascending ranked bars, placeholder page (p_await). */
/* ===================== DETAIL PAGES ===================== */
function phead(p,sub){ return `<div class="phtop"><button class="backlink" data-go="home">${svg("back")}Overview</button><div class="phright"><button class="dlind" data-dl="${p.id}" title="Download this indicator's data (CSV)">${svg("dl")}Download data</button>${fdrops(p.state)}</div></div>
  <div class="phead"><h1>${p.n}${p.unit?`<span class="punit">${p.unit}</span>`:""}</h1><div class="psub">${sub}</div></div>`; }

function rankBarsAsc(fn,unit,sel,col){
  col=col||css("--accent");
  const rows=GEOS.map(g=>({g,v:fn(g)})).filter(r=>r.v!=null).sort((a,b)=>a.v-b.v);
  const mx=Math.max(...rows.map(r=>r.v))||1, hasSel=rows.some(r=>r.g===sel);
  return `<div class="rank">`+rows.map(r=>{const on=(r.g===sel)||!hasSel;return `<div class="rbar2 ${r.g===sel?"me":""}">
    <span class="rl">${r.g==="National"?"India":r.g}</span>
    <div class="rt" data-tip="<b>${r.g==="National"?"India":r.g}</b><br>${fmt(r.v,0)}${unit}"><b style="width:${(r.v/mx*100).toFixed(1)}%;background:${on?col:mix(col,"#ffffff",.5)}"></b></div>
    <span class="rvn tnum">${fmt(r.v,0)}<small style="color:var(--ink-3);font-weight:600"> ${unit}</small></span></div>`;}).join("")+`</div>`;
}

function p_await(title,desc){
  return `<div class="phtop"><button class="backlink" data-go="home">${svg("back")}Overview</button><div class="phright"><button class="dlind" data-dl="${view}" title="Download this indicator's data (CSV)">${svg("dl")}Download data</button></div></div>
  <div class="phead"><h1>${title}</h1></div>
  <div class="await"><div class="at"><span class="awaitchip">Placeholder</span>Data currently not available</div></div>`;
}
