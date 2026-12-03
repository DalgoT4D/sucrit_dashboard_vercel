/* Story mock-up (story.html). A scroll story: text steps on the left, one pinned stage on the right.
   Numbers come from the same data as the dashboard: indicators 1, 3 and 3A from the Master Sheet, the rest from js/data/indicators.js / EXTRA.
   Each stage is built from the shared D3 chart helpers; the map and year animation are built live with D3. */

const IND_HREF=id=>`index.html#${id}`;
const srcSheet=ind=>`<span class="conf reported"><i></i>Master Sheet · indicator ${ind}</span>`;
const srcDash=t=>`<span class="conf mock"><i></i>${t}</span>`;

let cur=-1, playTimer=null, mapApi=null, firstMapPlay=new URLSearchParams(location.search).has("step");  /* ?step= (screenshots) skips the autoplay */

function storyData(){
  const cut=ghgCut(year), tgt=ghgCut(2030)||45, gap=cut==null?null:tgt-cut;
  const G=D.National;
  return {cut,tgt,gap,tgt35:ghgCut(2035),
    ghgSeries:YEARS.map(y=>({l:"'"+String(y).slice(2),v:ghgCut(y)})),
    gen:G.gen[year], genTgt:41, built:G.s2a[year],
    ei:G.ei[year], ei0:G.ei[YEARS[0]], fossil:sheetNum("3A","National",year,"Fossil fleet only")};
}

