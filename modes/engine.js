// Pawverse original modes: Battle Royale, Rocket Paw, Hybrid. Hand-drawn canvas, zero copied assets.
const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),hud=document.getElementById('hud');
const MODE=document.body.dataset.mode;let W,H;function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight-(document.querySelector('header')?.offsetHeight||90);if(typeof hyClamp==='function')hyClamp()}addEventListener('resize',rs);rs();
const K={};addEventListener('keydown',e=>{K[e.key.toLowerCase()]=1;if(e.key===' ')K.space=1});addEventListener('keyup',e=>{K[e.key.toLowerCase()]=0;if(e.key===' ')K.space=0});
let tx=0,ty=0,tap=0;cv.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;tap=1;if(over)location.reload()},{passive:true});cv.addEventListener('click',()=>{if(over)location.reload()});
cv.addEventListener('touchmove',e=>{e.preventDefault();const dx=e.touches[0].clientX-tx,dy=e.touches[0].clientY-ty;
 if(MODE==='hy'&&Math.max(Math.abs(dx),Math.abs(dy))>24){if(Math.abs(dx)>Math.abs(dy))hySetDir(Math.sign(dx),0);else hySetDir(0,Math.sign(dy));tx=e.touches[0].clientX;ty=e.touches[0].clientY;return}
 K.a=dx<-20;K.d=dx>20;K.w=dy<-20;K.s=dy>20},{passive:false});cv.addEventListener('touchend',()=>{K.a=K.d=K.w=K.s=0;setTimeout(()=>tap=0,100)});
const rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function xp(n){let s=JSON.parse(localStorage.getItem('pawverse')||'{"xp":0}');s.xp=(s.xp||0)+n;s.modeXp=s.modeXp||{};const pid=MODE==='br'?'br':MODE==='rp'?'rocket':'puppy';s.modeXp[pid]=(s.modeXp[pid]||0)+n;localStorage.setItem('pawverse',JSON.stringify(s));return s.xp}
function dog(x,y,s,c){ctx.save();ctx.translate(x,y);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,0,16*s,11*s,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(14*s,-8*s,9*s,0,7);ctx.fill();ctx.fillRect(4*s,-22*s,5*s,12*s);ctx.fillRect(14*s,-22*s,5*s,12*s);ctx.strokeStyle=c;ctx.lineWidth=4*s;ctx.beginPath();ctx.moveTo(-15*s,0);ctx.quadraticCurveTo(-26*s,-12*s,-22*s,-20*s);ctx.stroke();ctx.restore()}
function deer(x,y,s){ctx.save();ctx.translate(x,y);ctx.fillStyle='#a9744f';ctx.beginPath();ctx.ellipse(0,0,18*s,12*s,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(16*s,-12*s,9*s,0,7);ctx.fill();ctx.strokeStyle='#e8d8b0';ctx.lineWidth=3*s;ctx.beginPath();ctx.moveTo(14*s,-20*s);ctx.lineTo(8*s,-34*s);ctx.moveTo(20*s,-20*s);ctx.lineTo(26*s,-34*s);ctx.stroke();ctx.restore()}
function bg(c1,c2){let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(255,255,255,.08)';for(let x=0;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<H;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}}
function move(p,sp){if(K.a||K.arrowleft)p.x-=sp;if(K.d||K.arrowright)p.x+=sp;if(K.w||K.arrowup)p.y-=sp;if(K.s||K.arrowdown)p.y+=sp;p.x=cl(p.x,20,W-20);p.y=cl(p.y,20,H-20)}
let over='',score=0,t=0;
// --- Battle Royale: shrinking zone, loot, bots, build walls (B), shoot (space) ---
let br={p:{x:400,y:300,hp:100,ammo:30,wood:50},bots:[],loot:[],walls:[],shots:[],zone:900};
for(let i=0;i<19;i++)br.bots.push({x:rnd(40,900),y:rnd(40,600),hp:60,cd:rnd(0,2)});
for(let i=0;i<40;i++)br.loot.push({x:rnd(40,900),y:rnd(40,600),k:['ammo','hp','wood'][i%3]});
function stepBR(){bg('#274d2d','#122b18');t+=1/60;br.zone=Math.max(120,900-t*9);let c={x:W/2,y:H/2};
 ctx.strokeStyle='#c084fc';ctx.lineWidth=5;ctx.beginPath();ctx.arc(c.x,c.y,br.zone,0,7);ctx.stroke();
 br.loot=br.loot.filter(l=>{ctx.fillStyle=l.k=='hp'?'#f87171':l.k=='ammo'?'#facc15':'#b07a45';ctx.fillRect(l.x-7,l.y-7,14,14);if(dist(l,br.p)<24){if(l.k=='hp')br.p.hp=cl(br.p.hp+30,0,100);if(l.k=='ammo')br.p.ammo+=20;if(l.k=='wood')br.p.wood+=40;score+=5;return false}return true});
 br.walls.forEach(w=>{ctx.fillStyle='#8b5e34';ctx.fillRect(w.x-24,w.y-8,48,16)});
 move(br.p,3.4);if((K.b||tap)&&br.p.wood>=10&&t%0.25<0.02){br.walls.push({x:br.p.x,y:br.p.y-26});br.p.wood-=10}
 if(K.space&&br.p.ammo>0&&t%0.22<0.02){br.p.ammo--;let n=br.bots.slice().sort((a,b)=>dist(a,br.p)-dist(b,br.p))[0];if(n&&dist(n,br.p)<320){n.hp-=34;br.shots.push({x1:br.p.x,y1:br.p.y,x2:n.x,y2:n.y})}}
 br.shots=br.shots.filter(s=>{ctx.strokeStyle='#fde68a';ctx.beginPath();ctx.moveTo(s.x1,s.y1);ctx.lineTo(s.x2,s.y2);ctx.stroke();return Math.random()<0.5});
 br.bots=br.bots.filter(b=>{if(b.hp<=0){score+=100;xp(10);return false}let d=dist(b,c)>br.zone?c:br.p;b.x+=(d.x-b.x)*0.008+rnd(-1,1);b.y+=(d.y-b.y)*0.008+rnd(-1,1);deer(b.x,b.y,0.8);b.cd-=1/60;if(dist(b,br.p)<180&&b.cd<=0){b.cd=1.2;if(!br.walls.some(w=>dist(w,br.p)<40))br.p.hp-=6}return true});
 if(dist(br.p,c)>br.zone)br.p.hp-=0.15;dog(br.p.x,br.p.y,1.1,'#f9a8d4');
 hud.textContent=`BR hp=${Math.ceil(br.p.hp)} ammo=${br.p.ammo} wood=${br.p.wood} alive=${br.bots.length+1} score=${score} | WASD move, SPACE shoot, B build`;
 if(br.p.hp<=0)over='ELIMINATED #'+(br.bots.length+1);if(!br.bots.length)over='VICTORY ROYALE PAW! xp='+xp(100);
}
// --- Rocket Paw: car soccer, boost, goals ---
let rp={car:{x:200,y:300,a:0,vx:0,vy:0,boost:50},ball:{x:500,y:300,vx:2,vy:1},me:0,foe:0,ai:{x:800,y:300}};
function stepRP(){bg('#1e3a5f','#0b1c30');t+=1/60;ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.strokeRect(40,40,W-80,H-80);ctx.beginPath();ctx.arc(W/2,H/2,70,0,7);ctx.stroke();
 ctx.fillStyle='#f472b6';ctx.fillRect(10,H/2-70,30,140);ctx.fillStyle='#38bdf8';ctx.fillRect(W-40,H/2-70,30,140);
 let c=rp.car;if(K.a||K.arrowleft)c.a-=0.07;if(K.d||K.arrowright)c.a+=0.07;let acc=(K.w||K.arrowup)?0.35:(K.s||K.arrowdown)?-0.2:0;if(K.space&&rp.car.boost>0){acc+=0.5;rp.car.boost-=0.7}rp.car.boost=cl(rp.car.boost+0.15,0,100);
 c.vx+=Math.cos(c.a)*acc;c.vy+=Math.sin(c.a)*acc;c.vx*=0.96;c.vy*=0.96;c.x=cl(c.x+c.vx,50,W-50);c.y=cl(c.y+c.vy,50,H-50);
 let b=rp.ball;b.x+=b.vx;b.y+=b.vy;b.vx*=0.99;b.vy*=0.99;if(b.y<55||b.y>H-55)b.vy*=-1;
 if(b.x<45&&Math.abs(b.y-H/2)<70){rp.foe++;resetRP()}else if(b.x>W-45&&Math.abs(b.y-H/2)<70){rp.me++;score+=100;xp(25);resetRP()}else if(b.x<55||b.x>W-55)b.vx*=-1;
 rp.ai.x+=(b.x+60-rp.ai.x)*0.02;rp.ai.y+=(b.y-rp.ai.y)*0.03;deer(rp.ai.x,rp.ai.y,1);
 [[c,1],[rp.ai,0.7]].forEach(([p,f])=>{if(dist(p,b)<42){b.vx=(b.x-p.x)*0.28*f;b.vy=(b.y-p.y)*0.28*f}});
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(b.x,b.y,20,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(b.x-6,b.y-4,5,0,7);ctx.arc(b.x+8,b.y+6,5,0,7);ctx.fill();
 ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.fillStyle='#ec4899';ctx.fillRect(-24,-13,48,26);ctx.fillStyle='#fbcfe8';ctx.fillRect(-6,-10,18,20);ctx.fillStyle='#111';[[-16,-16],[12,-16],[-16,10],[12,10]].forEach(w=>ctx.fillRect(w[0],w[1],12,7));ctx.restore();
 hud.textContent=`ROCKET PAW ${rp.me}:${rp.foe} boost=${Math.round(rp.car.boost)} score=${score} | WASD drive, SPACE boost`;
 if(rp.me>=5)over='CHAMPION PAW! xp='+xp(100);if(rp.foe>=5)over='DEER WIN '+rp.me+':'+rp.foe;
}
function resetRP(){rp.ball={x:W/2,y:H/2,vx:rnd(-2,2),vy:rnd(-2,2)};rp.car.x=200;rp.car.y=H/2;rp.car.a=0}
// --- Hybrid: puppygirl snake vs deer ---
// Spawn relative to the real canvas and wait for the first input: absolute
// desktop coordinates put the head next to the right wall on a phone, so the
// run ended in a fraction of a second before the player could move.
var hy=null;
function hySpawn(minD){let p;for(let i=0;i<40;i++){p={x:rnd(56,Math.max(57,W-56)),y:rnd(56,Math.max(57,H-56))};if(!hy||dist(p,hy.body[0])>=minD)break}return p}
function hyReset(){const cx=W/2,cy=H/2;hy={body:[],dir:{x:1,y:0},bone:null,deer:[],len:6,started:false,acc:0};
 for(let i=0;i<hy.len;i++)hy.body.push({x:cx-i*22,y:cy});
 hy.bone={x:cl(cx+120,56,W-56),y:cy};
 hy.deer=[{x:56,y:64},{x:W-56,y:H-64}].map(d=>dist(d,hy.body[0])<170?hySpawn(220):d);}
function hyClamp(){if(!hy)return;const m=p=>{p.x=cl(p.x,24,Math.max(24,W-24));p.y=cl(p.y,24,Math.max(24,H-24))};hy.body.forEach(m);m(hy.bone);hy.deer.forEach(m)}
function hySetDir(x,y){if(!hy||over)return;if(hy.started&&x===-hy.dir.x&&y===-hy.dir.y)return;hy.dir={x,y};hy.started=true}
if(MODE==='hy'){hyReset();
 const pad=document.createElement('div');pad.id='dpad';pad.setAttribute('aria-label','Hybrid controls');
 pad.innerHTML='<span></span><button data-d="0,-1" aria-label="Up">▲</button><span></span><button data-d="-1,0" aria-label="Left">◀</button><button data-d="0,1" aria-label="Down">▼</button><button data-d="1,0" aria-label="Right">▶</button>';
 pad.style.cssText='position:fixed;right:14px;bottom:14px;display:grid;grid-template-columns:repeat(3,54px);gap:6px;z-index:5;touch-action:none';
 pad.querySelectorAll('button').forEach(b=>{b.style.cssText='height:54px;border:0;border-radius:16px;background:rgba(249,168,212,.88);color:#2b1030;font-size:22px;font-weight:900;touch-action:none';
  b.addEventListener('pointerdown',e=>{e.preventDefault();const[x,y]=b.dataset.d.split(',').map(Number);hySetDir(x,y)})});
 document.body.appendChild(pad);}
function stepHY(){bg('#3b2d5c','#17102b');t+=1/60;
 if(K.w||K.arrowup)hySetDir(0,-1);else if(K.s||K.arrowdown)hySetDir(0,1);else if(K.a||K.arrowleft)hySetDir(-1,0);else if(K.d||K.arrowright)hySetDir(1,0);
 if(hy.started){hy.acc+=1/60;
  while(hy.acc>=0.11&&!over){hy.acc-=0.11;let h={x:hy.body[0].x+hy.dir.x*22,y:hy.body[0].y+hy.dir.y*22};hy.body.unshift(h);while(hy.body.length>hy.len)hy.body.pop();
   if(h.x<10||h.y<10||h.x>W-10||h.y>H-10)over='WALL! score='+score;
   else if(dist(h,hy.bone)<30){hy.len+=3;score+=50;xp(5);hy.bone=hySpawn(120);if(score%200==0)hy.deer.push(hySpawn(240))}
   else if(hy.body.slice(4).some(s=>dist(s,h)<14))over='TAIL! score='+score;}}
 ctx.fillStyle='#fff';ctx.save();ctx.translate(hy.bone.x,hy.bone.y);ctx.rotate(0.7);ctx.fillRect(-16,-5,32,10);[[-16,-8],[-16,8],[16,-8],[16,8]].forEach(p=>{ctx.beginPath();ctx.arc(p[0],p[1],7,0,7);ctx.fill()});ctx.restore();
 hy.deer.forEach(d=>{if(hy.started&&!over){d.x+=(hy.body[0].x-d.x)*0.006;d.y+=(hy.body[0].y-d.y)*0.006}deer(d.x,d.y,1);if(hy.started&&dist(d,hy.body[0])<34)over='DEER GOT YOU! score='+score});
 hy.body.slice().reverse().forEach((s,i)=>dog(s.x,s.y,0.75,i==hy.body.length-1?'#f9a8d4':'#a78bfa'));
 if(!hy.started){ctx.fillStyle='rgba(10,6,24,.72)';ctx.fillRect(0,H/2-92,W,118);ctx.fillStyle='#fff';ctx.textAlign='center';
  ctx.font='900 30px system-ui';ctx.fillText('HYBRID',W/2,H/2-48);ctx.font='700 19px system-ui';
  ctx.fillText('Swipe, D-pad or WASD to start',W/2,H/2-14);ctx.font='16px system-ui';ctx.fillText('Eat bones, dodge deer',W/2,H/2+14)}
 hud.textContent=`HYBRID len=${hy.len} bones=${score/50} deer=${hy.deer.length} score=${score} | ${hy.started?'swipe/D-pad/WASD':'swipe, D-pad or WASD to start'}, eat bones, dodge deer`;
}
function loop(){if(over){bg('#111','#000');ctx.fillStyle='#fff';ctx.font='bold 42px system-ui';ctx.textAlign='center';ctx.fillText(over,W/2,H/2);ctx.font='20px system-ui';ctx.fillText('Tap / R = restart, lobby link above',W/2,H/2+44);if(K.r)location.reload();requestAnimationFrame(loop);return}
 ({br:stepBR,rp:stepRP,hy:stepHY}[MODE])();requestAnimationFrame(loop)}loop();
