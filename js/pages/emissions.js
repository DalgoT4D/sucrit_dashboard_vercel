/* Emissions intensity detail page. */
function p_emissions(){
  const p=PAGE("emis");
  const series=[{l:"BAU",v:0},{l:"'25",v:7.4},{l:"2030",v:21.7}];
  return phead(p,`${conf("modelled")} · India · beyond business-as-usual`)+`
  <div class="detail-top">
    <div class="card"><div class="ct">Extra cut in emissions intensity</div><div class="ctsub">Carbon per rupee of GDP, beyond the NDC path</div>
      <div class="bigstat"><span class="bsn tnum" style="color:${pcol("emis")}">21.7%</span><span class="bsl">less by 2030</span></div>
      <div class="goalbar"><div class="track"><div class="fillb" style="width:${21.7/30*100}%"></div><div class="gmark" style="left:${15/30*100}%"></div></div>
      <div class="glabs"><span>0%</span><span>15% goal</span><span>30%</span></div></div>
      <div style="margin-top:12px;font-size:12.5px;color:var(--ink-3)">Ahead of the ~15% programme goal. A 2025 interim reading sits at 7.4%.</div>
    </div>
    <div class="card"><div class="ct">The modelled path</div><div class="ctsub">Scenario values, the measured figure waits for India's next climate report (BTR)</div>
      ${trend(series,{color:pcol("emis"),unit:"%",target:15,targetLabel:"goal · ~15%"})}
    </div>
  </div>
  <div class="await" style="margin-top:16px">
    <div class="ad">These are WRI India scenario values, not an observed outcome. No measured figure exists until India files its Biennial Transparency Report. The sector split shown elsewhere is illustrative, to prompt a real breakdown.</div></div>`;
}
