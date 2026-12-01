/* Overview blocks: EV pictograph, built-vs-used flow, investment and storage mini charts. */
/* --- EV car pictograph (restyled from v8) --- */
function carIcon(fill){return `<svg viewBox="0 0 30 20"><path d="M4 13l1.6-4.3A2.4 2.4 0 0 1 7.9 7h14.2a2.4 2.4 0 0 1 2.3 1.7L26 13l1.6.4A1.6 1.6 0 0 1 29 15v2.2a1 1 0 0 1-1 1h-1.5a2.3 2.3 0 0 1-4.5 0H9a2.3 2.3 0 0 1-4.5 0H3a1 1 0 0 1-1-1V15a1.6 1.6 0 0 1 1.3-1.6Z" fill="${fill}"/></svg>`;}
function carRow(pct,n){const fill=pcol("ev"); const on=Math.round(pct/5); let s="";for(let i=0;i<20;i++)s+=carIcon(i<on?fill:"#e0ddd2");return s;}
function evPictograph(){
  return `<div class="card">
    <div class="ct">Of every 20 new vehicles sold in India, how many are electric</div>
    <div class="ctsub">Each car is 5% of new sales · ${conf("mock")}</div>
    <div class="picto"><div class="pv"><div class="pvn tnum" style="color:${pcol("ev")}">8.3%</div><div class="pvl">now · 2026</div></div><div class="cars">${carRow(8.3)}</div></div>
    <div class="picto"><div class="pv"><div class="pvn tnum">30%</div><div class="pvl">2030 target</div></div><div class="cars">${carRow(30)}</div></div>
    <div style="margin-top:12px;font-size:12px;color:var(--ink-3)">Three-wheelers lead the shift; trucks have barely started. Electric buses are at <b style="color:var(--ink)">6.4%</b> of new bus sales.</div>
  </div>`;
}

/* --- built vs used flow: the solid band is clean electricity used; faded funnel above is built-but-not-used --- */
function builtUsed(){
  const W=600,H=190,T=16,B=54,L=6,R=6; const iw=W-L-R, ih=H-T-B, yB=T+ih;
  const cap=D.National.s2a[2026], gen=D.National.gen[2026], built="#1A315C", genc="#35527E";
  const nodes=[{t:0,v:100},{t:.5,v:cap},{t:1,v:gen}];
  const X=t=>L+iw*t, Y=v=>yB-(v/100)*ih;
  const up=nodes.map(p=>[X(p.t),Y(p.v)]);
  let d=`M${up[0][0]} ${up[0][1].toFixed(1)}`;
  for(let i=1;i<up.length;i++){const a=up[i-1],b=up[i],mx=(a[0]+b[0])/2; d+=` C ${mx} ${a[1].toFixed(1)}, ${mx} ${b[1].toFixed(1)}, ${b[0]} ${b[1].toFixed(1)}`;}
  const funnel=d+` L ${X(1)} ${yB} L ${X(0)} ${yB} Z`;
  const usedY=Y(gen), capY=Y(cap);
  const labs=[["100","All power plants"],[fmt(cap,0)+"%","Non-fossil plants"],[fmt(gen,0)+"%","Non-fossil electricity"]];
  return `<div class="card">
    <div class="ct">India has built more non-fossil capacity than it generates</div>
    <div class="ctsub">Of every 100 units of capacity, ${fmt(cap,0)} are non-fossil, but only ${fmt(gen,0)} of every 100 units of electricity generated are. Non-fossil plants run fewer hours than coal.</div>
    <svg class="chart" viewBox="0 0 ${W} ${H}" style="width:100%">
      <rect x="${L}" y="${T}" width="${iw}" height="${ih}" fill="#f2f4f8"/>
      <path d="${funnel}" fill="${built}" fill-opacity=".2"/>
      <rect x="${L}" y="${usedY.toFixed(1)}" width="${iw}" height="${(yB-usedY).toFixed(1)}" fill="${genc}"/>
      <line x1="${L}" y1="${usedY.toFixed(1)}" x2="${W-R}" y2="${usedY.toFixed(1)}" stroke="#24406b" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="${L}" y1="${capY.toFixed(1)}" x2="${W-R}" y2="${capY.toFixed(1)}" stroke="${built}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".65"/>
      <text x="${W-R-6}" y="${(capY-6).toFixed(1)}" text-anchor="end" style="font:500 12px -apple-system,sans-serif;fill:${built}">Built: ${fmt(cap,0)}% non-fossil capacity</text>
      <text x="${W-R-6}" y="${(usedY+15).toFixed(1)}" text-anchor="end" style="font:500 12px -apple-system,sans-serif;fill:#fff">Generated: ${fmt(gen,0)}% non-fossil electricity</text>
      <text x="${L+10}" y="${((capY+usedY)/2+4).toFixed(1)}" style="font:400 12px -apple-system,sans-serif;fill:var(--ink-2)">${fmt(cap-gen,0)}-point gap: built, not generated</text>
      ${labs.map((l,i)=>`<text x="${X(nodes[i].t)+(i===0?4:i===2?-4:0)}" y="${H-22}" text-anchor="${i===0?"start":i===2?"end":"middle"}" style="font:300 20px -apple-system,sans-serif;fill:var(--ink)">${l[0]}</text>
        <text x="${X(nodes[i].t)+(i===0?4:i===2?-4:0)}" y="${H-7}" text-anchor="${i===0?"start":i===2?"end":"middle"}" style="font:400 12px -apple-system,sans-serif;fill:var(--ink-3)">${l[1]}</text>`).join("")}
    </svg>
  </div>`;
}

/* --- capital + storage compact bars --- */
function capitalMini(){
  const iv=EXTRA.inv, mob=iv.mobilised,ann=iv.announced;
  return `<div class="card">
    <div class="ct">Investor engagement: mobilised vs announced</div>
    <div class="ctsub">$${(ann-mob)|0}m announced but not yet mobilised · goal $1.2bn by 2030</div>
    <div class="pbar" style="margin-top:16px"><i style="width:${mob/ann*100}%;background:${pcol("capital")}"></i></div>
    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink-3)"><span><b style="color:var(--ink)">$${mob}m</b> mobilised</span><span>of $${ann}m announced</span></div>
    <div style="margin-top:14px;font-size:12px;color:var(--ink-3)">${iv.investors} investors engaged · ${iv.projects} project concepts · ${iv.signed}</div>
  </div>`;
}
function storageMini(){
  const w=EXTRA.storWork[3],o=EXTRA.storOrder[3],need=235;
  return `<div class="card">
    <div class="ct">Storage: grid readiness</div>
    <div class="ctsub">How much storage is tendered vs how much is working · 2030 need ${need} GWh</div>
    <div class="pbar" style="margin-top:16px"><i style="width:${w/need*100}%;background:${pcol("storage")}"></i><div class="pmark" style="left:${o/need*100}%" title="tendered"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink-3)"><span><b style="color:var(--ink)">${fmt(w,1)} GWh</b> working</span><span>tendered ${o} · need ${need}</span></div>
    <div style="margin-top:14px;font-size:12px;color:var(--ink-3)">Only ~5% of what's tendered is working; 18.5% of orders cancelled</div>
  </div>`;
}
