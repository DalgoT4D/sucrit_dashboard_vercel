/* Shared page pieces: page header (phead), ascending ranked bars, placeholder page (p_await). */
/* ===================== DETAIL PAGES ===================== */
function phead(p,sub){ return `<div class="phtop"><button class="backlink" data-go="home">${svg("back")}Overview</button><div class="phright"><button class="dlind" data-dl="${p.id}" title="Download this indicator's data (CSV)">${svg("dl")}Download data</button>${fdrops(p.state)}</div></div>
  <div class="phead"><h1>${p.n}${p.unit?`<span class="punit">${p.unit}</span>`:""}</h1><div class="psub">${sub}</div></div>`; }



function p_await(title,desc){
  return `<div class="phtop"><button class="backlink" data-go="home">${svg("back")}Overview</button><div class="phright"><button class="dlind" data-dl="${view}" title="Download this indicator's data (CSV)">${svg("dl")}Download data</button></div></div>
  <div class="phead"><h1>${title}</h1></div>
  <div class="await"><div class="at"><span class="awaitchip">Placeholder</span>Data currently not available</div></div>`;
}