/* one entry per step: section tint, text, stage */
function buildSteps(){
  const s=storyData();
  return [
  {sec:"Emissions",kick:"The headline",
   h:`India's emissions intensity of GDP is ${s.cut==null?"–":fmt(s.cut,1)+"%"} below 2005.`,
   p:`<p>Emissions intensity is the emissions for every rupee of GDP. It is the number the NDC is measured against: ${fmt(s.tgt,0)}% lower by 2030${s.tgt35!=null?`, ${fmt(s.tgt35,0)}% by 2035`:""}.</p>`,
   go:["Emissions intensity indicator",IND_HREF("emis")], src:srcSheet(1),
   stage:()=>`<div class="card"><div class="s-big tnum">${s.cut==null?"–":fmt(s.cut,1)}<small>%</small></div>
      <div class="s-biglab">reduction in emissions intensity of GDP, compared with 2005 (${year})</div>
      <div class="goalbar"><div class="track"><div class="fillb" style="width:${(s.cut||0)/50*100}%"></div><div class="gmark" style="left:${s.tgt/50*100}%"></div></div>
      <div class="glabs"><span>0%</span><span>${fmt(s.tgt,0)}% NDC 2030</span><span>50%</span></div></div></div>`},

  {sec:"Emissions",kick:"The gap",
   h:`There is a gap of ${s.gap==null?"–":fmt(s.gap,1)} percentage points to the 2030 goal.`,
   p:`<p>The line has risen every year since 2023. Closing the rest depends on what happens in the power sector and in the sectors that are switching to electricity.</p>`,
   go:["Emissions intensity indicator",IND_HREF("emis")], src:srcSheet(1),
   stage:()=>`<div class="card"><div class="ct">Reduction in emissions intensity vs 2005</div><div class="ctsub">India · dashed line = ${fmt(s.tgt,0)}% target for 2030</div>
      ${trend(s.ghgSeries,{color:pcol("emis"),unit:"%",target:s.tgt,targetLabel:""})}</div>`},

  {sec:"Clean power",kick:"Where it comes from · electricity",
   h:`The biggest lever is how we make electricity.`,
   p:`<p>India has <b>built</b> ${fmt(s.built,1)}% of its capacity from non-fossil sources, but those plants supply ${fmt(s.gen,1)}% of the electricity <b>generated</b>. The gap between the two is the story of the next few years.</p>`,
   go:["Installed capacity indicator",IND_HREF("capacity")], src:srcDash("Built share: dashboard data, not yet checked against the sheet · generated share: Master Sheet, indicator 3"),
   stage:()=>`<div class="card"><div class="ct">Built vs generated</div><div class="ctsub">Non-fossil share of capacity vs of electricity generated, India, ${year}</div>
      ${rail([{name:"Built (capacity)",v:s.built,unit:"%",color:css("--wind")},{name:"Generated (electricity)",v:s.gen,unit:"%",color:pcol("elec")}])}</div>`},

  {sec:"Clean power",kick:"Non-fossil share of generation",
   h:`${fmt(s.gen,1)}% of India's electricity is now non-fossil.`,
   p:`<p>The goal is about ${s.genTgt}% by 2030. ${year===2026?"The 2026 figure covers April to August only, so it is not a full-year number.":""}</p>`,
   go:["Non-fossil generation indicator",IND_HREF("elec")], src:srcSheet(3),
   stage:()=>`<div class="card"><div class="ct">Non-fossil share of generation</div><div class="ctsub">India · dashed line = ~${s.genTgt}% projected for 2030</div>
      ${trend(sSeries("gen","National"),{color:pcol("elec"),unit:"%",target:s.genTgt,targetLabel:"2030 · ~41%"})}</div>`},

  {sec:"Clean power",kick:"Power sector emissions",
   h:`Each unit of electricity emits ${fmt(s.ei,0)} g of CO₂, down from ${fmt(s.ei0,0)} in ${YEARS[0]}.`,
   p:`<p>As the share of non-fossil generation rises, the carbon in every kilowatt-hour falls.${s.fossil!=null?` The fossil fleet alone emits ${fmt(s.fossil,0)} g per kWh.`:""}</p>`,
   go:["CO₂ per unit indicator",IND_HREF("co2")], src:srcSheet("3A"),
   stage:()=>`<div class="card"><div class="ct">Power sector emissions intensity</div><div class="ctsub">Grams of CO₂ per kWh generated, India</div>
      ${trend(sSeries("ei","National"),{color:pcol("co2"),unit:" g"})}</div>`},

  {sec:"Clean power",kick:"Six states",
   h:`The national number is the sum of very different states.`,
   p:`<p>SuCRIT works with ${STATES.slice(0,-1).join(", ")} and ${STATES[STATES.length-1]}. Press play to watch the non-fossil share of each state's electricity change from ${YEARS[0]} to ${YEARS[YEARS.length-1]}.</p>`,
   go:["Non-fossil generation, by state",IND_HREF("elec")], src:srcSheet(3),
   stage:()=>`<div class="card"><div class="mapst"><svg id="stMap" viewBox="206 4 452 540"></svg><svg id="stRank" viewBox="0 0 330 280"></svg></div>
      <div class="yctl"><button id="stPlay">▶ Play</button><div class="yslide"><input id="stYr" type="range" min="0" max="${YEARS.length-1}" step="1" value="${YEARS.length-1}">
      <div class="yticks">${YEARS.map((y,i)=>`<span data-i="${i}">${y}</span>`).join("")}</div></div></div>
      <div class="ynote">Share of electricity generated that is non-fossil. 2026 covers April to August only.</div></div>`,
   after:mountMap},

  {sec:"Transport",kick:"Beyond power",
   h:`Other sectors add to the push: vehicles, storage, investment.`,
   p:`<p>Electric vehicles and buses take emissions out of transport. Storage lets the grid use more clean power. Investment pays for both. Some of these numbers are placeholders until partner data arrives.</p>`,
   stage:()=>{
     const M=[
      {id:"ev",n:"Electric vehicles",v:fmt(EXTRA.ev.National[3],1),u:"%",f:"of new sales · target 30% by 2030",ser:EXTRA.ev.National,st:"mock"},
      {id:"bus",n:"Electric buses",v:fmt(EXTRA.busShare[3],1),u:"%",f:"of bus sales",ser:EXTRA.busShare,st:"mock"},
      {id:"storage",n:"Energy storage working",v:fmt(EXTRA.storWork[3],1),u:"GWh",f:"of 284 GWh tendered",ser:EXTRA.storWork,st:"reported"},
      {id:"capital",n:"Investment mobilised",v:"$"+fmt(EXTRA.inv.mobilised,0),u:"m",f:"of $325m announced",ser:[0,10,20,32.3],st:"reported"}];
     return `<div class="minis">${M.map(m=>`<a class="mini" href="${IND_HREF(m.id)}"><div class="mn">${m.n}<span>${conf(m.st)}</span></div>
       <div class="mv tnum">${m.v}<small>${m.u}</small></div>${spark(m.ser,pcol(m.id))}<div class="mf">${m.f}</div></a>`).join("")}</div>`;}},

  {sec:"home",kick:"Go deeper",
   h:`Every number here has an indicator page behind it.`,
   p:`<p>The dashboard has the full series, the state filters and the data download for each one.</p>`,
   go:["Open the dashboard","index.html"],
   stage:()=>{
     let h="",last="";
     PAGES_LITE.forEach(p=>{ if(p.grp!==last){h+=`<div class="ind-grp">${p.grp}</div>`;last=p.grp;} h+=`<a href="${IND_HREF(p.id)}">${p.n}<small>${p.unit}</small></a>`; });
     return `<div class="card"><div class="ind-grid">${h}</div></div>`;}}
  ];
}
/* the indicator list, mirrored from js/config/pages.js (that file needs the dashboard's page functions, so the story keeps a short copy) */
const PAGES_LITE=[
 {grp:"Emissions",id:"emis",n:"Emissions intensity",unit:"%"},{grp:"Emissions",id:"co2",n:"CO₂ per unit",unit:"gCO₂/kWh"},
 {grp:"Clean power",id:"capacity",n:"Installed capacity",unit:"GW"},{grp:"Clean power",id:"elec",n:"Non-fossil generation",unit:"%"},{grp:"Clean power",id:"storage",n:"Energy storage",unit:"GWh"},
 {grp:"Transport",id:"ev",n:"Electric vehicles",unit:"%"},{grp:"Transport",id:"bus",n:"Electric buses",unit:"%"},
 {grp:"Finance",id:"capital",n:"Investor engagement",unit:"$m"}
];

