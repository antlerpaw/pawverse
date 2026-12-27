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
const harvestables=[];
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
  colliders.push({x,z,r:.75*s});harvestables.push({x,z,hp:450,maxHp:450,mesh:g,kind:'tree',mat:'wood',yield:7});return g;
}
for(let i=0;i<85;i++){
  const a=rand(0,Math.PI*2),r=rand(13,84),x=Math.cos(a)*r,z=Math.sin(a)*r;
  if(Math.abs(x)<6||Math.abs(z)<6)continue;tree(x,z,rand(.75,1.45));
}
for(let i=0;i<34;i++){
  const a=rand(0,Math.PI*2),r=rand(15,84),x=Math.cos(a)*r,z=Math.sin(a)*r;
  const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(rand(.7,1.8),0),mat(0x8b939e,1));
  rock.position.set(x,.55,z);rock.rotation.set(rand(0,3),rand(0,3),rand(0,3));rock.castShadow=rock.receiveShadow=true;island.add(rock);
  colliders.push({x,z,r:1.15});harvestables.push({x,z,hp:400,maxHp:400,mesh:rock,kind:'rock',mat:'brick',yield:6});
}
// Metal: original paw-cars + containers (harvest metal).
function metalProp(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
 box(g,0,.75,0,4.4,1.1,2,0x38bdf8);box(g,-.3,1.55,0,2.2,.8,1.8,0x1e3a5f);
 for(const sx of[-1.5,1.5])for(const sz of[-1,1]){const w=cyl(g,sx,.42,sz,.42,.42,.25,0x111827,12);w.rotation.x=Math.PI/2}
 colliders.push({x,z,r:2.2});harvestables.push({x,z,hp:500,maxHp:500,mesh:g,kind:'car',mat:'metal',yield:5});}
[[-18,38,.4],[20,40,-.3],[-42,-38,1],[44,-42,.2],[8,-34,.9],[-8,64,-.6]].forEach(a=>metalProp(...a));
function container(x,z,ry,c){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
 box(g,0,1.5,0,7,3,2.6,c);for(let i=-3;i<=3;i++)box(g,i,1.5,1.34,.18,2.8,.08,0x334155);
 colliders.push({x,z,r:3});harvestables.push({x,z,hp:600,maxHp:600,mesh:g,kind:'container',mat:'metal',yield:5});}
container(-58,34,.5,0x0ea5e9);container(58,38,-.4,0xf97316);container(38,-58,.1,0x22c55e);
// Paw tower landmark.
const tower=new THREE.Group();tower.position.set(0,0,48);island.add(tower);
cyl(tower,0,7,0,3.2,4.2,14,0x8b5cf6,8);cyl(tower,0,15,0,4.8,3.4,2.4,0xec4899,8);
ball(tower,0,18,0,2.2,0xffd166);colliders.push({x:0,z:48,r:4.5});

// Handmade POI: 18 named places, salt mine with white crystal walls + mine carts.
const POI=[['Kopalnia Soli',-62,-52],['Paw Plaza',0,0],['Jeleni Las',-45,18],['Kosciany Port',62,34],['Rozowa Latarnia',68,-18],['Zamek Cwela',-20,-64],['Farma Marchewek',34,58],['Stacja Paw',18,-38],['Wulkan Puppy',-66,52],['Lodowa Zatoka',58,64],['Pustynia Kota',44,-64],['Bagna Debila',-58,66],['Wieza Osaki',0,48],['Biblioteka Pedala',-34,-28],['Tory Rocket',52,8],['Stadion Tanks',-52,-8],['Jaskinia Krysztalow',24,34],['Wyspa Emotek',-14,62]];
window.__pawPoi=POI;
POI.forEach(([name,x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z);island.add(g);
 box(g,0,2.2,0,.35,4.4,.35,0x7c4a21);box(g,0,4.6,0,5.2,1.1,.25,i%2?0xec4899:0x38bdf8);
 if(i===0){for(let k=0;k<8;k++)box(g,-4+k*1.1,1+k%3,-3,1,2+k%3,1,0xffffff);box(g,3,.6,2,2.4,1,1.4,0x475569);box(g,-3,.6,2,2.4,1,1.4,0x64748b)}
 else if(i%3===0)house(x+6,z+5,i,0xfff7ed,0xec4899);else if(i%3===1)tree(x+5,z-4,1.4);else container(x+6,z+4,i,0xf59e0b);
});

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

// Fortnite emotes: V / 💃 = wheel, model dances + music, move/fire/jump cancels.
let emoteId=null,emoteStart=0,emoteYaw=0;
function startEmote(id){emoteId=id;emoteStart=elapsed;emoteYaw=player.mesh.rotation.y;banner('💃 '+id,1400);}
function stopEmote(){if(!emoteId)return;emoteId=null;if(window.PawEmotes)PawEmotes.stop();
 player.mesh.scale.set(1,1,1);player.mesh.rotation.z=0;}
function toggleEmoteWheel(){if(!window.PawEmotes||player.phase!=='ground')return;
 if(PawEmotes.wheelOpen()){PawEmotes.closeWheel();return;}
 PawEmotes.wheel(id=>startEmote(id));}
window.pawverseDance=id=>{if(window.PawEmotes&&PawEmotes.play(id).ok)startEmote(id)};
const WEAPONS={
 rifle:{name:'Paw Rifle',dmg:22,rate:.16,mag:30,reload:1.4,spread:.05,pellets:1,range:90,color:0xec4899},
 smg:{name:'Purr SMG',dmg:11,rate:.07,mag:36,reload:1.1,spread:.11,pellets:1,range:55,color:0x38bdf8},
 scatter:{name:'Scatter Paw',dmg:9,rate:.85,mag:6,reload:2,spread:.16,pellets:7,range:34,color:0xf97316},
 sniper:{name:'Long Paw',dmg:78,rate:1.5,mag:5,reload:2.2,spread:.004,pellets:1,range:150,color:0xa855f7}};
