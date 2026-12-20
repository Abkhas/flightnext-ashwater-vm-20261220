const cv=document.getElementById('c'),x=cv.getContext('2d');
const shot=+new URLSearchParams(location.search).get('shot')||1;
let S={t:0,throttle:72,litres:2000,alt:420,spd:96,hdg:76,bank:-18,fire:38,money:437,grade:'A',scorch:true,msg:'Eight hundred litres won\'t wet both roofs, Ash.'};
if(shot==2){S.litres=1400;S.alt=210;S.spd=74;S.msg='Scoop steady, Wren — stall +6 kt!'}
if(shot==3){S.msg='Mend it, borrow MOTH\'s door, or fly bent.'}
if(shot==4){S.grade='D';S.msg='Drifted 84 m. Kettle House lost.'}
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(e.key==' '){S.litres=Math.max(0,S.litres-1200);S.msg='Split drop! 800 L left for Kettle.'}if(e.key.toLowerCase()=='f'){S.litres=0;S.msg='Full dump! Back in 96 s.'}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
function rr(a,b,w,h,r,c){x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()}
function txt(s,a,b,size,c='#fff',align='left',bold=800){x.fillStyle=c;x.font=bold+' '+size+'px Arial';x.textAlign=align;x.fillText(s,a,b)}
function poly(p,c){x.fillStyle=c;x.beginPath();x.moveTo(p[0][0],p[0][1]);p.slice(1).forEach(q=>x.lineTo(q[0],q[1]));x.closePath();x.fill()}
function scene(){
 let g=x.createLinearGradient(0,0,0,640);g.addColorStop(0,'#f7c873');g.addColorStop(.45,'#e88a5a');g.addColorStop(1,'#3d5a4a');x.fillStyle=g;x.fillRect(0,0,1024,640);
 // mountains
 poly([[0,390],[150,180],[300,390]],'#5b4a5e');poly([[180,390],[390,140],[610,390]],'#6b5468');poly([[520,390],[760,170],[1024,390]],'#4c4258');
 poly([[355,175],[390,140],[430,178],[405,190],[380,178]],'#fff2d8');
 // valley floor + reservoir
 poly([[0,390],[1024,390],[1024,640],[0,640]],'#476b4f');
 let lg=x.createLinearGradient(0,470,0,640);lg.addColorStop(0,'#7fd4d8');lg.addColorStop(1,'#1d6f8e');x.fillStyle=lg;x.beginPath();x.ellipse(210,585,330,95,-.12,0,7);x.fill();
 x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();x.arc(70+i*48,560+((i*37)%55),26,3.4,5.8);x.stroke()}
 // pine forest
 for(let i=0;i<90;i++){let px=(i*83)%1024,py=395+((i*47)%150),h=34+((i*29)%48);if(px>650&&py<520)continue;poly([[px,py-h],[px-11,py],[px+11,py]],i%3?'#214d35':'#2d6a45');x.fillStyle='#4a3220';x.fillRect(px-2,py,4,10)}
 // fire wall right
 for(let i=0;i<46;i++){let px=760+((i*53)%250),py=500-((i*71)%210),h=70+((i*41)%130);poly([[px,py-h],[px-24,py],[px+26,py]],i%3?'rgba(255,92,20,.88)':'rgba(255,176,32,.92)')}
 x.fillStyle='rgba(60,50,60,.55)';for(let i=0;i<16;i++){x.beginPath();x.ellipse(800+i*14,300-i*13,70+i*7,30+i*3,-.5,0,7);x.fill()}
 // houses + fence
 house(690,500,'MILL HOUSE',false);house(855,545,'KETTLE HOUSE',shot==4);
 x.strokeStyle='#e8d8a8';x.lineWidth=4;x.beginPath();x.moveTo(620,545);x.lineTo(980,545);x.stroke();
 for(let i=0;i<13;i++){x.fillStyle=i<8?'#ff7a1a':'#8a6a42';x.fillRect(625+i*29,528,6,34)}
 // footprint ellipse + ring
 x.strokeStyle='#7ff3ff';x.lineWidth=6;x.beginPath();x.ellipse(735,505,105,30,-.15,0,7);x.stroke();
 x.strokeStyle='#ffe45e';x.lineWidth=8;x.beginPath();x.arc(735,455,52,0,7);x.stroke();
 rr(470,548,260,30,8,'rgba(0,0,0,.72)');txt('WATER LANDS HERE · DRIFT 84 M',482,569,17,'#7ff3ff');
 // Tam spotter
 person(610,520,'#ffd23f','OLD TAM');
 plane(430,350,1.15,S.bank);
 // drop curtain
 if(shot==1){x.fillStyle='rgba(150,225,255,.65)';for(let i=0;i<70;i++)x.fillRect(520+((i*37)%180),390+((i*53)%105),4,18)}
}
function house(px,py,name,burnt){x.fillStyle=burnt?'#222':'#f3e2c2';x.fillRect(px-42,py-42,84,58);poly([[px-52,py-42],[px,py-82],[px+52,py-42]],burnt?'#111':'#b33a2b');x.fillStyle='#ffe9a8';x.fillRect(px-24,py-24,18,22);x.fillRect(px+12,py-24,18,22);rr(px-58,py+20,116,24,6,'rgba(0,0,0,.75)');txt(name,px,py+37,15,'#fff','center')}
function person(px,py,c,name){x.fillStyle=c;x.beginPath();x.arc(px,py-42,13,0,7);x.fill();x.fillStyle='#263238';x.fillRect(px-10,py-30,20,42);x.strokeStyle=c;x.lineWidth=8;x.beginPath();x.moveTo(px+8,py-22);x.lineTo(px+38,py-52);x.stroke();poly([[px+38,py-52],[px+70,py-42],[px+38,py-30]],'#ff5252');txt(name,px,py+28,14,'#fff','center')}
function plane(px,py,s,bank){x.save();x.translate(px,py);x.rotate(bank*Math.PI/180);x.scale(s,s);
 // tail, fuselage, wing
 poly([[-230,10],[-285,-55],[-245,-62],[-180,-8]],'#c93b2e');poly([[-235,18],[-300,48],[-205,42]],'#e8eef2');
 let fg=x.createLinearGradient(-220,-40,260,60);fg.addColorStop(0,'#f4f7f8');fg.addColorStop(.6,'#d7e6ea');fg.addColorStop(1,'#8fb6c4');x.fillStyle=fg;x.beginPath();x.ellipse(0,0,265,52,0,0,7);x.fill();
 x.fillStyle='#c93b2e';x.fillRect(-250,-8,500,18);txt('ASHWATER',-150,42,28,'#17384a');
 poly([[-30,-18],[95,-150],[175,-138],[70,8]],'#e8eef2');poly([[40,22],[150,105],[205,92],[95,8]],'#b9d2dc');
 x.fillStyle='#333';x.beginPath();x.ellipse(105,-132,18,58,.5,0,7);x.fill();x.beginPath();x.ellipse(185,88,16,52,.5,0,7);x.fill();
 // cockpit + Wren large
 x.fillStyle='#9adcf0';x.beginPath();x.ellipse(92,-48,72,34,-.12,0,7);x.fill();
 x.fillStyle='#7a4a2b';x.beginPath();x.arc(82,-72,25,0,7);x.fill();x.fillStyle='#263238';x.fillRect(58,-52,52,48);
 x.strokeStyle='#ffd23f';x.lineWidth=13;x.beginPath();x.moveTo(62,-58);x.quadraticCurveTo(-10,-88,-95,-62);x.stroke();
 txt('WREN OKAFOR',40,-112,17,'#fff','center');
 // tank + scorch
 rr(-95,38,190,42,18,'#2e7da8');txt(S.litres+' L',0,68,28,'#fff','center');
 x.fillStyle='rgba(30,20,15,.75)';x.beginPath();x.ellipse(145,-105,42,18,.5,0,7);x.fill();txt('SCORCHED',145,-112,14,'#ffb74d','center');
 x.restore()}
