// Battle Royale Paw 3D: original island, characters and assets.
// Third-person shooter loop: land, loot, harvest/build, storm, eliminations.
import * as THREE from '../snake/vendor/three.module.js';

const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=(a,b)=>a+Math.random()*(b-a);
const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);

const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
$('game').append(renderer.domElement);

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x79c7e3);scene.fog=new THREE.Fog(0x9fd8ef,70,190);
const camera=new THREE.PerspectiveCamera(innerWidth<innerHeight?70:58,innerWidth/innerHeight,.1,400);camera.position.set(0,8,31);
scene.add(new THREE.HemisphereLight(0xd8f4ff,0x3f7a3a,2.2));
const sun=new THREE.DirectionalLight(0xfff2cc,3);sun.position.set(45,70,25);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-90;sun.shadow.camera.right=90;sun.shadow.camera.top=90;sun.shadow.camera.bottom=-90;
scene.add(sun);

const mat=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function box(parent,x,y,z,sx,sy,sz,c,ry=0){
  const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(c));
  m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;parent.add(m);return m;
}
function ball(parent,x,y,z,r,c,sx=1,sy=1,sz=1){
  const m=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),mat(c));
  m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m;
}
function cyl(parent,x,y,z,r1,r2,h,c,seg=14){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg),mat(c));
  m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;
}

// Island with readable hills, paths, houses, trees, rocks and loot spots.
const island=new THREE.Group();scene.add(island);
const ground=new THREE.Mesh(new THREE.CircleGeometry(92,72),mat(0x58a94c,1));
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;island.add(ground);
const beach=new THREE.Mesh(new THREE.RingGeometry(88,104,72),mat(0xe8d49a,1));
beach.rotation.x=-Math.PI/2;beach.position.y=-.04;beach.receiveShadow=true;island.add(beach);
const water=new THREE.Mesh(new THREE.CircleGeometry(220,48),new THREE.MeshStandardMaterial({color:0x1597c9,roughness:.25,metalness:.05}));
water.rotation.x=-Math.PI/2;water.position.y=-.45;scene.add(water);
for(let i=0;i<26;i++){
  const a=i/26*Math.PI*2,r=rand(25,78),h=ball(island,Math.cos(a)*r,-rand(2,4),Math.sin(a)*r,rand(7,15),i%2?0x65b957:0x4d9c48,1,.28,1);
  h.receiveShadow=true;
}
for(let i=0;i<9;i++)box(island,0,.025,-72+i*18,5,.05,15,0xcbb27a);
for(let i=0;i<9;i++)box(island,-72+i*18,.03,0,15,.05,5,0xd8bf83);

const colliders=[]; // {x,z,r}
function house(x,z,ry,wall,roof){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
  box(g,0,2.2,0,9,4.4,7,wall);
  const r=box(g,0,5.25,0,10.2,.55,8.2,roof);r.rotation.z=.0;
  box(g,-2.4,4.95,0,5.6,.35,8.4,roof).rotation.z=.42;
  box(g,2.4,4.95,0,5.6,.35,8.4,roof).rotation.z=-.42;
  box(g,0,1.55,3.56,1.7,3.1,.18,0x5b341d);
  box(g,-2.8,2.7,3.57,1.6,1.5,.16,0xbfefff);box(g,2.8,2.7,3.57,1.6,1.5,.16,0xbfefff);
  box(g,3.2,6,0,.8,2,.8,0x9a6a55);
  colliders.push({x,z,r:5.4});return g;
}
house(-28,-24,.3,0xf6d7a8,0xb84a62);house(27,-30,-.25,0xbfe3ff,0x6d4ac8);
house(-34,25,-.4,0xffc7d6,0x8b3d5c);house(34,26,.35,0xd9f2c2,0x2f7d5b);
house(0,-52,0,0xfff0b8,0xd97706);house(-54,-2,1.2,0xe7d4ff,0x7c3aed);house(55,2,-1.1,0xcffafe,0x0e7490);

