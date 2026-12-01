/* CSV downloads: all data and per-indicator. */
function exportCSV(){
  const N="National";
  const rows=[
    ["Indicator","Unit","Confidence","Latest value","As of","Note"],
    ["1 Reduction in emissions intensity of GDP","% vs 2005","Master Sheet",fmt(ghgCut(2026),1),"2026","Read from the programme Master Sheet; NDC target "+fmt(ghgCut(2030)||45,0)+"% by 2030"],
    ["2 Non-fossil installed capacity (total and by source)","GW","Measured",fmt(D[N].total[2026],1),"2026","Solar, wind, hydro, biomass, nuclear combined"],
    ["2A Non-fossil share of installed capacity","%","Measured",fmt(D[N].s2a[2026],1),"2026",""],
    ["3 Share of electricity generated from non-fossil sources","% of generation","Measured",fmt(D[N].gen[2026],1),"Apr–Aug 2026","Truest measure of grid decarbonisation"],
    ["3A Power sector emissions intensity","gCO₂/kWh","Measured",fmt(D[N].ei[2026],0),"2026","Lower is better"],
    ["4 RCO compliance","% (and points vs required share)","Proxy","","2026","Awaiting BEE figures and the agreed formula"],
    ["5 Energy storage tendered and operational","GWh (and % of tendered operational)","Measured",fmt(EXTRA.storWork[3],1)+" operational of "+EXTRA.storOrder[3]+" tendered","Sep 2026",""],
    ["6 Storage-based generation","% of supply","","","","Not yet collected"],
    ["7 Capital mobilised","$ million","Measured",fmt(EXTRA.inv.mobilised,1),"Sep 2026 (cumulative)",EXTRA.inv.investors+" investors, "+EXTRA.inv.projects+" project concepts, "+EXTRA.inv.signed],
    ["7A Investment commitments announced","$ million","Measured",fmt(EXTRA.inv.announced,0),"Sep 2026 (cumulative)",""],
    ["8 Cross-state learning","count (events, products, adoptions)","","","","Mostly not yet in the sheet"],
    ["Zero-emission vehicle sales","% of new sales","Placeholder",fmt(EXTRA.ev[N][3],1),"FY2025-26","New-sales share across cars, 2W and 3W"],
    ["Electric buses","% of new sales","Placeholder",fmt(EXTRA.busShare[3],1),"FY2025-26",EXTRA.busUnits.toLocaleString("en-IN")+" units"]
  ];
  const csv="﻿"+rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  a.download="sucrit-indicators-2026.csv"; document.body.appendChild(a); a.click();
  a.remove(); URL.revokeObjectURL(a.href);
}

