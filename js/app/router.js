/* Navigation (go) and redraw (render). render() keeps scroll; go() jumps to top. */
/* ===================== ROUTER ===================== */
function go(id){ view=id; mapSrc="total"; render(true); window.scrollTo({top:0}); document.body.classList.remove("navopen"); }
/* render(): in-page changes (source tiles, year/state filters, live data arriving) keep the scroll position.
   Only real navigation (go) jumps to the top. */
function render(nav){
  const p=PAGE(view)||PAGE("home");
  if(!p.state) geo="National";
  document.documentElement.dataset.sec=p.grp||"home";
  buildNav();
  const pg=document.getElementById("page");
  const keepY=nav?0:window.scrollY;
  if(!nav) pg.style.minHeight=pg.offsetHeight+"px"; /* stop the page collapsing mid-redraw, which is what yanked the scroll */
  pg.innerHTML=p.render();
  const sy=document.getElementById("selYear"); if(sy) sy.onchange=()=>{year=+sy.value;render();};
  const ss=document.getElementById("selState"); if(ss) ss.onchange=()=>{geo=ss.value;render();};
  pg.querySelectorAll("[data-tip]").forEach(el=>tip(el,el.getAttribute("data-tip")));
  pg.querySelectorAll("[data-go]").forEach(el=>el.onclick=()=>go(el.dataset.go));
  pg.querySelectorAll("[data-dl]").forEach(el=>el.onclick=()=>exportIndicator(el.dataset.dl));
  pg.querySelectorAll("[data-src]").forEach(el=>el.onclick=()=>{mapSrc=el.dataset.src;render();});
  bindMap();
  if(!nav){ window.scrollTo(0,keepY); requestAnimationFrame(()=>{pg.style.minHeight="";window.scrollTo(0,keepY);}); }
  else pg.style.minHeight="";
}
