/* Start-up: wire the static buttons, draw the first page, then load live data. Loads last. */
document.getElementById("mburger").onclick=()=>document.body.classList.toggle("navopen");
document.getElementById("mscrim").onclick=()=>document.body.classList.remove("navopen");
document.getElementById("dlbtn").onclick=exportCSV;
/* deep links from the Story page: index.html#elec opens that indicator */
{const h=location.hash.slice(1); if(PAGE(h)) view=h;}
render();
loadSheet();