function tree(x,z,s=1){
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);island.add(g);
  cyl(g,0,1.8,0,.32,.48,3.6,0x7a4a2b);
  ball(g,0,4.7,0,2.2,0x2f8f46);ball(g,-1.3,3.9,.3,1.5,0x3da653);ball(g,1.25,4,-.25,1.55,0x27803f);
  colliders.push({x,z,r:.75*s});return g;
}
for(let i=0;i<85;i++){
  const a=rand(0,Math.PI*2),r=rand(13,84),x=Math.cos(a)*r,z=Math.sin(a)*r;
  if(Math.abs(x)<6||Math.abs(z)<6)continue;tree(x,z,rand(.75,1.45));
}
for(let i=0;i<34;i++){
  const a=rand(0,Math.PI*2),r=rand(15,84),x=Math.cos(a)*r,z=Math.sin(a)*r;
  const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(rand(.7,1.8),0),mat(0x8b939e,1));
  rock.position.set(x,.55,z);rock.rotation.set(rand(0,3),rand(0,3),rand(0,3));rock.castShadow=rock.receiveShadow=true;island.add(rock);
  colliders.push({x,z,r:1.15});
}
// Paw tower landmark.
const tower=new THREE.Group();tower.position.set(0,0,48);island.add(tower);
cyl(tower,0,7,0,3.2,4.2,14,0x8b5cf6,8);cyl(tower,0,15,0,4.8,3.4,2.4,0xec4899,8);
ball(tower,0,18,0,2.2,0xffd166);colliders.push({x:0,z:48,r:4.5});

// Original procedural character: puppygirl for player, deer rivals for bots.
function character(kind,dress,hair){
  const g=new THREE.Group(),parts={};
  parts.legL=box(g,-.28,.72,0,.38,1.45,.42,0x26324a);parts.legR=box(g,.28,.72,0,.38,1.45,.42,0x26324a);
  parts.legL.geometry.translate(0,-.55,0);parts.legR.geometry.translate(0,-.55,0);
  parts.legL.position.y=1.28;parts.legR.position.y=1.28;
  box(g,0,1.82,0,1.05,1.15,.62,dress); // torso / dress
  const skirt=cyl(g,0,1.28,0,.72,.48,.55,dress,12);
  parts.armL=box(g,-.72,2.05,0,.32,1.25,.36,0xffd9b3);parts.armR=box(g,.72,2.05,0,.32,1.25,.36,0xffd9b3);
  parts.armL.geometry.translate(0,-.48,0);parts.armR.geometry.translate(0,-.48,0);
  parts.armL.position.y=2.35;parts.armR.position.y=2.35;
  ball(g,0,2.92,0,.55,0xffd9b3);
  ball(g,0,3.22,-.08,.58,hair,1,.72,1); // hair cap
  if(kind==='puppy'){
    const e1=box(g,-.38,3.62,0,.28,.72,.16,hair);e1.rotation.z=.25;
    const e2=box(g,.38,3.62,0,.28,.72,.16,hair);e2.rotation.z=-.25;
    ball(g,-.48,3.45,.18,.2,0xec4899);ball(g,.48,3.45,.18,.2,0xec4899);
    const tail=cyl(g,0,1.45,-.62,.09,.16,1.15,hair,8);tail.rotation.x=1.05;parts.tail=tail;
    cyl(g,0,2.48,.05,.38,.38,.16,0xec4899,16).rotation.x=Math.PI/2;
  }else{
    for(const s of[-1,1]){
      const a=cyl(g,s*.35,3.85,0,.05,.08,1.15,0xe8d8b0,6);a.rotation.z=s*-.42;
      const b=cyl(g,s*.62,4.15,0,.04,.06,.75,0xe8d8b0,6);b.rotation.z=s*.55;
      const ear=box(g,s*.58,3.32,0,.42,.18,.14,0xa9744f);ear.rotation.z=s*.35;
    }
    ball(g,0,2.78,.52,.18,0x8a5638,1,.75,.7);
  }
  // Paw blaster in right hand.
  const gun=new THREE.Group();gun.position.set(.72,1.72,.42);g.add(gun);
  box(gun,0,0,.25,.22,.28,1.05,0x273449);box(gun,0,.2,.55,.16,.16,.55,0xec4899);
  cyl(gun,0,0,.88,.09,.09,.32,0xffd166,10).rotation.x=Math.PI/2;
  parts.gun=gun;g.userData.parts=parts;scene.add(g);return g;
}
function animateChar(g,t,speed,aiming=false){
  const p=g.userData.parts,s=Math.sin(t*10)*clamp(speed/7,0,1)*.75;
  p.legL.rotation.x=s;p.legR.rotation.x=-s;p.armL.rotation.x=-s*.8;
  p.armR.rotation.x=aiming?-1.35:s*.8;
  if(p.tail)p.tail.rotation.z=Math.sin(t*7)*.35;
  g.position.y+=Math.abs(Math.sin(t*10))*.035*clamp(speed/7,0,1);
}

