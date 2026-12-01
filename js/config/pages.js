/* Page registry (PAGES): sidebar order, groups, units. Loads after the page files because it references their render functions. */
/* page definitions: nav + render */
const PAGES=[
 {grp:null,id:"home",n:"Overview",icon:"grid",render:renderHome},
 {grp:"Emissions",id:"emis",n:"Emissions intensity",unit:"%",icon:"cloud",head:true,render:p_emissions},
 {grp:"Emissions",id:"co2",n:"CO₂ per unit",unit:"gCO₂/kWh",icon:"co2",render:p_co2},
 {grp:"Emissions",id:"sink",n:"Carbon sink",unit:"MtCO₂",icon:"tree",mock:true,render:()=>p_await("Carbon sink from land","CO₂ absorbed by agroforestry and land restoration. Expected from the two-yearly forest survey; only Assam has an interim figure.")},
 {grp:"Clean power",id:"capacity",n:"Non-fossil installed capacity",nn:"Installed capacity",unit:"GW",icon:"bolt",head:true,state:true,render:p_capacity},
 {grp:"Clean power",id:"elec",n:"Share of electricity generated from non-fossil sources",nn:"Non-fossil generation",unit:"%",icon:"plug",head:true,state:true,render:p_elec},
 {grp:"Clean power",id:"storage",n:"Energy storage",nn:"Energy storage",unit:"GWh",icon:"batt",head:true,render:p_storage},
 {grp:"Clean power",id:"rco",n:"Buying vs the law",unit:"%",icon:"scale",mock:true,render:()=>p_await("Clean power bought vs the law (RCO)","Clean share of what power companies buy, against the legal requirement. Proxy only until BEE figures and the agreed formula arrive.")},
 {grp:"Transport",id:"ev",n:"Electric vehicles",unit:"%",icon:"car",head:true,state:true,render:p_ev},
 {grp:"Transport",id:"bus",n:"Electric buses",unit:"%",icon:"bus",head:true,render:p_bus},
 {grp:"Transport",id:"evpol",n:"EV policy updates",unit:"count",icon:"flag",mock:true,render:()=>p_await("EV policy updates","Policies introduced or revised, by year. Partner data not yet shared.")},
 {grp:"Finance",id:"capital",n:"Investor engagement",nn:"Investor engagement",unit:"$m",icon:"coin",head:true,render:p_capital},
 {grp:"Finance",id:"finance",n:"Climate finance",unit:"$m",icon:"bank",mock:true,render:()=>p_await("Public climate finance unlocked","Public money directed to climate action each year. No shared definition or link to the $58bn goal yet.")},
 {grp:"Finance",id:"instr",n:"Finance instruments",unit:"count",icon:"doc",mock:true,render:()=>p_await("State climate finance instruments","Green bonds, funds and similar tools a state has set up. Partner data not yet shared.")},
 {grp:"Finance",id:"pipe",n:"Project pipeline",unit:"count",icon:"stack",mock:true,render:()=>p_await("Project pipeline","Investible projects in preparation and reaching financial close. National counts exist on the sheet; state data pending.")},
 {grp:"Policy & learning",id:"learn",n:"Cross-state learning",unit:"count",icon:"share",mock:true,render:()=>p_await("Cross-state learning & replication","Approaches one state picked up from another. Mostly not yet in the sheet.")}
];
const PAGE=id=>PAGES.find(p=>p.id===id);
