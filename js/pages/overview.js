/* Overview page and its photo tiles. */
/* ===================== OVERVIEW ===================== */
function headlineHead(title,sub,goId){
  return `<div class="seclab"><h2>${title}</h2>${goId?`<button class="vdetail" data-go="${goId}">View detail ${svg("chev")}</button>`:`<span>${sub}</span>`}</div>`;
}

function renderHome(){
  const cut=ghgCut(year), goal=ghgCut(2030)||45, gmax=50;
  const kpis=[
    {id:"capacity",ic:"bolt",n:"Non-fossil installed capacity",tag:"built",v:fmt(D.National.total[2026],1),u:"GW",series:sSeries("total","National").map(s=>s.v),cur:D.National.total[2026],tgt:500,foot:"500 GW by 2030",st:"reported"},
    {id:"elec",ic:"plug",n:"Non-fossil electricity generated",tag:"generated",v:fmt(D.National.gen[2026],1),u:"%",series:sSeries("gen","National").map(s=>s.v),cur:D.National.gen[2026],tgt:41,foot:"41% by 2030",st:"reported"},
    {id:"storage",ic:"batt",n:"Storage: working vs tendered",v:fmt(EXTRA.storWork[3],1),u:"GWh",series:EXTRA.storWork,cur:EXTRA.storWork[3],tgt:EXTRA.storOrder[3],foot:"of 284 tendered",st:"reported"},
    {id:"ev",ic:"car",n:"Electric vehicles",v:fmt(EXTRA.ev.National[3],1),u:"%",series:EXTRA.ev.National,cur:EXTRA.ev.National[3],tgt:30,foot:"30% by 2030",st:"mock"},
    {id:"bus",ic:"bus",n:"Electric buses",v:fmt(EXTRA.busShare[3],1),u:"%",series:EXTRA.busShare,cur:EXTRA.busShare[3],tgt:40,foot:"of bus sales",st:"mock"},
    {id:"capital",ic:"coin",n:"Investor engagement",v:"$"+fmt(EXTRA.inv.mobilised,0),u:"m",series:[0,10,20,32.3],cur:EXTRA.inv.mobilised,tgt:EXTRA.inv.announced,foot:"of $325m announced",st:"reported"}
  ];
  const kcards=kpis.map(k=>{
    const pct=Math.min(100,k.cur/k.tgt*100);
    return `<div class="kpi" data-go="${k.id}">
      <span class="gochev">${svg("chev")}</span>
      <div class="kh"><span class="kn">${k.n}</span>${k.tag?`<span class="ktag" style="color:${pcol(k.id)};border-color:${pcol(k.id)}44">${k.tag}</span>`:""}</div>
      <div class="kv tnum">${k.v}<small>${k.u}</small></div>
      <div class="kspark">${spark(k.series,pcol(k.id))}</div>
      <div class="kfoot">${k.st==="reported"?"":`<span>${conf(k.st)}</span>`}<span>${Math.round(pct)}% · ${k.foot}</span></div>
      <div class="dist"><i style="width:${pct}%;background:${pcol(k.id)}"></i></div>
    </div>`;
  }).join("");

  return `
  <div style="display:flex;justify-content:flex-end;align-items:flex-end;margin-bottom:28px">
    ${fdrops(false)}
  </div>
  <div class="hero">
    <div class="hero-row">
      <div>
        <h1>Tracking India's clean transition, and delivering it in six states.</h1>
        <p class="lede">SuCRIT monitors progress nationally and supports implementation in ${STATES.slice(0,-1).join(", ")} and ${STATES[STATES.length-1]}. India's emissions intensity of GDP in ${year} is <b>${cut==null?"–":fmt(cut,1)+"%"}</b> below 2005 levels; the NDC asks for ${fmt(goal,0)}% by 2030.</p>
      </div>
      <div>
        <div class="bignum tnum">${cut==null?"–":fmt(cut,1)}<small>%</small><span class="bnlab">reduction in emissions intensity of GDP, compared with 2005</span></div>
        ${emissionsFume()}
      </div>
    </div>
  </div>

  <div class="seclab seclab-lede"><h2>What moves emissions</h2><p>Emissions fall as several things move together: <a class="tlink" data-go="capacity">clean power capacity</a>, the <a class="tlink" data-go="capital">investment</a> behind it, <a class="tlink" data-go="learn">policies</a> that enable it, and the push from other sectors, such as <a class="tlink" data-go="ev">vehicles</a> going electric.</p></div>
  <div class="kgrid">${kcards}</div>

  <div class="seclab"><h2>Non-fossil power: built vs generated</h2><span class="vlinks"><button class="vdetail" data-go="capacity">Capacity detail ${svg("chev")}</button><button class="vdetail" data-go="elec">Generation detail ${svg("chev")}</button></span></div>
  ${medallions("National")}
  <div class="card" style="margin-top:22px">${mapBlock()}</div>
  <div style="margin-top:16px">${builtUsed()}</div>

  ${headlineHead("Vehicles switching","Electric share of new sales · target 30% by 2030","ev")}
  ${evPictograph()}

  <div class="seclab"><h2>Investment &amp; storage</h2><button class="vdetail" data-go="capital">View detail ${svg("chev")}</button></div>
  <div class="two">${capitalMini()}${storageMini()}</div>
  `;
}

/* circular photo medallions, the signature moodboard element */
function medallions(g){
  const tot=SRC.reduce((a,[k])=>a+(D[g][k][year]||0),0);
  const i=YEARS.indexOf(year), prev=YEARS[i-1];
  const yoy=(prev&&D[g].total[prev])?((D[g].total[year]-D[g].total[prev])/D[g].total[prev]*100):null;
  let cells=`<div class="med${mapSrc==="total"?" on":""}" data-src="total" style="--mc:${css("--accent")}"><div class="med-ph allc">${svg("bolt")}</div><div class="med-n">All non-fossil<br>sources</div><div class="med-v tnum">${fmt(tot,1)}<small>GW</small></div><div class="med-s ${yoy>0?"pos":""}">${yoy!=null?(yoy>0?"+":"")+fmt(yoy,1)+"% YoY":"–"}</div></div>`;
  const SN={solar:"Solar",wind:"Wind Energy",hydro:"Hydroelectric",bio:"Biomass",nuc:"Nuclear"};
  SRC.forEach(([k,l,v])=>{const val=D[g][k][year]||0;
    cells+=`<div class="med${mapSrc===k?" on":""}" data-src="${k}" style="--mc:var(${v})"><div class="med-ph" style="background-image:url(img/${k}.jpg)"><span class="tag"><i style="background:var(${v})"></i>${l}</span></div>
      <div class="med-n">${SN[k]}</div><div class="med-v tnum">${fmt(val,1)}<small>GW</small></div><div class="med-s">${tot?Math.round(val/tot*100):0}% Share</div></div>`;
  });
  return `<div class="meds">${cells}</div>`;
}
