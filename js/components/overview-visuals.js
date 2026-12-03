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
  const W=600,H=190,T=16,B=54,L=6,R=6, iw=W-L-R, ih=H-T-B, yB=T+ih;
  const cap=D.National.s2a[2026], gen=D.National.gen[2026], built="#1A315C", genc="#35527E";
  const nodes=[{t:0,v:100},{t:.5,v:cap},{t:1,v:gen}];
  const X=d3.scaleLinear([0,1],[L,L+iw]), Y=d3.scaleLinear([0,100],[yB,T]);
  const usedY=Y(gen), capY=Y(cap);
  const svg=D3U.svg(W,H,"chart","width:100%");
  svg.append("rect").attr("x",L).attr("y",T).attr("width",iw).attr("height",ih).attr("fill","#f2f4f8");
  svg.append("path").attr("d",d3.area().curve(d3.curveBumpX).x(d=>X(d.t)).y0(yB).y1(d=>Y(d.v))(nodes)).attr("fill",built).attr("fill-opacity",.2);
  svg.append("rect").attr("x",L).attr("y",usedY).attr("width",iw).attr("height",yB-usedY).attr("fill",genc);
  svg.append("line").attr("x1",L).attr("x2",W-R).attr("y1",usedY).attr("y2",usedY).attr("stroke","#24406b").attr("stroke-width",1.4).attr("stroke-dasharray","4 3");
  svg.append("line").attr("x1",L).attr("x2",W-R).attr("y1",capY).attr("y2",capY).attr("stroke",built).attr("stroke-width",1.2).attr("stroke-dasharray","3 3").attr("opacity",.65);
  const t=(x,y,txt,style,anchor)=>svg.append("text").attr("x",x).attr("y",y).attr("text-anchor",anchor||null).attr("style",style).text(txt);
  t(W-R-6,capY-6,`Built: ${fmt(cap,0)}% non-fossil capacity`,`font:500 12px -apple-system,sans-serif;fill:${built}`,"end");
  t(W-R-6,usedY+15,`Generated: ${fmt(gen,0)}% non-fossil electricity`,"font:500 12px -apple-system,sans-serif;fill:#fff","end");
  t(L+10,(capY+usedY)/2+4,`${fmt(cap-gen,0)}-point gap: built, not generated`,"font:400 12px -apple-system,sans-serif;fill:var(--ink-2)");
  const labs=[["100","All power plants"],[fmt(cap,0)+"%","Non-fossil plants"],[fmt(gen,0)+"%","Non-fossil electricity"]];
  labs.forEach((l,i)=>{const xx=X(nodes[i].t)+(i===0?4:i===2?-4:0), an=i===0?"start":i===2?"end":"middle";
    t(xx,H-22,l[0],"font:300 20px -apple-system,sans-serif;fill:var(--ink)",an); t(xx,H-7,l[1],"font:400 12px -apple-system,sans-serif;fill:var(--ink-3)",an);});
  return `<div class="card">
    <div class="ct" style="font-size:18px;margin-bottom:14px">There is a gap of ${fmt(cap-gen,0)} percentage points between the non-fossil capacity India has built and the non-fossil electricity it generates</div>
    ${D3U.out(svg)}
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