const RARITY=[['Common',0x9ca3af,1],['Rare',0x38bdf8,1.15],['Epic',0xa855f7,1.3],['Legendary',0xf59e0b,1.5]];
function makeWeapon(type,rarity=0){const w=WEAPONS[type];return{type,...w,rarity,rarityName:RARITY[rarity][0],color:RARITY[rarity][1],dmg:Math.round(w.dmg*RARITY[rarity][2]),ammo:w.mag,reserve:type==='sniper'?15:120}}
const _save=JSON.parse(localStorage.getItem('pawverse')||'{}');
const _hex=(c,d)=>{const n=parseInt(String(c||'').replace('#',''),16);return Number.isFinite(n)?n:d};
const player={mesh:character('puppy',_hex(_save.skin,0xec4899),_hex(_save.hair,0x7c2d12)),pos:V3(-52,44,-52),velY:0,hp:100,shield:0,mats:{wood:30,brick:0,metal:0},mat:'wood',alive:true,phase:'bus',weapons:[makeWeapon('rifle',0)],wi:0,reloading:0};
const weapon=()=>player.weapons[player.wi];
const _lo=window.PawLocker?PawLocker.colors():{};const _load=window.PawLocker?PawLocker.loadout():{};
const glider=new THREE.Group();ball(glider,0,4.6,0,2.4,_hex(_lo.trail,0xec4899),1,.35,1);cyl(glider,0,3.7,0,.06,.06,1.8,0x5b341d,6);glider.visible=false;player.mesh.add(glider);
player.mesh.position.copy(player.pos);
// Cosmetics in-scene: wrap recolors blaster, pickaxe on back, trail ribbon.
try{const _gun=player.mesh.userData.parts.gun;_gun.children.forEach(m=>{if(m.material)m.material=mat(_hex(_lo.wrap,0xec4899))});
const _pick=new THREE.Group();_pick.position.set(-.55,2.1,-.45);_pick.rotation.z=.7;player.mesh.add(_pick);
cyl(_pick,0,0,0,.05,.05,1.5,_hex(_lo.banner,0xf59e0b),8);box(_pick,0,.8,0,1.1,.16,.16,_hex(_lo.trail,0x38bdf8));
ball(_pick,0,.8,0,.22,_hex(_lo.accent,0xec4899));}catch(e){}
const trailPts=[];const trailLine=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:_hex(_lo.trail,0xec4899)}));scene.add(trailLine);
const botNames=['debil','pedał','osaka','jelen','łapa','chmura','kintsugi','aura','paw','szyszka','mgła','błysk','sarna','rogacz','śnieżka','piorun','kotka','lisica','wydra'];
const bots=[];
for(let i=0;i<19;i++){
  const a=i/19*Math.PI*2+rand(-.15,.15),r=rand(38,76);
  const pos=V3(Math.cos(a)*r,rand(28,44),Math.sin(a)*r);
  const mesh=character('deer',[0x2563eb,0x16a34a,0x9333ea,0xea580c,0x0891b2][i%5],0x451a03);
  mesh.position.copy(pos);
  bots.push({name:botNames[i],mesh,pos,hp:100,shield:rand(0,50),alive:true,cd:rand(4,7),phase:rand(0,9),target:V3(rand(-35,35),0,rand(-35,35)),speed:rand(3.6,5.4),landed:false,heal:0,buildCd:0});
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
for(let i=0;i<58;i++){
  const a=rand(0,Math.PI*2),r=rand(8,80),x=Math.cos(a)*r,z=Math.sin(a)*r;
  const kind=['ammo','shield','med','wood','weapon','weapon'][i%6];
  if(kind==='weapon'){
    const type=['smg','scatter','sniper','rifle'][i%4],rarity=Math.min(3,Math.floor(Math.random()*Math.random()*4));
    const g=new THREE.Group();g.position.set(x,.55,z);scene.add(g);
    box(g,0,0,0,.28,.34,1.5,RARITY[rarity][1]);box(g,0,.3,-.2,.2,.3,.7,0x273449);
    ball(g,0,.85,0,.2,RARITY[rarity][1]);
    loot.push({mesh:g,pos:V3(x,0,z),kind,taken:false,weapon:makeWeapon(type,rarity)});continue;
  }
  const c={ammo:0xfacc15,shield:0x38bdf8,med:0xf87171,wood:0xb07a45}[kind];
  const m=box(scene,x,.45,z,.75,.75,.75,c,rand(0,3));
  loot.push({mesh:m,pos:V3(x,0,z),kind,taken:false});
}

// Storm wall.
let stormR=92,stormTarget=92,stormTimer=45;
const storm=new THREE.Mesh(new THREE.CylinderGeometry(1,1,55,72,1,true),
  new THREE.MeshBasicMaterial({color:0xa855f7,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));
storm.position.y=27;scene.add(storm);

// Paw balloon bus: original drop ride across the island.
const bus=new THREE.Group();scene.add(bus);
ball(bus,0,4,0,5,0xec4899,1,1.15,1);ball(bus,-2.6,5.4,1.8,1.1,0xfbcfe8);ball(bus,2.6,5.4,1.8,1.1,0xfbcfe8);
box(bus,0,-1.4,0,4.6,2.2,6.5,0x8a5a2b);box(bus,0,-.2,3.4,3.4,1.2,.4,0xffd166);
for(const sx of[-1,1])for(const sz of[-1,1])cyl(bus,sx*2,1.2,sz*2.6,.06,.06,4.4,0x5b341d,6);
bus.position.copy(player.pos).add(V3(0,2,0));

// Built cover: wall / ramp / floor / roof-cone pieces with HP.
// Fortnite parity slice: 3x3 tile edit (free), repair by damage share.
const builds=[];let buildMode='wall';
const MATS={wood:{hp:150,color:0xa9744f,build:.9,label:'WOOD'},brick:{hp:400,color:0xb91c1c,build:2.2,label:'BRICK'},metal:{hp:600,color:0x64748b,build:4,label:'METAL'}};
const MAT_CAP=500,BUILD_COST=10;
function cycleMat(){const k=Object.keys(MATS);player.mat=k[(k.indexOf(player.mat)+1)%3];banner('material '+player.mat+' '+player.mats[player.mat],700);updateHUD()}
const BUILD_MODES=['wall','ramp','floor','roof'];
function cycleBuild(){buildMode=BUILD_MODES[(BUILD_MODES.indexOf(buildMode)+1)%BUILD_MODES.length];$('mode').textContent=buildMode.toUpperCase();banner('build: '+buildMode,600)}
const GRID=5.2,LEVEL=3.42;
const snapGrid=v=>Math.round(v/GRID)*GRID;
function buildKey(x,y,z,mode){return [Math.round(x/GRID),Math.round(y/LEVEL),Math.round(z/GRID),mode].join(':')}
function hasSupport(x,y,z){if(y<LEVEL*.5)return true; // ground support
 return builds.some(b=>Math.abs(b.y-(y-LEVEL))<1.2&&Math.hypot(b.x-x,b.z-z)<GRID*1.45)||builds.some(b=>Math.abs(b.y-y)<1.2&&Math.hypot(b.x-x,b.z-z)<GRID*1.05)}
function collapseUnsupported(){let fell=0,again=true;while(again){again=false;
 for(let i=builds.length-1;i>=0;i--){const b=builds[i];if(!hasSupport(b.x,b.y,b.z)){scene.remove(b.mesh);builds.splice(i,1);fell++;again=true}}}
 if(fell)banner('unsupported build collapsed x'+fell,900);return fell}
function placeBuild(owner,pos,yawv,mode,matName='wood'){const M=MATS[matName];
  const f=V3(Math.sin(yawv),0,Math.cos(yawv));
  const raw=pos.clone().addScaledVector(f,3.4);
  const p=V3(snapGrid(raw.x),Math.round(pos.y/LEVEL)*LEVEL,snapGrid(raw.z)); // grid-snap builds
  const key=buildKey(p.x,p.y,p.z,mode);
  if(builds.some(b=>b.key===key))return null; // dedupe same cell
  if(!hasSupport(p.x,p.y,p.z))return null; // support rule
  const mesh=new THREE.Group();mesh.position.set(p.x,p.y,p.z);mesh.rotation.y=-yawv;scene.add(mesh);
  const tiles=Array(9).fill(true),tileMeshes=[];
  if(mode==='wall'||mode==='floor'){
    // Real 3x3 tiles so edits open actual windows/doors/holes.
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){
      let t;
      if(mode==='wall')t=box(mesh,(c-1)*1.74,(r+.5)*1.14,0,1.68,1.08,.45,M.color);
      else t=box(mesh,(c-1)*1.74,.18,(r-1)*1.74,1.68,.36,1.68,M.color);
      tileMeshes.push(t);
    }
    if(mode==='wall')for(let i=-2;i<=2;i++)box(mesh,i*.95,1.7,.28,.16,3.15,.12,0x7a4a2b);
  }else if(mode==='roof'){
    // Roof/cone: 4-sided pyramid, Fortnite cone silhouette, original paw trim.
    const cone=new THREE.Mesh(new THREE.ConeGeometry(3.85,2.3,4),mat(M.color));
    cone.position.y=1.15;cone.rotation.y=Math.PI/4;cone.castShadow=cone.receiveShadow=true;mesh.add(cone);tileMeshes.push(cone);
    ball(mesh,0,2.45,0,.28,0xffd166);
    box(mesh,0,.12,0,5.35,.24,5.35,M.color);
  }else{const ramp=box(mesh,0,1.55,0,5.2,.35,6.4,M.color);ramp.rotation.x=.48;tileMeshes.push(ramp);
    for(let i=-2;i<=2;i++)box(mesh,i*.95,1.77,0,.16,.14,6.2,0x7a4a2b);}
  const b={mesh,key,x:p.x,z:p.z,y:p.y,r:mode==='wall'?2.2:.4,hp:M.hp*.25,maxHp:M.hp,buildT:0,buildDur:M.build,mat:matName,edited:false,tiles,tileMeshes,mode,yaw:yawv,owner};mesh.scale.y=.25;
  builds.push(b);return b;
}
function buildWall(){
  if(!player.alive||player.phase!=='ground')return;
  if(player.mats[player.mat]<BUILD_COST)return banner('need '+player.mat+' - harvest!',900);
  const placed=placeBuild('cwel',player.pos,yaw,buildMode,player.mat);
  if(!placed)return banner('blocked / unsupported / duplicate cell',700);
  player.mats[player.mat]-=BUILD_COST;beep(180,.07,'square');updateHUD();return placed;
}
function nearestOwnBuild(maxD=8,damagedOnly=false){
  let best=null,bd=maxD;
  for(const b of builds)if(b.owner==='cwel'&&(!damagedOnly||b.hp<b.maxHp-1)){const d=Math.hypot(b.x-player.pos.x,b.z-player.pos.z);if(d<bd){bd=d;best=b}}
  return best;
}
function applyEdit(b){
  b.edited=b.tiles.some(t=>!t);
  b.tileMeshes.forEach((m,i)=>{if(b.tiles.length===9&&b.tileMeshes.length===9)m.visible=b.tiles[i]});
  if(b.tileMeshes.length!==9)b.mesh.scale.x=b.edited?.55:1; // roof/ramp corner edit
}
let editing=null;
function editBuild(){ // free 3x3 edit/reset, own builds only
  const best=nearestOwnBuild(8);
  if(!best)return banner('near own build to edit',700);
  editing=best;const panel=$('edit3x3'),grid=$('editGrid');if(!panel||!grid)return;
  grid.innerHTML='';
  best.tiles.forEach((on,i)=>{
    const btn=document.createElement('button');btn.textContent=on?'▦':'□';btn.className=on?'':'off';btn.setAttribute('aria-label','tile '+(i+1));
    btn.onclick=()=>{best.tiles[i]=!best.tiles[i];btn.textContent=best.tiles[i]?'▦':'□';btn.className=best.tiles[i]?'':'off';applyEdit(best);beep(520,.05)};
    grid.append(btn);
  });
  panel.style.display='block';banner('edit 3x3: tap tiles',900);
}
function closeEdit(){const panel=$('edit3x3');if(panel)panel.style.display='none';if(editing)banner(editing.edited?'edit applied (free)':'edit reset (free)',700);editing=null;updateHUD()}
function resetEdit(){if(!editing)return;editing.tiles=Array(9).fill(true);applyEdit(editing);editBuild()}
function repairCost(b){return Math.max(1,Math.ceil((b.maxHp-b.hp)/b.maxHp*BUILD_COST))}
function repairBuild(){ // Fortnite: repair costs mats by damage share
  const b=nearestOwnBuild(8,true);
  if(!b)return banner('no damaged build near',700);
  const cost=repairCost(b),have=player.mats[b.mat];
  if(have<=0)return banner('need '+b.mat+' to repair',900);
  const spend=Math.min(cost,have),heal=b.maxHp*(spend/BUILD_COST);
  player.mats[b.mat]-=spend;b.hp=Math.min(b.maxHp,b.hp+heal);
  banner('repaired +'+Math.round(heal)+' HP (-'+spend+' '+b.mat+')',900);beep(440,.08);updateHUD();return b;
}
function groundHeight(pos){
  let h=0;
  for(const b of builds){
    const dx=pos.x-b.x,dz=pos.z-b.z;
    if(b.mode==='floor'&&Math.abs(dx)<2.8&&Math.abs(dz)<2.8)h=Math.max(h,b.y+.36);
    if(b.mode==='roof'&&Math.abs(dx)<2.8&&Math.abs(dz)<2.8)h=Math.max(h,b.y+2.3-Math.max(Math.abs(dx),Math.abs(dz))*.72);
    if(b.mode==='ramp'){
      const f=V3(Math.sin(b.yaw),0,Math.cos(b.yaw));
      const along=dx*f.x+dz*f.z,side=Math.abs(dx*f.z-dz*f.x);
      if(side<2.7&&along>-3.4&&along<3.4)h=Math.max(h,b.y+clamp((along+3.4)/6.8,0,1)*3.1);
    }
  }
  return h;
}
let weak={h:null,ang:0,y:2};
function nearestHarvest(){let best=null,bd=5;for(const h of harvestables)if(h.hp>0){const d=Math.hypot(h.x-player.pos.x,h.z-player.pos.z);if(d<bd){bd=d;best=h}}return best}
function rollWeak(h){weak={h,ang:Math.random()*Math.PI*2,y:1+Math.random()*2.2}}
function harvest(crit=false){
  if(player.phase!=='ground')return;
  const best=crit&&weak.h&&weak.h.hp>0?weak.h:nearestHarvest();
  if(!best)return banner('near tree/rock/car',650);
  const dmg=crit?100:50; // pickaxe 50 world, weak point x2
  best.hp-=dmg;
  const gain=Math.min(MAT_CAP-player.mats[best.mat],best.yield*(crit?2:1));
  player.mats[best.mat]+=gain;best.mesh.rotation.z+=.03;beep(crit?880:120,.08,'square');
  banner((crit?'WEAK POINT ':'')+'+'+gain+' '+best.mat,650);
  if(best.hp<=0){best.mesh.visible=false;const bonus=Math.min(MAT_CAP-player.mats[best.mat],10);player.mats[best.mat]+=bonus;banner('harvested +'+bonus+' '+best.mat+' bonus',900);weak.h=null}
  else rollWeak(best);
  xp(crit?2:1);updateHUD();
}
function updateWeak(){
  const el=$('weak');if(!el)return;
  const h=player.phase==='ground'?nearestHarvest():null;
  if(!h){el.style.display='none';weak.h=null;return}
  if(weak.h!==h)rollWeak(h);
  const v=V3(h.x+Math.cos(weak.ang)*1.1,weak.y,h.z+Math.sin(weak.ang)*1.1).project(camera);
  if(v.z>1){el.style.display='none';return}
  el.style.display='grid';el.style.left=((v.x*.5+.5)*innerWidth)+'px';el.style.top=((-v.y*.5+.5)*innerHeight)+'px';
  el.textContent='◎';
}
let audioCtx=null;
function beep(freq=.0,dur=.08,type='sine'){try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
  const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq||440;
  g.gain.setValueAtTime(.06,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+dur);
  o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+dur)}catch(e){}}