const player={mesh:character('puppy',0xec4899,0x7c2d12),pos:V3(0,0,18),velY:0,hp:100,shield:50,ammo:90,wood:80,alive:true};
player.mesh.position.copy(player.pos);
const botNames=['debil','pedał','osaka','jelen','łapa','chmura','kintsugi','aura','paw','szyszka','mgła','błysk','sarna','rogacz','śnieżka','piorun','kotka','lisica','wydra'];
const bots=[];
for(let i=0;i<19;i++){
  const a=i/19*Math.PI*2+rand(-.15,.15),r=rand(38,76);
  const pos=V3(Math.cos(a)*r,0,Math.sin(a)*r);
  const mesh=character('deer',[0x2563eb,0x16a34a,0x9333ea,0xea580c,0x0891b2][i%5],0x451a03);
  mesh.position.copy(pos);
  bots.push({name:botNames[i],mesh,pos,hp:100,alive:true,cd:rand(4,7),phase:rand(0,9),target:V3(rand(-35,35),0,rand(-35,35)),speed:rand(3.4,5.2)});
}

// Loot: chests and floor items.
const loot=[];
function chest(x,z){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rand(0,3);scene.add(g);
  box(g,0,.55,0,1.7,1.1,1.15,0x8a5a2b);box(g,0,1.18,0,1.85,.32,1.3,0xb45309);
  box(g,0,.78,.61,.38,.48,.12,0xffd166);ball(g,0,1.65,0,.22,0xffe66d);
  loot.push({mesh:g,pos:V3(x,0,z),kind:'chest',taken:false});
}
[[-24,-18],[23,-24],[-29,20],[29,21],[4,-46],[-48,4],[49,-4],[0,42],[-12,58],[14,58]].forEach(p=>chest(p[0],p[1]));
for(let i=0;i<46;i++){
  const a=rand(0,Math.PI*2),r=rand(8,80),x=Math.cos(a)*r,z=Math.sin(a)*r;
  const kind=['ammo','shield','med','wood'][i%4];
  const c={ammo:0xfacc15,shield:0x38bdf8,med:0xf87171,wood:0xb07a45}[kind];
  const m=box(scene,x,.45,z,.75,.75,.75,c,rand(0,3));
  loot.push({mesh:m,pos:V3(x,0,z),kind,taken:false});
}

// Storm wall.
let stormR=92,stormTarget=92,stormTimer=18;
const storm=new THREE.Mesh(new THREE.CylinderGeometry(1,1,55,72,1,true),
  new THREE.MeshBasicMaterial({color:0xa855f7,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));
storm.position.y=27;scene.add(storm);

// Built cover.
const builds=[];
function buildWall(){
  if(!player.alive||player.wood<10)return banner('need wood',900);
  player.wood-=10;
  const f=V3(Math.sin(yaw),0,Math.cos(yaw));
  const p=player.pos.clone().addScaledVector(f,3.2);
  const wall=box(scene,p.x,1.7,p.z,5.2,3.4,.45,0xa9744f,-yaw);
  for(let i=-2;i<=2;i++)box(wall,i*.95,0,.28,.16,3.15,.12,0x7a4a2b);
  builds.push({mesh:wall,x:p.x,z:p.z,r:2.2,hp:120});banner('built cover',650);updateHUD();
}

// Input: WASD + drag camera; phone joystick up = forward, buttons fire/build/jump/aim.
const keys={};let yaw=Math.PI,pitch=.32,aiming=false,firing=false;
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.code==='Space'){firing=true;e.preventDefault()}if(e.key.toLowerCase()==='b')buildWall();if(e.key.toLowerCase()==='r'&&!player.alive)location.reload()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.code==='Space')firing=false});
let drag=null;
renderer.domElement.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,id:e.pointerId};if(e.pointerType==='mouse'&&e.button===0)firing=true});
addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  yaw-=(e.clientX-drag.x)*.006;pitch=clamp(pitch+(e.clientY-drag.y)*.004,.08,.95);
  drag.x=e.clientX;drag.y=e.clientY;
});
addEventListener('pointerup',e=>{if(drag&&e.pointerId===drag.id)drag=null;if(e.pointerType==='mouse')firing=false});
const joy={x:0,y:0,id:null};
const joyEl=$('joy'),knob=$('knob');
function setJoy(e){
  const r=joyEl.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);
  const len=Math.hypot(dx,dy);if(len>1){dx/=len;dy/=len}
  joy.x=dx;joy.y=dy; // screen up is dy<0; movement uses forward=-joy.y
  knob.style.transform=`translate(${dx*34}px,${dy*34}px)`;
}
joyEl.addEventListener('pointerdown',e=>{joy.id=e.pointerId;joyEl.setPointerCapture(e.pointerId);setJoy(e);e.preventDefault()});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===joy.id)setJoy(e)});
const endJoy=e=>{if(e.pointerId===joy.id){joy.id=null;joy.x=joy.y=0;knob.style.transform=''}};
joyEl.addEventListener('pointerup',endJoy);joyEl.addEventListener('pointercancel',endJoy);
function hold(id,on,off){const el=$(id);el.addEventListener('pointerdown',e=>{e.preventDefault();on()});el.addEventListener('pointerup',()=>off&&off());el.addEventListener('pointerleave',()=>off&&off())}
hold('shoot',()=>firing=true,()=>firing=false);
hold('aim',()=>aiming=true,()=>aiming=false);
hold('build',()=>buildWall());
hold('jump',()=>jump());

