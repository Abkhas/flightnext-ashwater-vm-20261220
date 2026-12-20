// ASHWATER world data: 18 valleys x 5 fire kinds x 4 winds x 3 aircraft = 1080 sorties
const VALLEYS=["Ashwater","Kettle","Millrace","Pinefall","Emberford","Soot Creek","Red Fern","Hollow Pine","Cinder Vale","Smokehouse","Tar Hollow","Briar Run","Coal Seam","Dry Lightning","Moth Valley","Sparrow Burn","Ironwood","Last Reservoir"];
const FIRES=["crown fire","grass run","spot fire","fence-line fire","smoke-out"];
const WINDS=["west drift 84m","north shear","calm dawn","gusting ridge"];
const AIRCRAFT=[{name:"ASH",tank:2000,climb:260},{name:"MOTH",tank:1600,climb:310},{name:"KESTREL",tank:2400,climb:210}];
const HOUSES=[];VALLEYS.forEach((v,i)=>{HOUSES.push(v+" Mill House");HOUSES.push(v+" Kettle House")});
const JOBS=[["HOUSE SAVE",420,2000,108],["FIREBREAK",310,1400,84],["SPOTTER RESCUE",560,900,71],["BARN WETTING",260,1100,66],["RIDGE LINE",480,1800,97],["SCHOOL ROOF",390,1300,79]];
const REFITS=["tank door mend","scorch patch","prop polish","scoop lip","radio","hose reel","wing rib","coolant","seat harness","lamp","pump","filter","rudder trim","float seal","engine cowl","gauge","valve","spar cap","tail skid","mirror","winch","ladder","tank gauge","fire curtain"];