function hud(){
 rr(12,10,1000,118,14,'rgba(20,16,24,.88)');
 txt('THE FIRE DRINKS FIRST — EVERY LITRE MAKES YOU CLIMB SLOWER',512,38,27,'#ffe45e','center');
 rr(190,48,644,34,8,'#b71c1c');txt('FIRE AT THE FENCE LINE · 0:38 · YOUR CALL',512,73,25,'#fff','center');
 rr(28,88,472,36,8,'#1565c0');txt('1 SPLIT 1,200L · 800L LEFT · BOTH WET 22S',42,113,21);
 rr(524,88,472,36,8,'#6a1b9a');txt('2 DUMP 2,000L · 0L LEFT · KETTLE BURNS',538,113,21);
 rr(14,140,205,92,12,'rgba(0,0,0,.78)');txt(S.litres+' L',28,185,46,'#7ff3ff');txt('CLIMB +'+climbRate(S.throttle,S.litres,true)+' FPM',28,216,20,'#ffb74d');
 rr(805,140,205,92,12,'rgba(0,0,0,.78)');txt('0:38',900,190,52,'#ff5252','center');txt('TO FENCE LINE',900,218,17,'#fff','center');
 rr(250,238,524,38,19,'rgba(255,255,255,.94)');txt('"'+S.msg+'"',512,263,19,'#263238','center');
 // bottom dials/footer
 rr(0,586,1024,54,0,'rgba(12,18,24,.94)');
 txt('SPD '+S.spd+'KT ALT '+Math.round(S.alt)+'FT HDG076 THR'+Math.round(S.throttle)+'% STALL'+stallSpeed(S.litres)+'KT',18,620,22,'#b9f6ca');
 txt('A ×1.25 · 18×5×4×3=1,080',1010,620,20,'#ffe45e','right');
}
function panel(){
 scene();hud();
 if(shot==2){rr(190,300,644,92,16,'rgba(0,0,0,.82)');txt('SCOOP 1,400 L · STALL +6 KT',512,352,42,'#7ff3ff','center');txt('CLIMB FALLS AS TANK FILLS',512,382,22,'#ffb74d','center')}
 if(shot==3){rr(70,150,884,390,18,'rgba(24,20,28,.94)');txt('BIBI — REFIT & JOBS',512,195,36,'#ffe45e','center');
  JOBS.slice(0,3).forEach((j,i)=>{rr(105,220+i*72,520,58,10,'#37474f');txt(j[0]+'  +$'+j[1]+'  '+j[2]+'L  '+j[3]+'S',125,257+i*72,25)});
  rr(650,220,270,200,10,'#4e342e');txt('WING SCORCHED',785,260,25,'#ffb74d','center');txt('−140 M CLIMB',785,300,30,'#ff5252','center');txt('MEND $180 · 2H',785,345,22,'#fff','center');txt('BORROW MOTH DOOR',785,380,20,'#7ff3ff','center');txt('MOTH GROUNDED · LEAK 40L/MIN',785,408,16,'#fff','center');
  txt('THROTTLE→CLIMB  NOW 72% +180 · BEST 64% +260 · FULL 100% −90 HOT',512,505,23,'#b9f6ca','center');person(900,520,'#ff8a65','BIBI')}
 if(shot==4){rr(70,150,884,390,18,'rgba(24,16,20,.95)');txt('DROP DRIFTED · KETTLE HOUSE LOST',512,205,40,'#ff5252','center');
  x.strokeStyle='#ff5252';x.lineWidth=7;x.beginPath();x.arc(855,205,48,0,7);x.stroke();txt('D',855,225,58,'#ff5252','center');
  x.strokeStyle='#7ff3ff';x.lineWidth=5;x.beginPath();x.moveTo(150,460);x.lineTo(330,430);x.lineTo(500,360);x.lineTo(650,300);x.stroke();
  x.strokeStyle='#ffe45e';x.setLineDash([10,8]);x.beginPath();x.moveTo(150,390);x.lineTo(650,390);x.stroke();x.setLineDash([]);
  txt('DRIFT 84 M',650,290,28,'#ff5252','right');txt('FLOOR 60 M',650,382,22,'#ffe45e','right');
  txt('800 L SPARE — TOO LATE · PAY $0 · MILL WET / KETTLE BURNED',512,495,25,'#fff','center');
  rr(190,505,644,34,8,'#1565c0');txt('FIX: MEND DOOR OR DROP AT 300 FT',512,529,22,'#fff','center')}
}
function tick(){S.t++;if(keys.w)S.throttle=Math.min(100,S.throttle+.4);if(keys.s)S.throttle=Math.max(0,S.throttle-.4);if(keys.a)S.bank-=1;if(keys.d)S.bank+=1;S.alt+=climbRate(S.throttle,S.litres,true)/600;if(S.alt<95&&S.litres<2000)S.litres=Math.min(2000,S.litres+8);panel();requestAnimationFrame(tick)}
tick();