// Input: WASD + drag camera; phone joystick up = forward, buttons fire/build/jump/aim.
const keys={};let yaw=Math.PI,pitch=.16,aiming=false,firing=false;
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;const k=e.key.toLowerCase();
  if(e.code==='Space'){if(player.phase==='bus')drop();else firing=true;e.preventDefault()}
  if(k==='b')buildWall();if(k==='f')cycleBuild();if(k==='e')editBuild();if(k==='g')repairBuild();if(k==='h')harvest();if(k==='x')cycleMat();
  if(k==='v')toggleEmoteWheel();if(k==='q')swapWeapon();if(k==='r')reload();if(k==='1')setWeapon(0);if(k==='2')setWeapon(1)});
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
let turboBuild=null;hold('build',()=>{buildWall();turboBuild=setInterval(buildWall,180)},()=>clearInterval(turboBuild)); // turbo-build hold
hold('mode',()=>cycleBuild());hold('mat',()=>cycleMat());hold('edit',()=>editBuild());hold('repair',()=>repairBuild());const _ed=$('editDone');if(_ed)_ed.onclick=closeEdit;const _er=$('editReset');if(_er)_er.onclick=resetEdit;const weakEl=$('weak');if(weakEl)weakEl.addEventListener('pointerdown',e=>{e.preventDefault();harvest(true)});hold('swap',()=>swapWeapon());const _eb=$('emote');if(_eb)_eb.addEventListener('pointerdown',e=>{e.preventDefault();toggleEmoteWheel()});let turboPick=null;hold('pick',()=>{harvest();turboPick=setInterval(()=>harvest(),320)},()=>clearInterval(turboPick));
hold('jump',()=>jump());

