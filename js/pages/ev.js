/* Electric vehicles detail page. */
function p_ev(){
  const p=PAGE("ev"), g=geo;
  const series=eSeries(EXTRA.ev[g]||EXTRA.ev.National);
  const segs=[["Two-wheelers",6.6],["Three-wheelers",31.7],["Cars",4.6],["Buses",6.4],["Trucks",1.6]];
  return phead(p,`${conf("mock")} · ${g==="National"?"India":g} · FY2025-26`)+`
  <div class="detail-top">
    <div class="card"><div class="ct">Electric share of new sales</div><div class="ctsub">India · by vehicle category</div>
      ${rail(segs.map((s,i)=>({name:s[0],v:s[1],unit:"%",color:[css("--brand"),css("--wind"),css("--hydro"),css("--solar"),css("--nuc")][i]})))}
      <div style="margin-top:10px;font-size:11.5px;color:var(--ink-4)">Three-wheelers (e-rickshaws) lead; trucks barely started.</div>
    </div>
    <div class="card"><div class="ct">Zero-emission vehicle share over time</div><div class="ctsub">${g==="National"?"India":g} · target 30% by 2030</div>
      ${trend(series,{color:pcol("ev"),unit:"%",target:30,targetLabel:"2030 · 30%"})}
    </div>
  </div>
  <div class="card" style="margin-top:16px"><div class="ct">How the states rank</div><div class="ctsub">ZEV share of new sales, ${year===2026?"2026":year}${g!=="National"?` · ${g} highlighted`:""} · placeholder state data</div>
    ${rankBars(x=>(EXTRA.ev[x]||[])[YEARS.indexOf(year)]??null,"%",g,pcol("ev"))}
  </div>`;
}
