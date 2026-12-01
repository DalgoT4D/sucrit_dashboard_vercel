/* Chart templates: sparkline, trend, ring, metric rail, ranked bars, series helpers. */
/* sparkline */
function spark(series,color,{area=true,w=150,h=30}={}){
  const vals=series.filter(v=>v!=null); if(vals.length<2)return"";
  const mn=Math.min(...vals),mx=Math.max(...vals),rg=mx-mn||1;
  const pts=series.map((v,i)=>v==null?null:[i/(series.length-1)*w, h-4-((v-mn)/rg)*(h-8)]).filter(Boolean);
  const d=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
  const af=`M${pts[0][0]} ${h} `+d.replace("M","L").slice(1)+` L${pts[pts.length-1][0]} ${h} Z`;
  const gid="sg"+Math.random().toString(36).slice(2,7);
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="height:${h}px">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    ${area?`<path d="${af}" fill="url(#${gid})"/>`:""}<path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${pts[pts.length-1][0]}" cy="${pts[pts.length-1][1]}" r="2.6" fill="${color}"/></svg>`;
}

/* big trend chart: years + optional target marker at 2030 */
function trend(series,{color,unit="",target=null,targetLabel="",tgtYear="2030"}={}){
  const W=560,H=210,L=20,R=66,T=18,B=28; const iw=W-L-R, ih=H-T-B;
  const dataVals=series.map(s=>s.v).filter(v=>v!=null);
  const dataMax=Math.max(...dataVals,0), mn=Math.min(...dataVals,0);
  let mx, tgtOff=false;
  if(target!=null && target<=dataMax*1.8){ mx=target*1.1; }
  else { mx=(dataMax*1.35)||1; tgtOff=(target!=null); }
  if(mx<=mn) mx=mn+1;
  const n=series.length;
  const X=i=>L+iw*(i/(n-1)), Yv=v=>T+ih-((v-mn)/(mx-mn))*ih;
  const pts=series.map((s,i)=>s.v==null?null:[X(i),Yv(s.v)]);
  const seg=pts.filter(Boolean);
  const line=seg.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
  const area=`M${seg[0][0]} ${T+ih} `+line.slice(1)+` L${seg[seg.length-1][0]} ${T+ih} Z`;
  let g="";
  for(let r=0;r<=3;r++){const y=T+ih*(r/3);g+=`<line x1="${L}" y1="${y.toFixed(1)}" x2="${W-R}" y2="${y.toFixed(1)}"/>`;}
  let tg="";
  if(target!=null){let ty=Yv(target); if(tgtOff||ty<T+2){ty=T+2;tgtOff=true;}
    tg=`<line class="tgt" x1="${L}" y1="${ty.toFixed(1)}" x2="${W-R+2}" y2="${ty.toFixed(1)}"/>
    <text class="tgtl" x="${W-R+6}" y="${ty.toFixed(1)}" dominant-baseline="middle">${(targetLabel||(tgtYear+" · "+fmt(target,0)+unit))}${tgtOff?" ↑":""}</text>`;}
  const lab=series.map((s,i)=>s.v==null?"":`<text class="axl" x="${X(i)}" y="${H-9}" text-anchor="middle">${s.l}</text>`).join("");
  const last=seg[seg.length-1], lastV=series.filter(s=>s.v!=null).slice(-1)[0].v;
  const gid="tg"+Math.random().toString(36).slice(2,7);
  let hov=series.map((s,i)=>s.v==null?"":`<g><circle cx="${X(i)}" cy="${Yv(s.v)}" r="11" fill="transparent" data-tip="<b>${s.l}</b><br>${fmt(s.v,s.v<10?1:0)}${unit}"/></g>`).join("");
  const uTxt=(unit||"").trim();
  const axu=uTxt?`<text class="axunit" x="${L}" y="${T-5}">${uTxt}</text>`:"";
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" style="width:100%">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".28"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <g class="grid">${g}</g>${axu}${tg}
    <path d="${area}" fill="url(#${gid})"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    ${seg.map(p=>`<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="3.4" style="fill:${color}"/>`).join("")}
    <text class="dlab" x="${last[0]}" y="${last[1]-11}" text-anchor="middle">${fmt(lastV,lastV<10?1:0)}${unit}</text>
    ${lab}${hov}</svg>`;
}

/* progress ring */
function ring(val,max,{label="",unit="",color=null}={}){
  color=color||css("--brand"); const p=Math.max(0,Math.min(1,val/max)); const r=40,c=2*Math.PI*r;
  return `<svg class="ring" viewBox="0 0 96 96"><circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--track)" stroke-width="9"/>
    <circle cx="48" cy="48" r="${r}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(p*c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 48 48)"/>
    <text class="rtxt" x="48" y="46" text-anchor="middle">${fmt(val,val<10?1:0)}<tspan font-size="11">${unit}</tspan></text>
    <text class="rsub" x="48" y="60" text-anchor="middle">${label}</text></svg>`;
}

/* metric rail (decomposition) */
function rail(items,opts={}){
  const share=opts.share!==false;
  const mx=Math.max(...items.map(i=>i.v||0))||1, tot=items.reduce((a,i)=>a+(i.v||0),0)||1;
  const icons=items.some(i=>i.icon); /* rows with icons: one colour for all bars, icon instead of a colour dot */
  return `<div class="rail${icons?" icons":""}">`+items.map(i=>`<div class="rr">
    <div class="rln">${i.icon?svg(i.icon,"rico"):`<i style="background:${i.color}"></i>`}${i.name}</div>
    <div class="rbar"><b style="width:${((i.v||0)/mx*100).toFixed(1)}%;background:${i.color}"></b></div>
    <div><span class="rv">${fmt(i.v,(i.v!=null&&i.v<10&&i.v%1!==0)?1:0)}<small>${i.unit||""}</small></span>${share?`<div class="rp">${Math.round((i.v||0)/tot*100)}%</div>`:""}</div>
  </div>`).join("")+`</div>`;
}

/* ranked state bars (one hue + emphasis on selected) */
function rankBars(metricFn,unit,sel,col){
  col=col||css("--accent");
  const rows=GEOS.map(g=>({g,v:metricFn(g)})).filter(r=>r.v!=null).sort((a,b)=>b.v-a.v);
  const mx=Math.max(...rows.map(r=>r.v))||1, hasSel=rows.some(r=>r.g===sel);
  return `<div class="rank">`+rows.map(r=>{const on=(r.g===sel)||!hasSel;return `<div class="rbar2 ${r.g===sel?"me":""}">
    <span class="rl">${r.g==="National"?"India":r.g}</span>
    <div class="rt" data-tip="<b>${r.g==="National"?"India":r.g}</b><br>${fmt(r.v,r.v<10?1:0)}${unit}"><b style="width:${(r.v/mx*100).toFixed(1)}%;background:${on?col:mix(col,"#ffffff",.5)}"></b></div>
    <span class="rvn tnum">${fmt(r.v,r.v<10?1:0)}<small style="color:var(--ink-3);font-weight:600"> ${unit}</small></span>
  </div>`;}).join("")+`</div>`;
}

const sSeries=(key,g)=>YEARS.map((y,i)=>({l:("'"+String(y).slice(2)),v:D[g][key]?.[y] ?? null}));
const eSeries=(arr)=>YEARS.map((y,i)=>({l:("'"+String(y).slice(2)),v:arr[i]??null}));
