/* Chart templates, built with D3 (js/vendor/d3.min.js): sparkline, trend, ring, metric rows, ranked bars, series helpers.
   Each function returns an HTML/SVG string, so pages can drop it into a template. Hover text goes in a data-tip attribute. */
const D3U={
  uid:p=>p+Math.random().toString(36).slice(2,7),
  svg:(w,h,cls,style)=>{const s=d3.create("svg").attr("viewBox",`0 0 ${w} ${h}`); if(cls)s.attr("class",cls); if(style)s.attr("style",style); return s;},
  gradient:(svg,id,color,top)=>{const g=svg.append("defs").append("linearGradient").attr("id",id).attr("x1",0).attr("y1",0).attr("x2",0).attr("y2",1);
    g.append("stop").attr("offset",0).attr("stop-color",color).attr("stop-opacity",top); g.append("stop").attr("offset",1).attr("stop-color",color).attr("stop-opacity",0);},
  out:sel=>sel.node().outerHTML
};
/* sparkline */
function spark(series,color,{area=true,w=150,h=30}={}){
  const vals=series.filter(v=>v!=null); if(vals.length<2)return"";
  const mn=d3.min(vals), rg=d3.max(vals)-mn||1;
  const x=d3.scaleLinear([0,series.length-1],[0,w]), y=d3.scaleLinear([mn,mn+rg],[h-4,4]);
  const data=series.map((v,i)=>({i,v})).filter(d=>d.v!=null);
  const svg=D3U.svg(w,h,"chart",`height:${h}px`).attr("preserveAspectRatio","none");
  const gid=D3U.uid("sg"); D3U.gradient(svg,gid,color,.35);
  if(area) svg.append("path").attr("d",d3.area().x(d=>x(d.i)).y0(h).y1(d=>y(d.v))(data)).attr("fill",`url(#${gid})`);
  svg.append("path").attr("d",d3.line().x(d=>x(d.i)).y(d=>y(d.v))(data)).attr("fill","none").attr("stroke",color)
    .attr("stroke-width",2).attr("stroke-linecap","round").attr("stroke-linejoin","round");
  const last=data[data.length-1];
  svg.append("circle").attr("cx",x(last.i)).attr("cy",y(last.v)).attr("r",2.6).attr("fill",color);
  return D3U.out(svg);
}

/* big trend chart: years + optional target marker at 2030 */
function trend(series,{color,unit="",target=null,targetLabel="",tgtYear="2030"}={}){
  const W=560,H=210,L=20,R=66,T=18,B=28, iw=W-L-R, ih=H-T-B;
  const dataVals=series.map(s=>s.v).filter(v=>v!=null);
  const dataMax=Math.max(...dataVals,0), mn=Math.min(...dataVals,0);
  let mx, tgtOff=false;
  if(target!=null && target<=dataMax*1.8) mx=target*1.1; else { mx=(dataMax*1.35)||1; tgtOff=(target!=null); }
  if(mx<=mn) mx=mn+1;
  const n=series.length;
  const x=d3.scaleLinear([0,n-1],[L,L+iw]), y=d3.scaleLinear([mn,mx],[T+ih,T]);
  const data=series.map((s,i)=>({i,l:s.l,v:s.v})), seg=data.filter(d=>d.v!=null);
  const svg=D3U.svg(W,H,"chart","width:100%"); const gid=D3U.uid("tg"); D3U.gradient(svg,gid,color,.28);
  svg.append("g").attr("class","grid").selectAll("line").data(d3.range(4)).join("line")
    .attr("x1",L).attr("x2",W-R).attr("y1",r=>T+ih*(r/3)).attr("y2",r=>T+ih*(r/3));
  const uTxt=(unit||"").trim();
  if(uTxt) svg.append("text").attr("class","axunit").attr("x",L).attr("y",T-5).text(uTxt);
  if(target!=null){
    let ty=y(target); if(tgtOff||ty<T+2){ty=T+2;tgtOff=true;}
    svg.append("line").attr("class","tgt").attr("x1",L).attr("x2",W-R+2).attr("y1",ty).attr("y2",ty);
    svg.append("text").attr("class","tgtl").attr("x",W-R+6).attr("y",ty).attr("dominant-baseline","middle")
      .text((targetLabel||(tgtYear+" · "+fmt(target,0)+unit))+(tgtOff?" ↑":""));
  }
  svg.append("path").attr("d",d3.area().x(d=>x(d.i)).y0(T+ih).y1(d=>y(d.v))(seg)).attr("fill",`url(#${gid})`);
  svg.append("path").attr("d",d3.line().x(d=>x(d.i)).y(d=>y(d.v))(seg)).attr("fill","none").attr("stroke",color)
    .attr("stroke-width",2.4).attr("stroke-linecap","round").attr("stroke-linejoin","round");
  svg.selectAll("circle.dot").data(seg).join("circle").attr("class","dot").attr("cx",d=>x(d.i)).attr("cy",d=>y(d.v)).attr("r",3.4).style("fill",color);
  const last=seg[seg.length-1];
  svg.append("text").attr("class","dlab").attr("x",x(last.i)).attr("y",y(last.v)-11).attr("text-anchor","middle").text(fmt(last.v,last.v<10?1:0)+unit);
  svg.selectAll("text.axl").data(seg.length?data.filter(d=>d.v!=null):[]).join("text").attr("class","axl")
    .attr("x",d=>x(d.i)).attr("y",H-9).attr("text-anchor","middle").text(d=>d.l);
  svg.selectAll("circle.hov").data(seg).join("circle").attr("class","hov").attr("cx",d=>x(d.i)).attr("cy",d=>y(d.v)).attr("r",11)
    .attr("fill","transparent").attr("data-tip",d=>`<b>${d.l}</b><br>${fmt(d.v,d.v<10?1:0)}${unit}`);
  return D3U.out(svg);
}

