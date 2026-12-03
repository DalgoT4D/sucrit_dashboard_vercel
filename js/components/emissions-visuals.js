/* Emissions visuals: cloud steps and the hero cloud-icon row + progress bar. */
/* --- emissions cloud section (restyled from v8, white) --- */
const SECBAND=[["Electricity",SECCOL.pow,.50],["Transport",SECCOL.trn,.14],["Other sectors","#aab2c2",.36]];
const CLOUDP="M26 58 a14 14 0 0 1 -2 -27 a19 19 0 0 1 37 -6 a12 12 0 0 1 20 9 a11 11 0 0 1 -5 22 Z";
function cloudSVG(scale,dashed){
  const id="cl"+Math.random().toString(36).slice(2,7), W=96, w=W*scale;
  const yTop=15,yBot=60,H=yBot-yTop; let acc=yTop,bands="";
  SECBAND.forEach(([n,c,f])=>{const bh=H*f; bands+=`<rect x="0" y="${acc.toFixed(1)}" width="96" height="${(bh+0.5).toFixed(1)}" fill="${c}"/>`; acc+=bh;});
  return `<svg width="${w.toFixed(0)}" viewBox="0 0 96 68" style="display:block;overflow:visible">
    <defs><clipPath id="${id}"><path d="${CLOUDP}"/></clipPath></defs>
    ${dashed?"":`<g clip-path="url(#${id})">${bands}</g>`}
    <path d="${CLOUDP}" fill="none" stroke="${dashed?"#1c1b17":"#3a3a36"}" stroke-width="${dashed?1.3:1}" ${dashed?'stroke-dasharray="3.5 3"':""} opacity="${dashed?.8:.35}"/>
  </svg>`;
}
function cstep(scale,label,sub,i,extra=""){
  return `<div class="cstep" style="--d:${(i*0.28).toFixed(2)}s">
    <div style="position:relative;display:flex;align-items:flex-end;justify-content:center;min-height:68px">${extra}${cloudSVG(scale)}</div>
    <div class="clab">${label}${sub?` (${sub})`:""}</div></div>`;
}
function emissionsCloud(){
  const arrow=`<div class="carrow">→</div>`;
  const goalGhost=`<div style="position:absolute;bottom:-1px;left:50%;transform:translateX(-50%)">${cloudSVG(.9,true)}</div>`;
  const goalLab=`<div style="position:absolute;top:-4px;left:50%;transform:translateX(-50%);font-size:10.5px;font-weight:600;color:var(--ink-2);white-space:nowrap">15% goal</div>`;
  const co2s=[716,727,710,661];
  return `<div class="card">
    <div style="margin-bottom:22px"><div class="ctsub" style="margin:0">Emissions shrink toward the 15% goal; bands show each sector's share (illustrative)</div></div>
    <div class="cloudrow" id="cloudRow">
      ${cstep(1,"Business as usual","",0)}
      ${arrow}
      ${cstep(.93,"2025","−7.4%",1)}
      ${arrow}
      ${cstep(.78,"2030","",2,goalGhost+goalLab)}
    </div>
    <div class="clegend">
      ${SECBAND.map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join("")}
      <span style="color:var(--ink-3)">split is illustrative</span>
    </div>
    <div class="co2row" style="--co2c:${pcol("co2")}">
      <div style="flex:1"><div class="ct" style="margin:0">Measured CO₂ per kWh</div>
        <div style="font-size:12.5px;color:var(--ink-3);margin-top:3px"><b style="color:var(--ink);font-weight:600">661 g</b> in 2026, down from 716 in 2023, the grid is getting cleaner</div></div>
      <div style="width:150px">${spark(co2s,pcol("co2"))}</div>
    </div>
  </div>`;
}

/* emissions "fume": one cloud per year, shrinking as intensity falls; bar below marks every year in the sheet */
function fumeCloud(sc,kind){
  const tgt=kind==="tgt", base=kind==="base";
  const svg=D3U.svg(96,68,null,`width:${(sc*100).toFixed(1)}%;overflow:visible`);
  const p=svg.append("path").attr("d",CLOUDP).attr("fill",tgt?"none":base?"#aab2c2":"var(--sec-ghg)")
    .attr("fill-opacity",base?.55:kind==="on"?.95:.62).attr("stroke",tgt?"var(--sec-ghg)":"none").attr("stroke-width",1.4);
  if(tgt)p.attr("stroke-dasharray","4 3");
  return D3U.out(svg);
}
function emissionsFume(){
  const ys=[...new Set(SHEET.rows.filter(x=>x.Indicator==="1"&&x.Region==="National"&&x.Metric.startsWith(GHGM)&&ghgCut(x.Year)!=null).map(x=>+x.Year))].sort((a,b)=>a-b);
  const AX0=35, AX1=50, pos=v=>(Math.min(Math.max(v,AX0),AX1)-AX0)/(AX1-AX0)*100;
  const cols=[`<div class="fcol" data-tip="<b>2005 baseline</b><br>100">${fumeCloud(1,"base")}<div class="fy">2005</div></div>`];
  ys.forEach(y=>{const c=ghgCut(y),tg=y>2026,on=y===year;
    cols.push(`<div class="fcol${on?" on":""}" data-tip="<b>${y}${tg?" target":""}</b><br>${fmt(c,1)}% below 2005 (${fmt(100-c,1)}% of the 2005 level)">${fumeCloud((100-c)/100,tg?"tgt":on?"on":"act")}<div class="fy">${y}</div></div>`);});
  const marks=ys.map(y=>{const c=ghgCut(y),tg=y>2026,on=y===year;
    return `<i class="fm${on?" on":""}${tg?" tgt":""}" style="left:${pos(c)}%" data-tip="<b>${y}${tg?" target":""}</b><br>${fmt(c,1)}% below 2005"></i>`+((on||y===2030)?`<span class="fl${on?" on":""}" style="left:${pos(c)}%"><b>${fmt(c,1)}%</b>${y}${tg?" target":""}</span>`:"");}).join("");
  return `<div class="fume">
    <div class="fume-row">${cols.join("")}</div>
    <div class="fbar"><div class="ff" style="width:${pos(ghgCut(year)||AX0)}%"></div>${marks}</div>
    <div class="fnote">Cloud size = emissions intensity as a share of 2005. Bar axis starts at ${AX0}%.</div>
  </div>`;
}