let vy=0,grounded=true;
function jump(){if(player.alive&&grounded){vy=8.5;grounded=false}}
addEventListener('keydown',e=>{if(e.key==='Shift')keys.shift=true});addEventListener('keyup',e=>{if(e.key==='Shift')keys.shift=false});

function banner(text,ms=1600){$('banner').textContent=text;clearTimeout(banner.t);banner.t=setTimeout(()=>$('banner').textContent='',ms)}
function feed(text){
  const d=document.createElement('div');d.textContent=text;$('feed').prepend(d);
  while($('feed').children.length>4)$('feed').lastChild.remove();
  setTimeout(()=>d.remove(),5200);
}
function aliveCount(){return bots.filter(b=>b.alive).length+(player.alive?1:0)}
function updateHUD(){
  $('alive').textContent=`${aliveCount()} alive · ${eliminations} elim`;
  $('storm').textContent=`storm ${Math.round(stormR)}m`;
  document.querySelector('#hp i').style.width=clamp(player.hp,0,100)+'%';
  document.querySelector('#shield i').style.width=clamp(player.shield,0,100)+'%';
  $('stats').textContent=`HP ${Math.ceil(player.hp)} · shield ${Math.ceil(player.shield)} · ammo ${player.ammo} · wood ${player.wood}`;
}
let eliminations=0,over=false;
function xp(n){try{const s=JSON.parse(localStorage.getItem('pawverse')||'{"xp":0}');s.xp=(s.xp||0)+n;localStorage.setItem('pawverse',JSON.stringify(s))}catch(e){}}
function damagePlayer(n,from){
  if(!player.alive||over)return;
  const absorbed=Math.min(player.shield,n);player.shield-=absorbed;player.hp-=n-absorbed;
  banner(player.shield>0?'shield hit':'hit!',450);
  if(player.hp<=0){player.hp=0;player.alive=false;over=true;banner(`ELIMINATED #${aliveCount()+1} · tap R`,999999);feed(`${from} eliminated cwel`)}
  updateHUD();
}
function eliminate(bot,by='cwel'){
  if(!bot.alive)return;bot.alive=false;bot.mesh.rotation.z=Math.PI/2;bot.mesh.position.y=.45;
  feed(`${by} eliminated ${bot.name}`);
  if(by==='cwel'){eliminations++;xp(15);banner(`eliminated ${bot.name}!`,1100)}
  if(!bots.some(b=>b.alive)&&player.alive){over=true;xp(100);banner('VICTORY ROYALE PAW!',999999)}
  updateHUD();
}

