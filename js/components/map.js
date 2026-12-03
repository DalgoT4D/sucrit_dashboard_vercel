/* India capacity map, mix strip, and the colour mixing helper. */
/* ---- India choropleth map ---- */
function mapBlock(){
  const W=860,H=560,OX=210,OY=12, hpad=18, cw=214;
  const SNS={solar:"Solar",wind:"Wind",hydro:"Hydro",bio:"Biomass",nuc:"Nuclear"};
  const src=mapSrc!=="total", srcVar=src?SRC.find(s=>s[0]===mapSrc)[2]:null, srcHex=src?css(srcVar):null;
  const srcName=src?SNS[mapSrc]:"capacity";
  const met=g=>src?(D[g][mapSrc][year]||0):D[g].total[year];
  const mx=d3.max(STATES,met)||1;
  const loHex=src?mix(srcHex,"#ffffff",.72):"#cdd5e4", hiHex=src?mix(srcHex,"#1a1a16",.18):"#1A315C";
  const col=d3.scalePow().exponent(.5).domain([0,mx]).range([loHex,hiHex]).interpolate(d3.interpolateRgb);
  const svg=D3U.svg(W,H).attr("id","mapSvg");
  svg.append("g").attr("transform",`translate(${OX} ${OY})`).selectAll("path").data(Object.entries(MAP.states)).join("path")
    .attr("class",([n])=>"ms"+(STATES.includes(n)?" sel":"")).attr("d",([,p])=>p.d)
    .attr("data-g",([n])=>STATES.includes(n)?n:null).style("fill",([n])=>STATES.includes(n)?col(met(n)):null);
  const CO={"Uttar Pradesh":[8,70],"Maharashtra":[8,250],"Tamil Nadu":[8,410],"Bihar":[412,8],"Assam":[642,170],"Odisha":[642,360]};
  const barMax=cw-hpad*2;
  STATES.forEach(g=>{
    const [cx,cy]=CO[g];
    const rows=src?[{n:SNS[mapSrc],v:met(g),max:mx,c:`var(${srcVar})`,txt:fmt(met(g),2)+" GW"}]
      :[{n:"Built",v:D[g].s2a[year],max:100,c:"var(--wind)"},{n:"Generated",v:D[g].gen[year],max:100,c:pcol("elec")}]
        .map(r=>({...r,txt:r.v==null?"–":fmt(r.v,1)+"%"}));
    const rowH=src?30:28, hh=src?46:48, ch=hh+rows.length*rowH+(src?0:6);
    const hdr=src?g.toUpperCase():`${g.toUpperCase()} · ${fmt(D[g].total[year],2)} GW`;
    const G=svg.append("g");
    G.append("rect").attr("class","callout").attr("x",cx).attr("y",cy).attr("width",cw).attr("height",ch).attr("rx",10);
    G.append("text").attr("class","co-n").attr("x",cx+hpad).attr("y",cy+28).text(hdr);
    G.append("line").attr("class","co-rule").attr("x1",cx+hpad).attr("x2",cx+cw-hpad).attr("y1",cy+(src?40:35)).attr("y2",cy+(src?40:35));
    const bar=d3.scaleLinear([0,1],[0,barMax]);
    rows.forEach((r,i)=>{
      const ry=src?cy+hh+6:cy+hh+i*rowH, sz=src?8:7;
      G.append("rect").attr("x",cx+hpad).attr("y",ry-(src?7:6)).attr("width",sz).attr("height",sz).attr("rx",1.5).attr("fill",r.c);
      G.append("text").attr("class","co-row").attr("x",cx+hpad+(src?13:12)).attr("y",ry).text(r.n);
      G.append("text").attr("class","co-v").attr("x",cx+cw-hpad).attr("y",ry).attr("text-anchor","end").text(r.txt);
      G.append("rect").attr("class","co-track").attr("x",cx+hpad).attr("y",ry+8).attr("width",barMax).attr("height",3).attr("rx",1.5);
      G.append("rect").attr("x",cx+hpad).attr("y",ry+8).attr("width",r.v==null?0:bar(Math.min(r.v/r.max,1))).attr("height",3).attr("rx",1.5).attr("fill",r.c);
    });
  });
  const rampStyle=`background:linear-gradient(90deg,${loHex},${hiHex})`;
  return `<div class="mapwrap">${D3U.out(svg)}
    <div class="maplegend"><span>Lower</span><div class="ramp" style="${rampStyle}"></div><span>Higher ${srcName}</span><span style="margin-left:16px;display:inline-flex;align-items:center;gap:7px"><i style="width:12px;height:12px;border:1px solid var(--line-2);background:#f4f2ec;display:inline-block"></i>Not a SuCRIT state</span></div>
    ${src?"":`<div class="maplegend" style="margin-top:8px"><span><b style="color:var(--ink-2)">Built</b> = non-fossil share of installed capacity · <b style="color:var(--ink-2)">Generated</b> = non-fossil share of electricity generated · click a state for its detail</span></div>`}
  </div>`;
}
function bindMap(){
  document.querySelectorAll("#mapSvg .ms.sel").forEach(el=>{
    const g=el.dataset.g;
    tip(el,`<b>${g}</b><br>Non-fossil capacity ${fmt(D[g].total[year],2)} GW<br>Built: ${fmt(D[g].s2a[year],1)}% of capacity<br>Generated: ${fmt(D[g].gen[year],1)}% of electricity<br><i>Click for ${g} detail</i>`);
    el.style.cursor="pointer";
    el.onclick=()=>{geo=g;go("capacity");};
  });
}
function mixStrip(){
  const tot=SRC.reduce((a,[k])=>a+D.National[k][2026],0);
  let cards=`<div class="mixcard allc"><div class="mxn">All clean sources</div><div class="mxv tnum">${fmt(tot,1)}<small> GW</small></div><div class="mxs">India · ${year===2026?"2026":year}</div></div>`;
  SRC.forEach(([k,l,v])=>{const val=D.National[k][2026];
    cards+=`<div class="mixcard" style="background-image:url(img/${k}.jpg)">
      <span class="mxic">${svg("bolt")}</span>
      <div class="mxn">${l}</div><div class="mxv tnum" style="color:var(${v})">${fmt(val,1)}<small style="color:#cdd8e4"> GW</small></div>
      <div class="mxs">${Math.round(val/tot*100)}% of clean</div></div>`;
  });
  return `<div class="mixstrip">${cards}</div>`;
}
function mix(a,b,t){const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=h(a),B=h(b);return"#"+A.map((c,i)=>Math.round(c+(B[i]-c)*t).toString(16).padStart(2,"0")).join("");}