/* progress ring */
function ring(val,max,{label="",unit="",color=null}={}){
  color=color||css("--brand"); const p=Math.max(0,Math.min(1,val/max));
  const arc=d3.arc().innerRadius(35.5).outerRadius(44.5);
  const svg=D3U.svg(96,96,"ring"); const g=svg.append("g").attr("transform","translate(48 48)");
  g.append("path").attr("d",arc({startAngle:0,endAngle:2*Math.PI})).attr("fill","var(--track)");
  g.append("path").attr("d",arc.cornerRadius(4.5)({startAngle:0,endAngle:p*2*Math.PI})).attr("fill",color);
  const t=svg.append("text").attr("class","rtxt").attr("x",48).attr("y",46).attr("text-anchor","middle").text(fmt(val,val<10?1:0));
  t.append("tspan").attr("font-size",11).text(unit);
  svg.append("text").attr("class","rsub").attr("x",48).attr("y",60).attr("text-anchor","middle").text(label);
  return D3U.out(svg);
}

/* metric rail (decomposition) */
function rail(items,opts={}){
  const share=opts.share!==false, icons=items.some(i=>i.icon);
  const w=d3.scaleLinear([0,d3.max(items,i=>i.v||0)||1],[0,100]), tot=d3.sum(items,i=>i.v||0)||1;
  const root=d3.create("div").attr("class","rail"+(icons?" icons":""));
  const rows=root.selectAll("div.rr").data(items).join("div").attr("class","rr");
  rows.append("div").attr("class","rln").html(i=>(i.icon?svg(i.icon,"rico"):`<i style="background:${i.color}"></i>`)+i.name);
  rows.append("div").attr("class","rbar").append("b").style("display","block").style("width",i=>w(i.v||0).toFixed(1)+"%").style("background",i=>i.color);
  const val=rows.append("div");
  val.append("span").attr("class","rv").html(i=>`${fmt(i.v,(i.v!=null&&i.v<10&&i.v%1!==0)?1:0)}<small>${i.unit||""}</small>`);
  if(share) val.append("div").attr("class","rp").text(i=>Math.round((i.v||0)/tot*100)+"%");
  return D3U.out(root);
}

/* ranked state bars (one hue + emphasis on selected) */
function d3Rank(fn,unit,sel,col,dir,dec){
  col=col||css("--accent");
  const rows=GEOS.map(g=>({g,v:fn(g)})).filter(r=>r.v!=null).sort((a,b)=>dir*(b.v-a.v));
  const w=d3.scaleLinear([0,d3.max(rows,r=>r.v)||1],[0,100]), hasSel=rows.some(r=>r.g===sel);
  const nm=g=>g==="National"?"India":g, f=v=>fmt(v,dec===null?(v<10?1:0):dec);
  const root=d3.create("div").attr("class","rank");
  const row=root.selectAll("div.rbar2").data(rows).join("div").attr("class",r=>"rbar2 "+(r.g===sel?"me":""));
  row.append("span").attr("class","rl").text(r=>nm(r.g));
  row.append("div").attr("class","rt").attr("data-tip",r=>`<b>${nm(r.g)}</b><br>${f(r.v)}${unit}`).append("b")
    .style("display","block").style("width",r=>w(r.v).toFixed(1)+"%").style("background",r=>(r.g===sel||!hasSel)?col:mix(col,"#ffffff",.5));
  row.append("span").attr("class","rvn tnum").html(r=>`${f(r.v)}<small style="color:var(--ink-3);font-weight:600"> ${unit}</small>`);
  return D3U.out(root);
}
function rankBars(metricFn,unit,sel,col){ return d3Rank(metricFn,unit,sel,col,1,null); }
function rankBarsAsc(fn,unit,sel,col){ return d3Rank(fn,unit,sel,col,-1,0); }

const sSeries=(key,g)=>YEARS.map((y,i)=>({l:("'"+String(y).slice(2)),v:D[g][key]?.[y] ?? null}));
const eSeries=(arr)=>YEARS.map((y,i)=>({l:("'"+String(y).slice(2)),v:arr[i]??null}));