let vy=0,grounded=true;
function jump(){stopEmote();
  if(player.phase==='bus')return drop();
  if(player.alive&&grounded){vy=8.8;grounded=false;
    // Mantle assist: jumping beside a build/house edge pops you up onto it.
    const near=builds.some(b=>Math.hypot(b.x-player.pos.x,b.z-player.pos.z)<4);
    if(near)vy=11;
  }
}
function drop(){if(player.phase!=='bus')return;player.phase='fall';vy=-2;banner('GLIDE! steer with joystick',1400);beep(660,.15)}
function setWeapon(i){if(player.weapons[i]){player.wi=i;player.reloading=0;updateHUD();banner(weapon().rarityName+' '+weapon().name,700)}}
function swapWeapon(){if(player.weapons.length>1)setWeapon(1-player.wi)}
function reload(){const w=weapon();if(player.reloading>0||w.ammo>=w.mag||w.reserve<=0)return;player.reloading=w.reload;banner('reloading...',w.reload*1000)}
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
  $('storm').textContent=player.phase==='bus'?'TAP JUMP TO DROP':`storm ${Math.round(stormR)}m · ${Math.max(0,Math.ceil(stormTimer))}s`;
  const w=weapon();$('weapon').innerHTML=`<span style="color:#${w.color.toString(16).padStart(6,'0')}">${w.rarityName} ${w.name}</span><small>${player.reloading>0?'reloading':w.ammo+' / '+w.reserve} · ${buildMode} ${player.mat} -10${_load.wrap?' · '+_load.wrap.name:''}${_load.pickaxe?' · ⛏ '+_load.pickaxe.name:''}</small>`;
  document.querySelector('#hp i').style.width=clamp(player.hp,0,100)+'%';
  document.querySelector('#shield i').style.width=clamp(player.shield,0,100)+'%';
  $('stats').textContent=`HP ${Math.ceil(player.hp)} · shield ${Math.ceil(player.shield)}`;const me=$('mats');if(me)me.innerHTML=`<span class="${player.mat==='wood'?'on':''}">🪵 ${player.mats.wood}</span><span class="${player.mat==='brick'?'on':''}">🧱 ${player.mats.brick}</span><span class="${player.mat==='metal'?'on':''}">🔩 ${player.mats.metal}</span><small>cap 500 · piece 10 · edit 3x3 free · repair by damage</small>`;
}
let eliminations=0,over=false;
function showEnd(win,place){$('endTitle').textContent=win?'VICTORY ROYALE PAW!':'#'+place+' ELIMINATED';
  $('endStats').textContent=`${eliminations} eliminations · ${Math.round(elapsed)}s survived`;
  setTimeout(()=>$('end').style.display='grid',win?600:1200);beep(win?880:220,.4)}
