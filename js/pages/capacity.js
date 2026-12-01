/* Installed capacity detail page. */
function p_capacity(){
  const p=PAGE("capacity"), g=geo;
  const series=sSeries("total",g);
  const tgt=D[g].total[2030];
  return phead(p,`${conf("reported")} · ${g==="National"?"India":g} · ${year===2026?"2026":year}`)
  + medallions(g)
  + `<div class="seclab" style="margin-top:44px"><h2>Where it's happening</h2><span>Click a source above to map it · ${year===2026?"2026":year}</span></div>
  <div class="card" style="padding:28px 24px">${mapBlock()}</div>
  <div class="two" style="margin-top:18px">
    <div class="card"><div class="ct">Built so far, and the path to 2030</div><div class="ctsub">${g==="National"?"Target 500 GW by 2030 (NEP 2023)":"2030 is the CEA resource-adequacy plan"}</div>
      ${trend(series,{color:pcol("capacity"),unit:" GW",target:tgt,targetLabel:"2030 · "+fmt(tgt,0)+" GW"})}
      <div style="margin-top:14px;font-size:12.5px;color:var(--ink-3)">Still needed to 2030: <b style="color:var(--ink)">${fmt(tgt-D[g].total[year],1)} GW</b> · recent pace ${fmt((D[g].total[2026]-D[g].total[2023])/3,1)} GW a year</div>
    </div>
    <div class="card"><div class="ct">Two readings of the same build</div><div class="ctsub">Share of all capacity, and of what's new this year</div>
      <div class="ringwrap" style="margin-top:6px">${ring(D[g].s2a[year],100,{label:"of all capacity",unit:"%",color:pcol("capacity")})}<div><div style="font-weight:500;margin-bottom:4px">Non-fossil share of capacity</div><div style="font-size:12.5px;color:var(--ink-3);max-width:24ch;line-height:1.5">Over half of everything installed is now non-fossil, past the 50% NDC mark.</div></div></div>
      <div style="margin-top:22px;padding-top:18px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:baseline">
        <span style="color:var(--ink-2);font-size:13px">Non-fossil share of <b>new</b> capacity this year</span>
        <span class="tnum" style="font-size:26px;font-weight:300;color:var(--ink)">${fmt(D[g].s2b[year],1)}%</span></div>
      <div style="font-size:11.5px;color:var(--ink-3);margin-top:6px">Can pass 100% when coal or gas plants retire.</div>
    </div>
  </div>

  <div class="seclab"><h2>How the states rank</h2><span>Non-fossil capacity, ${year===2026?"2026":year}${g!=="National"?` · ${g} highlighted`:""}</span></div>
  <div class="card">${rankBars(x=>x==="National"?null:D[x].total[year]," GW",g,pcol("capacity"))}</div>

  <div class="seclab"><h2>The mix over time</h2><span>${g==="National"?"India":g} · non-fossil capacity by source, ${YEARS[0]}–2026</span></div>
  <div class="card">${stackArea(g)}</div>`;
}

/* stacked area of source mix over years */
function stackArea(g){
  const W=860,H=220,L=36,R=16,T=14,B=26; const iw=W-L-R, ih=H-T-B;
  const tots=YEARS.map(y=>SRC.reduce((a,[k])=>a+(D[g][k][y]||0),0));
  const mx=Math.max(...tots)*1.05||1;
  const X=i=>L+iw*(i/(YEARS.length-1)), Y=v=>T+ih-(v/mx)*ih;
  const ORD=["solar","hydro","wind","nuc","bio"].map(k=>SRC.find(s=>s[0]===k));
  let acc=YEARS.map(()=>0), layers="";
  ORD.forEach(([k,l,v])=>{
    const top=YEARS.map((y,i)=>acc[i]+(D[g][k][y]||0));
    const up=top.map((t,i)=>[X(i),Y(t)]), dn=acc.map((a,i)=>[X(i),Y(a)]).reverse();
    const d="M"+up.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L ")+" L "+dn.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L ")+" Z";
    layers+=`<path d="${d}" fill="var(${v})" fill-opacity=".85" stroke="var(--panel)" stroke-width="1" data-tip="<b>${l}</b><br>${fmt(D[g][k][2026],1)} GW in 2026"/>`;
    acc=top;
  });
  let grid="",axl="";
  for(let r=0;r<=2;r++){const y=T+ih*(r/2);grid+=`<line x1="${L}" y1="${y}" x2="${W-R}" y2="${y}"/>`;axl+=`<text class="axl" x="${L-6}" y="${y+3}" text-anchor="end">${fmt(mx*(1-r/2),0)}</text>`;}
  const xl=YEARS.map((y,i)=>`<text class="axl" x="${X(i)}" y="${H-8}" text-anchor="middle">${y===2026?"2026":y}</text>`).join("");
  const leg=ORD.map(([k,l,v])=>`<span style="display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:var(--ink-2)"><i style="width:10px;height:10px;border-radius:2px;background:var(${v})"></i>${l}</span>`).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" style="width:100%"><g class="grid">${grid}</g>${layers}${axl}${xl}</svg>
    <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:8px">${leg}</div>`;
}
