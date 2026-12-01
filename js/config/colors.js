/* Colour behaviour: section colours, per-indicator colours, sidebar group info. */
/* navy is the brand; logo colours are reserved for energy sources (+ rose for transport) */
const SECCOL={ghg:"#0F244C",pow:"#1A315C",trn:"#C5496B",fin:"#26406E",pol:"#5E7596"};
/* per-indicator colour: aggregates/money/storage/emissions in navy shades; transport in rose shades */
const PCOL={
  emis:"#0F244C", co2:"#2A4A7A", sink:"#5E7596",
  capacity:"#1A315C", elec:"#35527E", storage:"#5E7596", rco:"#44506A",
  ev:"#C5496B", bus:"#E08BA0", evpol:"#A33455",
  capital:"#26406E", finance:"#44506A", instr:"#6B7890", pipe:"#4A5E82",
  learn:"#5E7596"
};
const pcol=id=>PCOL[id]||SECCOL.pow;
/* sidebar group → section colour + its first (headline) page */
const GRPINFO={"Emissions":{first:"emis",c:SECCOL.ghg},"Clean power":{first:"capacity",c:SECCOL.pow},"Transport":{first:"ev",c:SECCOL.trn},"Finance":{first:"capital",c:SECCOL.fin},"Policy & learning":{first:"learn",c:SECCOL.pol}};
