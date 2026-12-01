/* Number formatting, confidence tags, tooltip. */
/* ===================== helpers ===================== */
const fmt=(v,d=1)=>v==null?"–":(+v).toLocaleString("en-IN",{minimumFractionDigits:d,maximumFractionDigits:d});
const CONFL={reported:"Measured",modelled:"Modelled",proxy:"Proxy",mock:"Placeholder",derived:"Derived"};
const conf=(k)=>`<span class="conf ${k}"><i></i>${CONFL[k]||k}</span>`;
function tip(el,html){el.addEventListener("mouseenter",e=>{const t=document.getElementById("tip");t.innerHTML=html;t.style.opacity=1;mv(e);});el.addEventListener("mousemove",mv);el.addEventListener("mouseleave",()=>document.getElementById("tip").style.opacity=0);}
function mv(e){const t=document.getElementById("tip");let x=e.clientX+14,y=e.clientY+14;if(x+t.offsetWidth>innerWidth-10)x=e.clientX-t.offsetWidth-14;if(y+t.offsetHeight>innerHeight-10)y=e.clientY-t.offsetHeight-14;t.style.left=x+"px";t.style.top=y+"px";}