/* ---------- state map with year animation (live D3) ---------- */
function mountMap(){
  stopPlay();
  const svg=d3.select("#stMap"), rk=d3.select("#stRank");
  const yrs=YEARS, val=(g,i)=>D[g].gen[yrs[i]];
  const mx=d3.max(STATES.flatMap(g=>yrs.map((y,i)=>val(g,i))))||1;
  const col=d3.scaleLinear().domain([0,mx]).range(["#dbe6f3","#1A315C"]).interpolate(d3.interpolateRgb);
  const g=svg.append("g").attr("transform","translate(210 12)");
  const paths=g.selectAll("path").data(Object.entries(MAP.states)).join("path").attr("data-n",([n])=>n)
    .attr("class",([n])=>"ms"+(STATES.includes(n)?" sel":"")).attr("d",([,p])=>p.d).style("fill",([n])=>STATES.includes(n)?col(0):null);
  g.selectAll("text").data(STATES).join("text").attr("class","st-name").attr("text-anchor","middle");
  g.selectAll("text.st-name").each(function(n){const p=paths.filter(([m])=>m===n).node(); const b=p.getBBox();
    d3.select(this).attr("x",b.x+b.width/2).attr("y",b.y+b.height/2).text(n==="Uttar Pradesh"?"UP":n==="Tamil Nadu"?"TN":n==="Maharashtra"?"MH":n);});
  /* ranking */
  const RW=330,RH=300,rowH=46;
  const bx=d3.scaleLinear([0,mx],[0,RW-150]);
  const rows=rk.selectAll("g.rk").data(STATES,d=>d).join(e=>{const r=e.append("g").attr("class","rk");
    r.append("text").attr("class","rk-n").attr("y",14);r.append("text").attr("class","rk-v").attr("y",14).attr("x",RW).attr("text-anchor","end");
    r.append("rect").attr("class","rk-t").attr("x",0).attr("y",24).attr("width",RW).attr("height",6).attr("rx",3);
    r.append("rect").attr("class","rk-b").attr("x",0).attr("y",24).attr("height",6).attr("rx",3).attr("fill",pcol("elec")).attr("width",0);
    return r;});
  rows.select(".rk-n").text(d=>d);
  function setYear(i,animate){
    const T=animate?650:0, sorted=[...STATES].sort((a,b)=>(val(b,i)??-1)-(val(a,i)??-1));
    const tr=sel=>animate?sel.transition().duration(T):sel;   /* no transition when jumping straight to a year */
    tr(paths.filter(([n])=>STATES.includes(n))).style("fill",([n])=>val(n,i)==null?"#f4f2ec":col(val(n,i)));
    tr(rows).attr("transform",d=>`translate(0 ${sorted.indexOf(d)*rowH})`);
    rows.select(".rk-v").text(d=>val(d,i)==null?"–":fmt(val(d,i),1)+"%");
    tr(rows.select(".rk-b")).attr("width",d=>val(d,i)==null?0:RW*val(d,i)/mx);
    document.getElementById("stYr").value=i;
    document.querySelectorAll(".yticks span").forEach(s=>s.classList.toggle("on",+s.dataset.i===i));
  }
  paths.filter(([n])=>STATES.includes(n)).each(function([n]){
    tip(this,"");  /* tip() wires hover; text is refreshed on each enter so it follows the year */
    this.addEventListener("mouseenter",()=>{const i=+document.getElementById("stYr").value;
      document.getElementById("tip").innerHTML=`<b>${n}</b><br>${yrs[i]}: ${val(n,i)==null?"–":fmt(val(n,i),1)+"%"} non-fossil`;});});
  const btn=document.getElementById("stPlay"), yr=document.getElementById("stYr");
  function play(){
    stopPlay(); let i=0; setYear(0,false); btn.textContent="❚❚ Pause"; btn.dataset.on="1";
    playTimer=setInterval(()=>{ i++; if(i>=yrs.length){stopPlay();btn.textContent="↻ Replay";return;} setYear(i,true); },1300);
  }
  btn.onclick=()=>{ if(btn.dataset.on==="1"){stopPlay();btn.textContent="▶ Play";} else play(); };
  yr.oninput=()=>{stopPlay();btn.textContent="▶ Play";setYear(+yr.value,true);};
  setYear(yrs.length-1,false);
  mapApi={play};
  if(!firstMapPlay){ firstMapPlay=true; setTimeout(()=>{ if(cur===5) play(); },500); }
}
function stopPlay(){ if(playTimer){clearInterval(playTimer);playTimer=null;} const b=document.getElementById("stPlay"); if(b) b.dataset.on=""; }

