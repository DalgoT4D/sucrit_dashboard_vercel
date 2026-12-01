/* Electric buses detail page. */
function p_bus(){
  const p=PAGE("bus");
  const series=eSeries(EXTRA.busShare);
  return phead(p,`${conf("mock")} · India`)+`
  <div class="detail-top">
    <div class="card"><div class="ct">Electric share of new buses</div><div class="ctsub">Share of bus sales going electric</div>
      <div class="bigstat"><span class="bsn tnum" style="color:${pcol("bus")}">${fmt(EXTRA.busShare[3],1)}%</span><span class="bsl">of bus sales · ${EXTRA.busUnits.toLocaleString("en-IN")} units</span></div>
      <div style="font-size:12.5px;color:var(--ink-3)">Buses-on-road in public fleets aren't collected yet, only the sales share and unit count exist.</div>
    </div>
    <div class="card"><div class="ct">Over time</div><div class="ctsub">India · electric share of new buses · target 40%</div>
      ${trend(series,{color:pcol("bus"),unit:"%",target:40,targetLabel:"2030 · 40%"})}
    </div>
  </div>`;
}