// Tracers and hit sparks.
const fx=[];
function tracer(a,b,color=0xffe66d){
  const geo=new THREE.BufferGeometry().setFromPoints([a,b]);
  const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color,transparent:true,opacity:1}));
  scene.add(line);fx.push({mesh:line,life:.09});
  const s=ball(scene,b.x,b.y,b.z,.16,color);fx.push({mesh:s,life:.16});
}
let shotCd=0;
function shoot(){
  if(shotCd>0||!player.alive||over)return;
  if(player.ammo<=0)return banner('no ammo - loot!',800);
  shotCd=aiming?.34:.22;player.ammo--;
  const origin=player.pos.clone().add(V3(0,2.15,0));
  const dir=V3(Math.sin(yaw)*Math.cos(pitch-.18),Math.sin(.18-pitch),Math.cos(yaw)*Math.cos(pitch-.18)).normalize();
  // Aim assist: nearest living bot inside a generous cone, still blocked by built cover.
  let best=null,bestScore=1e9;
  for(const b of bots){if(!b.alive)continue;
    const to=b.pos.clone().add(V3(0,1.9,0)).sub(origin),d=to.length();if(d>85)continue;
    const angle=dir.angleTo(to.normalize()),score=angle*100+d*.012;
    if(angle<(aiming?.24:.34)&&score<bestScore){best=b;bestScore=score}
  }
  let end=origin.clone().addScaledVector(dir,80);
  if(best){
    end=best.pos.clone().add(V3(rand(-.25,.25),rand(1.5,2.35),rand(-.25,.25)));
    const blocked=builds.some(w=>Math.hypot(w.x-best.pos.x,w.z-best.pos.z)<2.4);
    if(!blocked){best.hp-=aiming?46:34;banner(best.hp<=0?'elimination!':'hit 34',500);if(best.hp<=0)eliminate(best)}
  }
  tracer(origin.clone().add(V3(Math.cos(yaw)*.55,.05,-Math.sin(yaw)*.55)),end);
  updateHUD();
}

function collide(pos,r=.75){
  const d=Math.hypot(pos.x,pos.z);if(d>88){pos.x*=88/d;pos.z*=88/d}
  for(const c of[...colliders,...builds]){
    const dx=pos.x-c.x,dz=pos.z-c.z,dist=Math.hypot(dx,dz),min=c.r+r;
    if(dist>0&&dist<min){pos.x=c.x+dx/dist*min;pos.z=c.z+dz/dist*min}
  }
}

