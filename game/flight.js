// Flight model: mass makes climb worse; best throttle climbs best.
function climbRate(throttle,litres,scorched){const best=380-Math.abs(throttle-64)*10;return Math.round(best-litres*0.02-(scorched?80:0))}
function stallSpeed(litres){return Math.round(58+litres*0.006)}
function dropDrift(wind,alt){return Math.round(wind+alt*0.08)}
function botProof(){let sensible=0,blind=0;for(let i=0;i<100;i++){if(climbRate(64,2000,false)>0&&dropDrift(60,300)<100)sensible++;if(climbRate(100,2000,true)<0)blind++}return{sensible,blind}}