/* ---- per-indicator download: years, states, values, source; placeholders flagged ---- */
const stName=g=>g==="National"?"India (National)":g;
const DLSRC={
  capacity:"SuCRIT consolidated sheet — MNRE / CEA",
  elec:"SuCRIT consolidated sheet — CEA",
  co2:"SuCRIT consolidated sheet — CEA emission factors",
  storage:"SuCRIT consolidated sheet — MNRE / state tenders",
  capital:"SuCRIT Secretariat — investor pipeline (indicators 7 & 7A)",
  ev:"Placeholder — awaiting VAHAN / partner data",
  bus:"Placeholder — awaiting partner data",
  emis:"WRI India — modelled, beyond business-as-usual"
};
function dRows(keys,base,src){ /* keys: [[metric,key,unit]] pulled from D across all states */
  const rows=[];
  keys.forEach(([metric,key,unit])=>{
    GEOS.forEach(g=>{
      [2023,2024,2025,2026,2030].forEach(y=>{
        const v=D[g]?.[key]?.[y];
        if(v==null) return;
        rows.push([metric,unit,stName(g),y,v,(y===2030?"Target (NEP/NDC)":base),src]);
      });
    });
  });
  return rows;
}
function eRows(metric,unit,arr,conf,src,state="India (National)"){
  const rows=[];
  YEARS.forEach((y,i)=>{const v=arr?.[i]; if(v==null) return; rows.push([metric,unit,state,y,v,conf,src]);});
  return rows;
}
function dlRows(id){
  const S=DLSRC, iv=EXTRA.inv;
  if(id==="capacity") return dRows([["Non-fossil installed capacity (total)","total","GW"],["Solar","solar","GW"],["Wind","wind","GW"],["Hydro","hydro","GW"],["Biomass","bio","GW"],["Nuclear","nuc","GW"],["Non-fossil share of installed capacity","s2a","%"],["Non-fossil share of annual additions","s2b","%"]],"Measured",S.capacity);
  if(id==="elec") return dRows([["Share of electricity generated from non-fossil sources","gen","% of generation"]],"Measured",S.elec);
  if(id==="co2") return dRows([["Power sector emissions intensity","ei","gCO₂/kWh"]],"Measured",S.co2);
  if(id==="ev"){ let r=[]; GEOS.forEach(g=>{ r=r.concat(eRows("Electric vehicle share of new sales","% of new sales",EXTRA.ev[g],"Placeholder",S.ev,stName(g))); }); return r; }
  if(id==="bus"){ let r=eRows("Electric bus share of new sales","% of new sales",EXTRA.busShare,"Placeholder",S.bus);
    r.push(["Electric buses sold","units","India (National)",2026,EXTRA.busUnits,"Placeholder",S.bus]); return r; }
  if(id==="storage"){ let r=eRows("Energy storage operational","GWh",EXTRA.storWork,"Measured",S.storage).concat(eRows("Energy storage tendered","GWh",EXTRA.storOrder,"Measured",S.storage));
    [["Maharashtra",0.5],["Bihar",0.25],["Uttar Pradesh",0.003]].forEach(([g,v])=>r.push(["Energy storage operational","GWh",g,2026,v,"Proxy (tender-stage)",S.storage]));
    r.push(["Operational as % of tendered","%","India (National)",2026,+(EXTRA.storWork[3]/EXTRA.storOrder[3]*100).toFixed(1),"Measured",S.storage]); return r; }
  if(id==="capital"){ let r=eRows("Capital mobilised","$ million",EXTRA.capital,"Measured",S.capital);
    r.push(["Investment commitments announced (cumulative)","$ million","India (National)","to Sep 2026",iv.announced,"Measured",S.capital]);
    r.push(["Mobilisation goal","$ million","India (National)",2030,iv.goal,"Target",S.capital]);
    r.push(["Investors engaged","count","India (National)","to Sep 2026",iv.investors,"Measured",S.capital]);
    r.push(["Project concepts","count","India (National)","to Sep 2026",iv.projects,"Measured",S.capital]);
    r.push(["Investor events","count","India (National)","to Sep 2026",iv.events,"Measured",S.capital]);
    r.push(["Transactions signed","count","India (National)","to Sep 2026",1,"Measured",S.capital+" (MH e-trucks)"]); return r; }
  if(id==="emis") return [
    ["Extra cut in emissions intensity vs business-as-usual","%","India (National)","2025",7.4,"Modelled",S.emis],
    ["Extra cut in emissions intensity vs business-as-usual","%","India (National)",2030,21.7,"Modelled",S.emis+" — vs BAU, not vs 2005 (indicator 1 baseline to reconcile)"]];
  return null; /* mock / no data yet */
}
function exportIndicator(id){
  const p=PAGE(id), name=(p&&p.n)||id;
  const rows=dlRows(id);
  const header=["Indicator","Metric","Unit","State","Year","Value","Confidence","Source"];
  const body=rows ? rows.map(r=>[name,...r])
                  : [[name,"(no data yet)","—","—","—","","Placeholder","Awaiting partner data — not in the beta"]];
  const csv="﻿"+[header,...body].map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const slug=String(name).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,42)||id;
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  a.download="sucrit-"+slug+".csv"; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(a.href);
}