let last=performance.now(),elapsed=0;
banner('DROP! loot · build · last paw standing',2400);feed('20 fighters landed on Paw Island');updateHUD();
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-last)/1000);last=now;elapsed+=dt;shotCd-=dt;
  // Storm phases.
  stormTimer-=dt;
  if(stormTimer<=0&&stormTarget>18){stormTarget=Math.max(18,stormTarget*.62);stormTimer=24;banner('STORM SHRINKING',1700);feed('storm is shrinking')}
  stormR+=(stormTarget-stormR)*Math.min(1,dt*.12);
  storm.scale.set(stormR,1,stormR);
  if(player.alive&&Math.hypot(player.pos.x,player.pos.z)>stormR)damagePlayer(dt*7,'storm');

  // Player movement relative to camera. Joystick up (joy.y<0) moves forward.
  let mx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;
  let mz=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y;
  const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const sprint=keys.shift||ml>.92;
  const speed=player.alive?(aiming?4.2:sprint?9:6.4):0;
  const forward=V3(Math.sin(yaw),0,Math.cos(yaw)),right=V3(forward.z,0,-forward.x);
  const move=forward.multiplyScalar(mz).add(right.multiplyScalar(mx));
  if(player.alive&&ml>.05){
    player.pos.addScaledVector(move,speed*dt);collide(player.pos);
    player.mesh.rotation.y=Math.atan2(move.x,move.z);
  }else if(aiming||firing)player.mesh.rotation.y=yaw;
  if(keys[' '])jump();
  if(!grounded){player.pos.y+=vy*dt;vy-=24*dt;if(player.pos.y<=0){player.pos.y=0;vy=0;grounded=true}}
  player.mesh.position.copy(player.pos);
  animateChar(player.mesh,elapsed,ml*speed,aiming||firing);
  if(firing)shoot();

  // Bots seek zone/loot, strafe in fights, shoot with readable tracers.
  for(const b of bots){
    if(!b.alive)continue;
    const toPlayer=player.pos.clone().sub(b.pos);toPlayer.y=0;const dp=toPlayer.length();
    const outside=Math.hypot(b.pos.x,b.pos.z)>stormR*.92;
    let dest=outside?V3(rand(-8,8),0,rand(-8,8)):(dp<34?player.pos:b.target);
    if(!outside&&dp>=34&&b.pos.distanceTo(b.target)<3)b.target.set(rand(-stormR*.7,stormR*.7),0,rand(-stormR*.7,stormR*.7));
    const dir=dest.clone().sub(b.pos);dir.y=0;
    if(dir.length()>1){
      dir.normalize();
      if(dp<22&&!outside){ // combat strafe instead of running into player
        const side=V3(dir.z,0,-dir.x).multiplyScalar(Math.sin(elapsed*1.7+b.phase)*.75);
        dir.multiplyScalar(dp<11?-.45:.25).add(side).normalize();
      }
      b.pos.addScaledVector(dir,b.speed*dt);collide(b.pos,.7);
      b.mesh.rotation.y=Math.atan2(dir.x,dir.z);
    }
    b.mesh.position.copy(b.pos);animateChar(b.mesh,elapsed+b.phase,b.speed,dp<38);
    if(Math.hypot(b.pos.x,b.pos.z)>stormR){b.hp-=dt*7;if(b.hp<=0)eliminate(b,'storm')}
    b.cd-=dt;
    if(player.alive&&dp<38&&b.cd<=0){
      b.cd=rand(1.15,2.1);
      const blocked=builds.some(w=>Math.hypot(w.x-player.pos.x,w.z-player.pos.z)<3);
      const hit=!blocked&&Math.random()<(dp<16?.52:.34);
      tracer(b.pos.clone().add(V3(0,2,0)),player.pos.clone().add(V3(hit?0:rand(-2,2),rand(1.2,2.4),hit?0:rand(-2,2))),0xff8fa3);
      if(hit)damagePlayer(rand(5,10),b.name);
    }
    // Bots occasionally eliminate each other far away so match progresses.
    if(Math.random()<dt*.004&&bots.filter(x=>x.alive).length>4){
      const others=bots.filter(x=>x.alive&&x!==b);if(others.length)eliminate(others[Math.floor(Math.random()*others.length)],b.name);
    }
  }

  // Loot pickup + spin.
  for(const l of loot){
    if(l.taken)continue;l.mesh.rotation.y+=dt*1.4;
    if(player.alive&&Math.hypot(l.pos.x-player.pos.x,l.pos.z-player.pos.z)<2.1){
      l.taken=true;l.mesh.visible=false;
      if(l.kind==='chest'){player.ammo+=45;player.wood+=45;player.shield=clamp(player.shield+35,0,100);banner('chest: ammo + wood + shield',1300)}
      if(l.kind==='ammo'){player.ammo+=30;banner('+30 ammo',700)}
      if(l.kind==='shield'){player.shield=clamp(player.shield+40,0,100);banner('+40 shield',700)}
      if(l.kind==='med'){player.hp=clamp(player.hp+40,0,100);banner('+40 HP',700)}
      if(l.kind==='wood'){player.wood+=50;banner('+50 wood',700)}
      xp(2);updateHUD();
    }
  }
  for(let i=fx.length-1;i>=0;i--){fx[i].life-=dt;if(fx[i].life<=0){scene.remove(fx[i].mesh);fx.splice(i,1)}}

  // Third-person camera, closer while aiming.
  const dist=aiming?6.5:10.5,height=aiming?3.4:5.2;
  const camTarget=player.pos.clone().add(V3(0,2.2,0));
  const camPos=camTarget.clone().add(V3(-Math.sin(yaw)*Math.cos(pitch)*dist,height+Math.sin(pitch)*dist,-Math.cos(yaw)*Math.cos(pitch)*dist));
  camera.position.lerp(camPos,.18);camera.lookAt(camTarget.clone().add(V3(Math.sin(yaw)*8,0,Math.cos(yaw)*8)));
  sun.position.set(player.pos.x+45,70,player.pos.z+25);sun.target.position.copy(player.pos);sun.target.updateMatrixWorld();
  if(Math.floor(elapsed*4)!==Math.floor((elapsed-dt)*4))updateHUD();
  renderer.render(scene,camera);
}
requestAnimationFrame(frame);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<innerHeight?70:58;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
// Test hooks (also useful for DAO playtests).
window.__br3d={player,bots,loot,builds,shoot,buildWall,get stormR(){return stormR},get yaw(){return yaw},set yaw(v){yaw=v},joy};
