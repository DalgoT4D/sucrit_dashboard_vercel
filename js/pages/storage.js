/* Energy storage detail page. */
function p_storage(){
  const p=PAGE("storage");
  const work=EXTRA.storWork, order=EXTRA.storOrder;
  const series=eSeries(work);
  return phead(p,`${conf("reported")} · India · grid readiness · Sep 2026`)+`
  <div class="detail-top">
    <div class="card"><div class="ct">Grid readiness: working vs tendered</div><div class="ctsub">Storage is a binding constraint on high renewables; tendering is a leading signal of grid readiness</div>
      <div class="ringwrap" style="margin:6px 0 4px">${ring(work[3],order[3],{label:"of tendered",unit:"",color:pcol("storage")})}
        <div><div class="tnum" style="font-size:30px;font-weight:700">${fmt(work[3],1)} <span style="font-size:15px;color:var(--ink-3)">GWh working</span></div>
        <div style="font-size:12.5px;color:var(--ink-3);margin-top:3px">of <b style="color:var(--ink)">${order[3]} GWh</b> tendered across 18 projects. About 5% is working; 18.5% of orders have been cancelled.</div></div></div>
    </div>
    <div class="card"><div class="ct">Storage coming online</div><div class="ctsub">India · GWh working (2030 need: 235 GWh)</div>
      ${trend(series,{color:pcol("storage"),unit:" GWh",target:235,targetLabel:"2030 need · 235"})}
    </div>
  </div>
  <div class="await" style="margin-top:16px"><div class="at">${svg("batt")}State storage is tender-stage only</div>
    <div class="ad">Only 2026 tenders exist for the states (Maharashtra 0.5, Bihar 0.25, UP 0.003 GWh working). State-by-state comparison waits for the consolidated sheet.</div></div>`;
}
