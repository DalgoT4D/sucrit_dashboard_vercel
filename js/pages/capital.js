/* Investor engagement detail page. */
function p_capital(){
  const p=PAGE("capital"), iv=EXTRA.inv;
  const mob=iv.mobilised, announced=iv.announced, goal=iv.goal;
  return phead(p,`${conf("reported")} · India · indicators 7 & 7A · cumulative to Sep 2026`)+`
  <div class="detail-top">
    <div class="card"><div class="ct">Mobilised vs announced</div><div class="ctsub">Money actually mobilised against the value of commitments announced</div>
      ${containment(announced,mob,pcol("capital"))}
      <div style="margin-top:12px;font-size:12.5px;color:var(--ink-3)"><b style="color:var(--ink)">$${(announced-mob)|0}m announced but not yet mobilised.</b> $${mob}m mobilised so far; investor behaviour changes before capital flows do.</div>
    </div>
    <div class="card"><div class="ct">Distance to the goal</div><div class="ctsub">$1.2bn mobilisation target by 2030</div>
      <div class="ringwrap" style="margin-top:8px">${ring(mob,goal,{label:"of $1.2bn",unit:"",color:pcol("capital")})}
      <div><div class="tnum" style="font-size:30px;font-weight:700">$${fmt(mob,0)}m</div><div style="font-size:12.5px;color:var(--ink-3);margin-top:3px">${(mob/goal*100).toFixed(1)}% of the $1.2bn goal mobilised.</div></div></div>
    </div>
  </div>
  <div class="card" style="margin-top:16px"><div class="ct">Engagement so far</div><div class="ctsub">The earliest signals that de-risking is working · concentrated in Maharashtra, UP about a year behind</div>
    ${rail([{name:"Investors engaged",v:iv.investors,unit:"",color:pcol("capital")},{name:"Project concepts",v:iv.projects,unit:"",color:pcol("finance")},{name:"Investor events",v:iv.events,unit:"",color:pcol("capital")}],{share:false})}
    <div style="margin-top:12px;font-size:12.5px;color:var(--ink-3)">Translation to action: <b style="color:var(--ink)">${iv.signed}</b>. National only; CIFF confirmed finance indicators are still under development, so counts are lower bounds.</div>
  </div>`;
}
/* containment bar: announced (outline) vs delivered (fill) */
function containment(announced,delivered,col){
  col=col||css("--accent");
  const W=560,H=86,L=4,R=120,bw=W-L-R,bh=30,y=28;
  const x=d3.scaleLinear([0,announced],[0,bw]);
  const svg=D3U.svg(W,H,"chart","width:100%");
  svg.append("rect").attr("x",L).attr("y",y).attr("width",bw).attr("height",bh).attr("rx",6).attr("fill","none").attr("stroke",col).attr("stroke-width",1.6).attr("stroke-dasharray","5 4");
  svg.append("rect").attr("x",L).attr("y",y).attr("width",x(delivered)).attr("height",bh).attr("rx",6).attr("fill",col).attr("fill-opacity",.9);
  svg.append("text").attr("class","axl").attr("x",L).attr("y",y-8).attr("fill","var(--ink-2)").text(`Delivered $${delivered}m`);
  svg.append("text").attr("class","axl").attr("x",L+bw).attr("y",y-8).attr("text-anchor","end").attr("fill",col).text(`Announced $${announced}m`);
  svg.append("text").attr("class","axl").attr("x",L+bw+8).attr("y",y+bh/2+4).attr("fill","var(--ink-3)").text("goal $1.2bn");
  return D3U.out(svg);
}
