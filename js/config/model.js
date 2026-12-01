/* Shared model: years, states, energy sources, current UI selection, extra series. */
/* ===================== model ===================== */
const YEARS=[2023,2024,2025,2026];
const STATES=["Assam","Bihar","Uttar Pradesh","Odisha","Maharashtra","Tamil Nadu"];
const GEOS=["National",...STATES];
const SHORT={"National":"India","Uttar Pradesh":"UP","Maharashtra":"MH","Tamil Nadu":"TN","Assam":"Assam","Bihar":"Bihar","Odisha":"Odisha"};
const SRC=[["solar","Solar","--solar"],["wind","Wind","--wind"],["hydro","Hydro","--hydro"],["bio","Biomass","--bio"],["nuc","Nuclear","--nuc"]];
let geo="National", year=2026, view="home", mapSrc="total";

/* extra headline series not in D */
const EXTRA={
  ev:{National:[4.7,6.4,7.5,8.3],Assam:[9.8,11.0,12.5,13.4],Bihar:[8.0,9.5,10.7,11.6],"Uttar Pradesh":[9.6,10.9,11.6,12.4],Odisha:[4.1,5.6,6.8,7.9],Maharashtra:[5.0,7.1,8.4,9.7],"Tamil Nadu":[4.3,5.8,6.9,8.0]},
  storWork:[0,0.2,0.8,13.5], storOrder:[40,115,221,284],
  capital:[0,null,null,32.3],
  /* indicators 7 & 7A (Secretariat, National, cumulative to Sep 2026) */
  inv:{mobilised:32.3,announced:325,goal:1200,investors:8,projects:23,events:4,signed:"1 transaction signed (MH e-trucks)"},
  busShare:[2.0,3.5,5.0,6.4], busUnits:5383
};
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
