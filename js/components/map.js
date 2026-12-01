/* India capacity map, mix strip, and the colour mixing helper. */
/* ---- India choropleth map ---- */
function mapBlock(){
  const W=860,H=560,OX=210,OY=12;
  const SNS={solar:"Solar",wind:"Wind",hydro:"Hydro",bio:"Biomass",nuc:"Nuclear"};
  const src=mapSrc!=="total", srcVar=src?SRC.find(s=>s[0]===mapSrc)[2]:null, srcHex=src?css(srcVar):null;
  const srcName=src?SNS[mapSrc]:"capacity";
  const met=g=>src?(D[g][mapSrc][year]||0):D[g].total[year];
  const mx=Math.max(...STATES.map(met))||1;
  const loHex=src?mix(srcHex,"#ffffff",.72):"#cdd5e4", hiHex=src?mix(srcHex,"#1a1a16",.18):"#1A315C";
  const col=v=>mix(loHex,hiHex,Math.sqrt(v/mx));
  let paths="";
  for(const [n,p] of Object.entries(MAP.states)){
    if(STATES.includes(n)) paths+=`<path class="ms sel" data-g="${n}" d="${p.d}" style="fill:${col(met(n))}"/>`;
    else paths+=`<path class="ms" d="${p.d}"/>`;
  }
  const CO={"Uttar Pradesh":[8,70],"Maharashtra":[8,250],"Tamil Nadu":[8,410],"Bihar":[412,8],"Assam":[642,170],"Odisha":[642,360]};
  let co="";
  for(const g of STATES){
    const [cx,cy]=CO[g]; const cw=214, hpad=18;
    let body="", ch, hdr;
    if(src){
      const v=met(g), sc=srcVar; hdr=`${g.toUpperCase()}`; const rowH=30, hh=46; ch=hh+rowH;
      const barMax=cw-hpad*2, ry=cy+hh+6;
      body=`<rect x="${cx+hpad}" y="${ry-7}" width="8" height="8" rx="1.5" fill="var(${sc})"/>
        <text class="co-row" x="${cx+hpad+13}" y="${ry}">${SNS[mapSrc]}</text>
        <text class="co-v" x="${cx+cw-hpad}" y="${ry}" text-anchor="end">${fmt(v,2)} GW</text>
        <rect class="co-track" x="${cx+hpad}" y="${ry+8}" width="${barMax}" height="3" rx="1.5"/>
        <rect x="${cx+hpad}" y="${ry+8}" width="${(v/mx*barMax).toFixed(1)}" height="3" rx="1.5" fill="var(${sc})"/>`;
    } else {
      const v=D[g].total[year]; hdr=`${g.toUpperCase()} · ${fmt(v,2)} GW`;
      /* total view: both measures per state. Built = non-fossil share of capacity, Generated = non-fossil share of electricity */
      const rows=[{n:"Built",v:D[g].s2a[year],c:"var(--wind)"},{n:"Generated",v:D[g].gen[year],c:pcol("elec")}];
      const rowH=28, hh=48; ch=hh+rows.length*rowH+6; const barMax=cw-hpad*2;
      rows.forEach((r,i)=>{const ry=cy+hh+i*rowH;
        body+=`<rect x="${cx+hpad}" y="${ry-6}" width="7" height="7" rx="1.5" fill="${r.c}"/>
        <text class="co-row" x="${cx+hpad+12}" y="${ry}">${r.n}</text>
        <text class="co-v" x="${cx+cw-hpad}" y="${ry}" text-anchor="end">${r.v==null?"–":fmt(r.v,1)+"%"}</text>
        <rect class="co-track" x="${cx+hpad}" y="${ry+8}" width="${barMax}" height="3" rx="1.5"/>
        <rect x="${cx+hpad}" y="${ry+8}" width="${r.v==null?0:(Math.min(r.v,100)/100*barMax).toFixed(1)}" height="3" rx="1.5" fill="${r.c}"/>`;
      });
    }
    co+=`<g><rect class="callout" x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="10"/>
      <text class="co-n" x="${cx+hpad}" y="${cy+28}">${hdr}</text>
      <line class="co-rule" x1="${cx+hpad}" y1="${cy+(src?40:35)}" x2="${cx+cw-hpad}" y2="${cy+(src?40:35)}"/>${body}</g>`;
  }
  const rampStyle=`background:linear-gradient(90deg,${loHex},${hiHex})`;
  return `<div class="mapwrap"><svg id="mapSvg" viewBox="0 0 ${W} ${H}">
    <g transform="translate(${OX} ${OY})">${paths}</g>${co}</svg>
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
