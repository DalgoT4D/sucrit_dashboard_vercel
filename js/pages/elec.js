/* Non-fossil generation detail page. */
function p_elec(){
  const p=PAGE("elec"), g=geo;
  const series=sSeries("gen",g); const tgt=g==="National"?41:null;
  const capShare=D[g].s2a[year], genShare=D[g].gen[year];
  return phead(p,`${conf("reported")} · ${g==="National"?"India":g} · measures grid decarbonisation · Apr–Aug 2026`)+`
  <div class="detail-top">
    <div class="card"><div class="ct">Built vs generated, the gap that matters</div><div class="ctsub">Non-fossil share of capacity (built) vs of generation (generated)</div>
      ${rail([{name:"Built (capacity)",v:capShare,unit:"%",color:css("--wind")},{name:"Generated (electricity)",v:genShare,unit:"%",color:pcol("elec")}])}
      <div class="await" style="margin-top:14px;padding:14px 16px"><div class="ad" style="font-size:12.5px">${g==="National"?"India has":g+" has"} <b style="color:var(--ink)">built</b> more non-fossil power (${fmt(capShare,1)}% of capacity) than it <b style="color:var(--ink)">generates</b> (${fmt(genShare,1)}% of electricity). Non-fossil plants run fewer hours than coal, so the generated share trails the built share.</div></div>
    </div>
    <div class="card"><div class="ct">Non-fossil share of generation over time</div><div class="ctsub">${g==="National"?"~41% projected for 2030":"state series"}</div>
      ${trend(series,{color:pcol("elec"),unit:"%",target:tgt,targetLabel:tgt?"2030 · ~41%":""})}
    </div>
  </div>
  <div class="card" style="margin-top:16px"><div class="ct">How the states rank</div><div class="ctsub">Non-fossil share of generation, ${year===2026?"2026":year}${g!=="National"?` · ${g} highlighted`:""}</div>
    ${rankBars(x=>x==="National"?null:D[x].gen[year],"%",g,pcol("elec"))}
  </div>`;
}
