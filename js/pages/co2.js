/* CO2 per unit detail page. */
function p_co2(){
  const p=PAGE("co2"), g=geo;
  const series=sSeries("ei",g);
  return phead(p,`${conf("reported")} · ${g==="National"?"India":g} · lower is better`)+`
  <div class="detail-top">
    <div class="card"><div class="ct">Carbon per unit of electricity</div><div class="ctsub">Grams of CO₂ for each kWh, falling as the grid cleans up</div>
      <div class="bigstat"><span class="bsn tnum" style="color:${pcol("co2")}">${fmt(D[g].ei[year],0)}</span><span class="bsl">g CO₂ / kWh</span></div>
      <div style="font-size:12.5px;color:var(--ink-3)">${year>2023?`Down from ${fmt(D[g].ei[2023],0)} in 2023. `:""}${sheetNum("3A",g,year,"Fossil fleet only")!=null?`The fossil fleet alone emits about ${fmt(sheetNum("3A",g,year,"Fossil fleet only"),0)} g/kWh, clean power pulls the average down.`:""}</div>
    </div>
    <div class="card"><div class="ct">The downward trend</div><div class="ctsub">${g==="National"?"India":g} · g CO₂ / kWh</div>
      ${trend(series,{color:pcol("co2"),unit:" gCO₂/kWh"})}
    </div>
  </div>
  <div class="card" style="margin-top:16px"><div class="ct">How the states compare</div><div class="ctsub">Lower is cleaner, ${year===2026?"2026":year}</div>
    ${rankBarsAsc(x=>D[x].ei[year]," g",g,pcol("co2"))}
  </div>`;
}