function xp(n){try{const s=JSON.parse(localStorage.getItem('pawverse')||'{"xp":0}');s.xp=(s.xp||0)+n;localStorage.setItem('pawverse',JSON.stringify(s))}catch(e){}}
function damagePlayer(n,from){
  if(!player.alive||over)return;
  const absorbed=Math.min(player.shield,n);player.shield-=absorbed;player.hp-=n-absorbed;
  banner(player.shield>0?'shield hit':'hit!',450);
  if(player.hp<=0){player.hp=0;player.alive=false;over=true;feed(`${from} eliminated cwel`);showEnd(false,aliveCount()+1)}
  updateHUD();
}
function eliminate(bot,by='cwel'){
  if(!bot.alive)return;bot.alive=false;bot.mesh.rotation.z=Math.PI/2;bot.mesh.position.y=.45;
  feed(`${by} eliminated ${bot.name}`);
  if(by==='cwel'){eliminations++;xp(15);banner(`eliminated ${bot.name}!`,1100)}
  if(!bots.some(b=>b.alive)&&player.alive&&player.phase==='ground'){over=true;xp(100);showEnd(true,1);if(window.PawEmotes&&PawEmotes.play('victory-howl',{force:true}).ok)startEmote('victory-howl')}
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
  if(shotCd>0||!player.alive||over||player.phase!=='ground'||player.reloading>0)return;
  const w=weapon();
  if(w.ammo<=0){reload();return}
  shotCd=w.rate;w.ammo--;beep(w.type==='sniper'?140:300,.06,'sawtooth');
  const origin=player.pos.clone().add(V3(0,2.15,0));
  for(let pellet=0;pellet<w.pellets;pellet++){
    const spread=w.spread*(aiming?.45:1);
    const dir=V3(Math.sin(yaw+rand(-spread,spread))*Math.cos(pitch-.18),Math.sin(.18-pitch)+rand(-spread,spread)*.6,Math.cos(yaw+rand(-spread,spread))*Math.cos(pitch-.18)).normalize();
    let best=null,bestScore=1e9;
    for(const b of bots){if(!b.alive||!b.landed)continue;
      const to=b.pos.clone().add(V3(0,1.9,0)).sub(origin),d=to.length();if(d>w.range)continue;
      const angle=dir.angleTo(to.normalize()),score=angle*100+d*.012;
      if(angle<(aiming?.2:.3)&&score<bestScore){best=b;bestScore=score}
    }
    let end=origin.clone().addScaledVector(dir,w.range);
    // Builds block shots and take damage.
    let hitBuild=null;
    for(const b of builds){const d=Math.hypot(b.x-origin.x,b.z-origin.z);
      const to=V3(b.x-origin.x,0,b.z-origin.z).normalize();
      if(d<w.range&&dir.angleTo(to)<.16&&(!best||d<origin.distanceTo(best.pos))){hitBuild=b;break}}
    if(hitBuild){end=V3(hitBuild.x,origin.y,hitBuild.z);hitBuild.hp-=w.dmg;
      if(hitBuild.hp<=0){scene.remove(hitBuild.mesh);builds.splice(builds.indexOf(hitBuild),1);banner('build broken!',600);collapseUnsupported()}}
    else if(best){
      end=best.pos.clone().add(V3(rand(-.25,.25),rand(1.5,2.35),rand(-.25,.25)));
      const dist=origin.distanceTo(best.pos);
      const falloff=clamp(1-Math.max(0,dist-25)/90,.45,1);
      const dmg=Math.round(w.dmg*falloff);
      const absorbed=Math.min(best.shield,dmg);best.shield-=absorbed;best.hp-=dmg-absorbed;
      $('cross').classList.add('hit');setTimeout(()=>$('cross').classList.remove('hit'),90);
      beep(980,.05);
      // Shot bots build cover and strafe harder.
      if(best.alive&&best.buildCd<=0){placeBuild(best.name,best.pos,Math.atan2(player.pos.x-best.pos.x,player.pos.z-best.pos.z),'wall');best.buildCd=6}
      banner(best.hp<=0?'elimination!':'hit '+dmg,500);
      if(best.hp<=0)eliminate(best);
    }
    tracer(origin.clone().add(V3(Math.cos(yaw)*.55,.05,-Math.sin(yaw)*.55)),end,w.color);
  }
  if(w.ammo===0)reload();
  updateHUD();
}

