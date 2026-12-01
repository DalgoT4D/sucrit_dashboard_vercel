/* Start-up: wire the static buttons, draw the first page, then load live data. Loads last. */
document.getElementById("mburger").onclick=()=>document.body.classList.toggle("navopen");
document.getElementById("mscrim").onclick=()=>document.body.classList.remove("navopen");
document.getElementById("dlbtn").onclick=exportCSV;
render();
loadSheet();
