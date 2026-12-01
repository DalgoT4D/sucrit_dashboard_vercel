/* Emissions intensity detail page. All numbers come from the Master Sheet: indicator 1 (economy-wide) and 3A (power sector). */
function p_emissions(){
  const p=PAGE("emis");
  const cut=ghgCut(year), tgt30=ghgCut(2030), tgt35=ghgCut(2035), AX=50;
  const series=YEARS.map(y=>({l:"'"+String(y).slice(2),v:ghgCut(y)}));
  const pei=D.National.ei[year], fossil=sheetNum("3A","National",year,"Fossil fleet only");
  return phead(p,`India · ${SHEET.live?"live from the Master Sheet":"Master Sheet snapshot"}`)+`
  <div class="detail-top">
    <div class="card"><div class="ct">Reduction in emissions intensity of GDP</div><div class="ctsub">Compared with 2005, ${year}</div>
      <div class="bigstat"><span class="bsn tnum" style="color:${pcol("emis")}">${cut==null?"–":fmt(cut,1)+"%"}</span><span class="bsl">lower than the 2005 level</span></div>
      <div class="goalbar"><div class="track"><div class="fillb" style="width:${(cut||0)/AX*100}%"></div>${tgt30!=null?`<div class="gmark" style="left:${tgt30/AX*100}%"></div>`:""}</div>
      <div class="glabs"><span>0%</span><span>${tgt30!=null?fmt(tgt30,0)+"% NDC 2030":""}</span><span>${AX}%</span></div></div>
      <div style="margin-top:12px;font-size:12.5px;color:var(--ink-3)">The NDC asks for ${tgt30!=null?fmt(tgt30,0):"–"}% by 2030${tgt35!=null?` and ${fmt(tgt35,0)}% by 2035`:""}.</div>
    </div>
    <div class="card"><div class="ct">Over time</div><div class="ctsub">Reduction vs 2005, India${tgt30!=null?` · dashed line = ${fmt(tgt30,0)}% target for 2030`:""}</div>
      ${trend(series,{color:pcol("emis"),unit:"%",target:tgt30,targetLabel:""})}
    </div>
  </div>
  <div class="card" style="margin-top:16px"><div class="ct">Power sector emissions intensity</div><div class="ctsub">Grams of CO₂ per kWh of electricity generated, India, ${year}</div>
    <div class="bigstat"><span class="bsn tnum" style="color:${pcol("co2")}">${fmt(pei,0)}</span><span class="bsl">g CO₂ / kWh${fossil!=null?` · the fossil fleet alone emits ${fmt(fossil,0)}`:""}</span></div>
    <div style="font-size:12.5px;color:var(--ink-3)">The electricity part of the picture. <a class="tlink" data-go="co2">See the state comparison</a>.</div>
  </div>`;
}