function collide(pos,r=.75){
  const d=Math.hypot(pos.x,pos.z);if(d>88){pos.x*=88/d;pos.z*=88/d}
  for(const c of[...colliders,...builds.filter(b=>b.mode==='wall')]){
    const dx=pos.x-c.x,dz=pos.z-c.z,dist=Math.hypot(dx,dz),min=c.r+r;
    if(dist>0&&dist<min){pos.x=c.x+dx/dist*min;pos.z=c.z+dz/dist*min}
  }
}

const dpSafe=b=>Math.hypot(b.pos.x-player.pos.x,b.pos.z-player.pos.z);
function giveWeapon(w){
  if(player.weapons.length<2){player.weapons.push(w);player.wi=player.weapons.length-1}
  else player.weapons[player.wi]=w;
  player.reloading=0;beep(740,.1);updateHUD();
}
// Supply drop: balloon crate falls inside storm, beacon + minimap marker,
// legendary loot on open. Fortnite parity, original paw crate.
const supplyDrops=[];let supplyTimer=35;
function spawnSupplyDrop(x,z){
  const a=rand(0,Math.PI*2),r=rand(0,Math.max(10,stormR*.65));
  const px=x??Math.cos(a)*r,pz=z??Math.sin(a)*r;
  const g=new THREE.Group();g.position.set(px,42,pz);scene.add(g);
  ball(g,0,3.4,0,2.1,0x38bdf8,1,.82,1); // balloon
  box(g,0,0,0,2.3,1.9,2.3,0x7c3aed);box(g,0,1.05,0,2.5,.35,2.5,0xf59e0b);
  box(g,0,0,1.18,.7,.7,.1,0xffd166);ball(g,0,0,1.28,.24,0xec4899);
  for(const sx of[-1,1]){const rope=cyl(g,sx*.9,1.9,0,.045,.045,2.2,0x5b341d,6);rope.rotation.z=sx*.35}
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,46,12,1,true),
    new THREE.MeshBasicMaterial({color:0xfde047,transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false}));
  beam.position.set(px,23,pz);scene.add(beam);
  const d={mesh:g,beam,pos:V3(px,42,pz),landed:false,opened:false};
  supplyDrops.push(d);feed('supply drop incoming!');banner('SUPPLY DROP!',1400);beep(740,.18);return d;
}
function updateSupplyDrops(dt){
  supplyTimer-=dt;
  if(supplyTimer<=0&&player.phase==='ground'&&!over){spawnSupplyDrop();supplyTimer=75}
  for(const d of supplyDrops){
    if(d.opened)continue;
    if(!d.landed){d.pos.y-=dt*5.2;d.mesh.position.copy(d.pos);d.mesh.rotation.y+=dt*.7;
      if(d.pos.y<=1){d.pos.y=1;d.mesh.position.copy(d.pos);d.landed=true;feed('supply drop landed');beep(220,.15)}}
    else{
      d.mesh.rotation.y+=dt*.5;
      if(player.alive&&Math.hypot(d.pos.x-player.pos.x,d.pos.z-player.pos.z)<2.6){
        d.opened=true;d.mesh.visible=false;d.beam.visible=false;
        giveWeapon(makeWeapon(['sniper','rifle','scatter'][Math.floor(Math.random()*3)],3));
        for(const m of['wood','brick','metal'])player.mats[m]=Math.min(MAT_CAP,player.mats[m]+60);
        player.shield=clamp(player.shield+50,0,100);player.hp=clamp(player.hp+25,0,100);weapon().reserve+=80;
        banner('SUPPLY DROP: legendary + mats + shield',1800);feed('cwel opened supply drop');xp(20);updateHUD();
      }
    }
  }
}
let last=performance.now(),elapsed=0;
const _emq=new URLSearchParams(location.search).get('emote');if(_emq)setTimeout(()=>{player.phase='ground';player.pos.set(0,0,10);yaw=0;camera.position.set(0,5.8,19);window.pawverseDance(_emq)},800);
banner((_load.glider?_load.glider.name.toUpperCase():'PAW BALLOON')+'! tap JUMP to drop',3000);feed('20 fighters on the balloon');$('prompt').textContent='JUMP = drop · steer while gliding';updateHUD();
function frame(now){
  function updatePrompt(){
  if(player.phase!=='ground')return;
  const l=loot.find(x=>!x.taken&&Math.hypot(x.pos.x-player.pos.x,x.pos.z-player.pos.z)<4);
  const h=harvestables.find(x=>x.hp>0&&Math.hypot(x.x-player.pos.x,x.z-player.pos.z)<4.2);const sd=supplyDrops.find(d=>!d.opened&&d.landed&&Math.hypot(d.pos.x-player.pos.x,d.pos.z-player.pos.z)<7);
  $('prompt').textContent=sd?'SUPPLY DROP - walk to open':l?(l.kind==='weapon'?l.weapon.rarityName+' '+l.weapon.name+' - walk over':l.kind+' - walk over'):h?('PICK harvest '+h.mat+' · tap ◎ weak x2'):'';
}
function drawMap(){
  const c=$('map'),x=c.getContext('2d'),S=c.width,k=S/210;
  x.clearRect(0,0,S,S);x.fillStyle='#2f7d3a';x.beginPath();x.arc(S/2,S/2,92*k,0,7);x.fill();
  x.strokeStyle='#c084fc';x.lineWidth=4;x.beginPath();x.arc(S/2,S/2,stormR*k,0,7);x.stroke();
  x.fillStyle='#fde047';
  for(const l of loot)if(!l.taken&&l.kind==='chest')x.fillRect(S/2+l.pos.x*k-3,S/2+l.pos.z*k-3,6,6);
  x.fillStyle='#38bdf8';for(const d of supplyDrops)if(!d.opened){x.beginPath();x.arc(S/2+d.pos.x*k,S/2+d.pos.z*k,7,0,7);x.fill();x.strokeStyle='#fde047';x.stroke()}
  x.fillStyle='#fff';x.beginPath();x.arc(S/2+player.pos.x*k,S/2+player.pos.z*k,6,0,7);x.fill();
  x.strokeStyle='#ec4899';x.lineWidth=4;x.beginPath();x.moveTo(S/2+player.pos.x*k,S/2+player.pos.z*k);
  x.lineTo(S/2+(player.pos.x+Math.sin(yaw)*12)*k,S/2+(player.pos.z+Math.cos(yaw)*12)*k);x.stroke();
}
requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-last)/1000);last=now;elapsed+=dt;shotCd-=dt;
  if(player.reloading>0){player.reloading-=dt;if(player.reloading<=0){const w=weapon(),take=Math.min(w.mag-w.ammo,w.reserve);w.ammo+=take;w.reserve-=take;updateHUD()}}
  // Balloon flies a diagonal route; player rides, then glides down steering.
  if(player.phase==='bus'){
    player.pos.x+=dt*9;player.pos.z+=dt*9;
    if(player.pos.x>58){player.pos.x=-52;player.pos.z=-52}
    bus.position.copy(player.pos).add(V3(0,2,0));bus.rotation.y=Math.PI/4;
    player.mesh.position.copy(player.pos);player.mesh.rotation.y=yaw;
  }
  // Storm phases.
  stormTimer-=dt;
  if(stormTimer<=0&&stormTarget>18){stormTarget=Math.max(18,stormTarget*.62);stormTimer=24;banner('STORM SHRINKING',1700);feed('storm is shrinking')}
  stormR+=(stormTarget-stormR)*Math.min(1,dt*.12);
  storm.scale.set(stormR,1,stormR);
  if(player.alive&&player.phase==='ground'&&Math.hypot(player.pos.x,player.pos.z)>stormR)damagePlayer(dt*7,'storm');

  // Player movement relative to camera. Joystick up (joy.y<0) moves forward.
  let mx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;
  let mz=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y;
  const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const sprint=keys.shift||ml>.92;
  const speed=!player.alive||player.phase==='bus'?0:player.phase==='fall'?16:(aiming?4.2:sprint?9.5:6.4);
  const forward=V3(Math.sin(yaw),0,Math.cos(yaw)),right=V3(-forward.z,0,forward.x) /* screen right, was inverted */;
  const move=forward.multiplyScalar(mz).add(right.multiplyScalar(mx));
  if(player.alive&&ml>.05){
    player.pos.addScaledVector(move,speed*dt);collide(player.pos);
    player.mesh.rotation.y=Math.atan2(move.x,move.z);
  }else if(aiming||firing)player.mesh.rotation.y=yaw;
  if(player.phase==='fall'){
    vy=Math.max(vy-14*dt,-11); // glider sink, steerable
    player.pos.y+=vy*dt;
    if(player.pos.y<=0){player.pos.y=0;player.phase='ground';grounded=true;vy=0;
      banner('LANDED! loot fast',1400);$('prompt').textContent='';feed('cwel landed');beep(520,.12)}
  }else if(!grounded||player.phase==='ground'){
    const gh=groundHeight(player.pos);
    if(!grounded){player.pos.y+=vy*dt;vy-=24*dt;if(player.pos.y<=gh){player.pos.y=gh;vy=0;grounded=true}}
    else player.pos.y+=(gh-player.pos.y)*Math.min(1,dt*14); // walk up ramps/floors
  }
  player.mesh.position.copy(player.pos);glider.visible=player.phase==='fall';
  if(player.phase==='ground'&&ml>.05){trailPts.push(player.pos.clone().add(V3(0,.4,0)));if(trailPts.length>42)trailPts.shift();trailLine.geometry.setFromPoints(trailPts)}
  if(ml>.05||firing||aiming)stopEmote();
  if(emoteId&&window.PawEmotes&&player.phase==='ground'&&player.alive){
    const p=PawEmotes.apply3D(player.mesh.userData.parts,PawEmotes.pose(emoteId,elapsed-emoteStart));
    player.mesh.position.y=player.pos.y+p.bob;player.mesh.scale.set(1,p.squash,1);
    player.mesh.rotation.z=p.lean;
    if(p.spin)player.mesh.rotation.y=emoteYaw+p.spin;
    if(elapsed-emoteStart>40)stopEmote();
  }else animateChar(player.mesh,elapsed,ml*speed,aiming||firing);
  if(firing)shoot();

  // Bots seek zone/loot, strafe in fights, shoot with readable tracers.
  for(const b of bots){
    if(!b.alive)continue;
    b.buildCd-=dt;
    if(!b.landed){b.pos.y-=dt*7;b.mesh.position.copy(b.pos);
      if(b.pos.y<=0){b.pos.y=0;b.landed=true}continue}
    if(b.hp<35&&dpSafe(b)>26){b.heal+=dt;if(b.heal>2){b.hp=clamp(b.hp+25,0,100);b.heal=0}}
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
      const blocked=builds.some(w=>w.mode==='wall'&&Math.hypot(w.x-player.pos.x,w.z-player.pos.z)<3.4);
      const hit=!blocked&&player.phase==='ground'&&Math.random()<clamp((dp<16?.5:.3)-(sprint?.14:0)-(aiming?0:.05),.08,.6);
      tracer(b.pos.clone().add(V3(0,2,0)),player.pos.clone().add(V3(hit?0:rand(-2,2),rand(1.2,2.4),hit?0:rand(-2,2))),0xff8fa3);
      if(hit)damagePlayer(rand(5,10),b.name);
    }
    // Bot-vs-bot only when actually close: tracers, damage, no fake far elims.
    if(Math.random()<dt*.5){
      const foe=bots.find(x=>x.alive&&x.landed&&x!==b&&Math.hypot(x.pos.x-b.pos.x,x.pos.z-b.pos.z)<26);
      if(foe&&Math.random()<.55){tracer(b.pos.clone().add(V3(0,2,0)),foe.pos.clone().add(V3(0,1.9,0)),0xffd166);
        const ab=Math.min(foe.shield,14);foe.shield-=ab;foe.hp-=14-ab;
        if(foe.hp<=0)eliminate(foe,b.name)}
    }
  }

  // Loot pickup + spin.
  for(const l of loot){
    if(l.taken)continue;l.mesh.rotation.y+=dt*1.4;
    if(player.alive&&Math.hypot(l.pos.x-player.pos.x,l.pos.z-player.pos.z)<2.1){
      l.taken=true;l.mesh.visible=false;
      if(l.kind==='chest'){weapon().reserve+=60;player.mats.wood=Math.min(500,player.mats.wood+30);player.mats.brick=Math.min(500,player.mats.brick+20);player.mats.metal=Math.min(500,player.mats.metal+10);player.shield=clamp(player.shield+35,0,100);
        const types=['smg','scatter','sniper','rifle'];giveWeapon(makeWeapon(types[Math.floor(Math.random()*4)],1+Math.floor(Math.random()*3)));
        banner('chest: weapon + mats + shield',1500)}
      if(l.kind==='ammo'){weapon().reserve+=40;banner('+40 ammo',700)}
      if(l.kind==='weapon'){giveWeapon(l.weapon);banner(l.weapon.rarityName+' '+l.weapon.name+'!',1200)}
      if(l.kind==='shield'){player.shield=clamp(player.shield+40,0,100);banner('+40 shield',700)}
      if(l.kind==='med'){player.hp=clamp(player.hp+40,0,100);banner('+40 HP',700)}
      if(l.kind==='wood'){player.mats.wood=Math.min(500,player.mats.wood+50);banner('+50 wood',700)}
      xp(2);updateHUD();
    }
  }
  updateSupplyDrops(dt);
  for(let i=fx.length-1;i>=0;i--){fx[i].life-=dt;if(fx[i].life<=0){scene.remove(fx[i].mesh);fx.splice(i,1)}}

  // Third-person camera, closer while aiming.
  const dist=player.phase==='bus'?27:player.phase==='fall'?16:emoteId?13:aiming?6:9,height=player.phase==='bus'?9:player.phase==='fall'?6:aiming?2.8:3.6;
  const camTarget=player.pos.clone().add(V3(0,2.2,0));
  const camPos=camTarget.clone().add(V3(-Math.sin(yaw)*Math.cos(pitch)*dist,height+Math.sin(pitch)*dist,-Math.cos(yaw)*Math.cos(pitch)*dist));
  camera.position.lerp(camPos,.18);camera.lookAt(emoteId?camTarget:camTarget.clone().add(V3(Math.sin(yaw)*8,0,Math.cos(yaw)*8)));
  sun.position.set(player.pos.x+45,70,player.pos.z+25);sun.target.position.copy(player.pos);sun.target.updateMatrixWorld();
  if(Math.floor(elapsed*4)!==Math.floor((elapsed-dt)*4)){updateHUD();drawMap();updatePrompt()}
  for(const b of builds)if(b.buildT<b.buildDur){b.buildT+=dt;const f=clamp(b.buildT/b.buildDur,0,1);b.hp=Math.max(b.hp,b.maxHp*(.25+.75*f));b.mesh.scale.y=.25+.75*f}
  updateWeak();renderer.render(scene,camera);
}
requestAnimationFrame(frame);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<innerHeight?70:58;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
// Playtest demo: ?demo=br lands player with roof+wall+supply drop visible.
if(new URLSearchParams(location.search).get('demo')==='br'){
  player.phase='ground';player.pos.set(0,0,13);yaw=Math.PI;player.mats={wood:200,brick:200,metal:200};
  placeBuild('cwel',V3(-4.5,0,-1),0,'roof','brick');placeBuild('cwel',V3(3.5,0,-1),0,'wall','wood');
  const w=builds[1];w.hp=w.maxHp*.4;w.tiles[4]=false;w.tiles[7]=false;applyEdit(w);builds.forEach(b=>{b.buildT=b.buildDur;b.mesh.scale.y=1;b.hp=Math.max(b.hp,b.maxHp*.4)});builds[0].hp=builds[0].maxHp;
  const sd=spawnSupplyDrop(0,-9);sd.pos.y=11;sd.mesh.position.copy(sd.pos);bus.visible=false;banner('BR demo: grid builds + cosmetics',3000);$('prompt').textContent='BUILD hold=turbo · PICK hold=harvest';updateHUD();
}
// Test hooks (also useful for DAO playtests).
window.__br3d={player,bots,loot,builds,GRID,snapGrid,buildKey,hasSupport,collapseUnsupported,placeBuild,harvestables,supplyDrops,spawnSupplyDrop,repairBuild,repairCost,closeEdit,shoot,buildWall,cycleBuild,editBuild,harvest,drop,cycleMat,MATS,MAT_CAP,BUILD_COST,get weak(){return weak},swapWeapon,reload,groundHeight,weapon,get stormR(){return stormR},get buildMode(){return buildMode},set buildMode(v){buildMode=v;$('mode').textContent=v.toUpperCase()},get yaw(){return yaw},set yaw(v){yaw=v},joy};
