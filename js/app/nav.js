/* Sidebar and year/state filter dropdowns. */
/* ===================== SIDEBAR + FILTERS ===================== */
function buildNav(){
  let h="",lastGrp="__INIT__",open=false,gnum=0;
  PAGES.forEach(p=>{
    if(p.id==="home"){ h+=`<button class="ovr${view==="home"?" on":""}" data-id="home">${svg("grid")}Overview</button><div class="ovr-sep">Indicators</div>`; lastGrp=p.grp; return; }
    if(p.grp!==lastGrp){
      if(open)h+="</div>";
      if(p.grp){const gi=GRPINFO[p.grp]||{};h+=`<button class="navgrp" data-id="${gi.first||""}" style="color:${gi.c||"var(--ink)"}"><span>${p.grp}</span></button>`;}
      h+=`<div class="nav">`; open=true; lastGrp=p.grp;
    }
    const nm=p.nn||p.n;
    h+=`<button data-id="${p.id}" class="${p.id===view?"on":""}">${nm}${p.unit?`<span class="unit">${p.unit}</span>`:""}${p.mock?'<span class="pend" title="data pending"></span>':""}</button>`;
  });
  if(open)h+="</div>";
  const nav=document.getElementById("nav"); nav.innerHTML=h;
  nav.querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.id));
}
function fdrops(stateAware){
  const yo=YEARS.map(y=>`<option value="${y}" ${y===year?"selected":""}>Year ${y===2026?"2026":y}</option>`).join("");
  const so=GEOS.map(g=>`<option value="${g}" ${g===geo?"selected":""}>${g==="National"?"India (All States)":g}</option>`).join("");
  return `<div class="fdrops">${stateAware?`<div class="fdrop"><select id="selState" aria-label="State">${so}</select></div>`:""}<div class="fdrop"><select id="selYear" aria-label="Year">${yo}</select></div></div>`;
}