/* ---------- stage switching ---------- */
function drawIn(root){
  root.querySelectorAll("svg.chart path[fill=none]").forEach(p=>{
    if(!p.getAttribute("stroke")||p.getAttribute("stroke-width")<2||!p.getTotalLength)return;
    const L=p.getTotalLength(); p.style.strokeDasharray=L; p.style.strokeDashoffset=L;
    d3.select(p).transition().duration(1100).ease(d3.easeCubicOut).style("stroke-dashoffset",0);
  });
  d3.select(root).selectAll("circle.dot").style("opacity",0).transition().delay(900).duration(300).style("opacity",1);
}
function showStage(i,STEPS,instant){
  const el=document.getElementById("stageIn"), S=STEPS[i];
  const swap=()=>{ stopPlay(); el.innerHTML=S.stage(); el.querySelectorAll("[data-tip]").forEach(e=>tip(e,e.getAttribute("data-tip")));
    drawIn(el); if(S.after)S.after(); el.classList.remove("out"); };
  if(instant){swap();return;}
  el.classList.add("out"); setTimeout(swap,200);
}
function activate(i,STEPS,instant){
  if(i===cur&&!instant)return;
  cur=i; const S=STEPS[i];
  document.documentElement.dataset.sec=S.sec;
  document.querySelectorAll(".step").forEach((e,k)=>e.classList.toggle("on",k===i));
  document.getElementById("cnt").textContent=`${i+1} / ${STEPS.length}`;
  document.getElementById("prog").style.width=((i+1)/STEPS.length*100)+"%";
  showStage(i,STEPS,instant);
}

let io=null;
function render(){
  const STEPS=window.STEPS_=buildSteps();
  document.getElementById("steps").innerHTML=STEPS.map((s,i)=>`<section class="step${i===Math.max(cur,0)?" on":""}" data-i="${i}">
    <div class="kick">${s.kick}</div><h2>${s.h}</h2>${s.p}${s.go?`<a class="go" href="${s.go[1]}">${s.go[0]} →</a>`:""}${s.src?`<div class="src">${s.src}</div>`:""}</section>`).join("");
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) activate(+e.target.dataset.i,STEPS); }),{rootMargin:"-45% 0px -45% 0px"});
  document.querySelectorAll(".step").forEach(s=>io.observe(s));
  const keep=cur<0?0:cur; cur=-1; activate(keep,STEPS,true);
}
render();
loadSheet();
/* ?step=N shows the stage for step N without scrolling (used for screenshots) */
{const n=+new URLSearchParams(location.search).get("step"); if(n>0){ if(io)io.disconnect(); activate(n,window.STEPS_,true); }}
