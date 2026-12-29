import { awardProgress } from '../shop.js';
import { readSave } from '../save.js';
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
scene.background=new THREE.Color(0x79c7e3);scene.fog=new THREE.Fog(0x9fd8ef,140,520);
const camera=new THREE.PerspectiveCamera(innerWidth<innerHeight?70:58,innerWidth/innerHeight,.1,900);camera.position.set(0,8,31);
scene.add(new THREE.HemisphereLight(0xd8f4ff,0x3f7a3a,2.2));
const sun=new THREE.DirectionalLight(0xfff2cc,3);sun.position.set(45,70,25);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-160;sun.shadow.camera.right=160;sun.shadow.camera.top=160;sun.shadow.camera.bottom=-160;
scene.add(sun);

const _mats=new Map();const mat=(c,r=.85)=>{const k=c+'/'+r;if(!_mats.has(k))_mats.set(k,new THREE.MeshStandardMaterial({color:c,roughness:r}));return _mats.get(k)};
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
const ISLAND_R=210; // Fortnite-scale island: POIs are districts, not props
// Irregular handmade coastline: bays, peninsulas, a paw-shaped lobe - not a circle.
// Radii every 15 degrees, cosine-interpolated; POI directions get peninsulas.
const COAST=[232,221,207,232,237,243,207,171,190,224,204,166,188,229,246,201,210,193,221,237,190,160,199,226];
function coastR(a){const t=((a%(Math.PI*2))+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*COAST.length,i=Math.floor(t)%COAST.length,f=t-Math.floor(t),u=(1-Math.cos(f*Math.PI))/2;return COAST[i]*(1-u)+COAST[(i+1)%COAST.length]*u}
const onLand=(x,z,m=0)=>Math.hypot(x,z)<coastR(Math.atan2(z,x))-m;
const COAST_PTS=Array.from({length:96},(_,i)=>{const a=i/96*Math.PI*2,r=coastR(a);return[Math.cos(a)*r,Math.sin(a)*r]});
function coastMesh(scale,c,y){const sh=new THREE.Shape();COAST_PTS.forEach(([x,z],i)=>i?sh.lineTo(x*scale,z*scale):sh.moveTo(x*scale,z*scale));sh.closePath();
  const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),mat(c,1));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;island.add(m);return m}
const ground=coastMesh(1,0x58a94c,0);
const beach=coastMesh(1.09,0xe8d49a,-.05);
// Biomes: snow north, salt-pink NW, dark forest west, autumn east, desert SE, meadow center.
const BIOMES=[['Śnieg',0,-146,68,40,0xe8f4ff],['Sól',-130,-97,70,54,0xfbcfe8],['Ciemny Las',-140,35,51,68,0x2f6b3a],['Jesień',119,-54,59,51,0xd97706],['Pustynia',108,119,68,54,0xe8c87a],['Łąka',-8,40,116,86,0x6fbf57],['Bagno',-86,130,65,49,0x4a7a5a]];
for(const[name,bx,bz,rx,rz,c]of BIOMES){const b=new THREE.Mesh(new THREE.CircleGeometry(1,28),mat(c,1));b.rotation.x=-Math.PI/2;b.position.set(bx,.015,bz);b.scale.set(rx,rz,1);b.receiveShadow=true;island.add(b)}
// Rivers: lake to coast, meandering ribbons with sandy banks and plank bridges.
const RIVERS=[[[84,-140],[65,-105],[78,-65],[54,-24],[70,19],[100,51],[140,70],[186,86]],[[ -8,-128],[-3,-130],[-22,-86],[-8,-46],[8,-11],[3,35],[-19,78],[-40,124],[-51,173]],[[-140,-105],[-111,-70],[-124,-27],[-100,14],[-119,57],[-130,100],[-151,138]]];
for(const river of RIVERS)for(let i=0;i<river.length-1;i++){const[x1,z1]=river[i],[x2,z2]=river[i+1],mx=(x1+x2)/2,mz=(z1+z2)/2,len=Math.hypot(x2-x1,z2-z1)+3,ry=-Math.atan2(z2-z1,x2-x1);
  box(island,mx,.03,mz,len,.06,7.5,0xe8d49a,ry);const w=box(island,mx,.06,mz,len,.06,5.2,0x2ea8dd,ry);w.material.roughness=.15;
  if(i%3===1)for(let j=-2;j<=2;j++)box(island,mx+Math.sin(ry)*j*1.4,.32,mz+Math.cos(ry)*j*1.4,1.2,.22,8.6,0x8a5a2b,ry)}
window.__pawCoast={COAST,coastR,onLand,BIOMES:BIOMES.map(b=>b[0]),RIVERS:RIVERS.length};
const water=new THREE.Mesh(new THREE.CircleGeometry(420,64),new THREE.MeshStandardMaterial({color:0x1597c9,roughness:.25,metalness:.05}));
water.rotation.x=-Math.PI/2;water.position.y=-.45;scene.add(water);

// ---- Terrain: mountains, rivers, lakes (woda, rzeki, gory) ----
// Real heightfield logic: player/bots walk up mountains, wade and swim
// rivers/lakes/ocean, cross bridges, ride ziplines down from the peaks.
const MOUNTAINS=[
 {x:-128,z:-122,r:34,h:26,name:'Góra Korone'},
 {x:128,z:-112,r:32,h:24,name:'Szczyt Jelenia'},
 {x:-126,z:124,r:34,h:22,name:'Góra Puppy'},
 {x:132,z:132,r:28,h:20,name:'Wzgórze Osaki, zdrajczyni DAO, która ustawiła profilowe AI'}];
const LAKES=[
 {x:62,z:-104,r:19,name:'Jezioro Mgły'},
 {x:-70,z:-6,r:16,name:'Jezioro Łapek'},
 {x:96,z:84,r:14,name:'Jezioro Aurory'}];
// Swim/terrain uses the island RIVERS above (3 rivers, visual width 5.2).
const BRIDGES=[{x:6,z:-8,ry:0},{x:-14,z:58,ry:.3},{x:52,z:14,ry:-.6},{x:-74,z:10,ry:.4}];
const WATER_Y=.14;
function distSeg(px,pz,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz||1;
 const t=clamp(((px-ax)*dx+(pz-az)*dz)/L2,0,1);return Math.hypot(px-(ax+dx*t),pz-(az+dz*t))}
function riverDist(x,z){let d=1e9;for(const R of RIVERS)for(let i=0;i<R.length-1;i++)
 d=Math.min(d,distSeg(x,z,...R[i],...R[i+1])-2.6);return d}
function inWater(x,z){return !onLand(x,z,-4)||riverDist(x,z)<0||LAKES.some(L=>Math.hypot(x-L.x,z-L.z)<L.r)}
function terrainHeight(x,z){
 let h=0;
 for(const M of MOUNTAINS){const d=Math.hypot(x-M.x,z-M.z);
  if(d<M.r)h=Math.max(h,M.h*Math.pow(1-d/M.r,1.55))}
 for(const L of LAKES){const d=Math.hypot(x-L.x,z-L.z);
  if(d<L.r)h=Math.min(h,-1.7*(1-(d/L.r)*(d/L.r)))}
 const rd=riverDist(x,z);if(rd<3.5)h=Math.min(h,-1.55*(1-Math.max(rd,0)/3.5)-.15);
 for(const B of BRIDGES){const dx=x-B.x,dz=z-B.z,c=Math.cos(-B.ry),sn=Math.sin(-B.ry);
  const lx=dx*c-dz*sn,lz=dx*sn+dz*c;
  if(Math.abs(lx)<9&&Math.abs(lz)<3.4)h=Math.max(h,.62)}
 return h;
}
let swimming=false,zipRide=null;
const ZIPLINES=[
 {name:'Zipline Korone',a:[-118,25,-112],b:[-34,8,-34]},
 {name:'Zipline Jelenia',a:[118,23,-102],b:[90,9,-56]},
 {name:'Zipline Puppy',a:[-116,21,114],b:[-98,8,80]}];
function nearZipline(pos){let best=null,bd=8;
 for(const Z of ZIPLINES)for(const end of['a','b']){
  const d=Math.hypot(pos.x-Z[end][0],pos.z-Z[end][2]);
  if(d<bd){bd=d;best={Z,from:end,to:end==='a'?'b':'a'}}}
 return best}
function useZipline(){
 if(player.phase!=='ground'||zipRide)return;
 const n=nearZipline(player.pos);
 if(!n)return banner('zipline: podejdź do słupa na górze',1100);
 const A=V3(...n.Z[n.from]),B=V3(...n.Z[n.to]);
 zipRide={Z:n.Z,A,B,t:0,len:A.distanceTo(B)};grounded=false;stopEmote();
 banner('ZIPLINE! JUMP = zeskok',1400);beep(880,.2);feed('cwel zipline '+n.Z.name);
}
for(let i=0;i<44;i++){
  const a=i/44*Math.PI*2,r=rand(30,Math.max(40,coastR(a)-18)),h=ball(island,Math.cos(a)*r,-rand(2,4),Math.sin(a)*r,rand(7,15),i%2?0x65b957:0x4d9c48,1,.28,1);
  h.receiveShadow=true;
}
for(let i=0;i<24;i++)box(island,0,.025,-207+i*18,6,.05,16,0xcbb27a);
for(let i=0;i<24;i++)box(island,-207+i*18,.03,0,16,.05,6,0xd8bf83);
for(let i=0;i<18;i++){const t=-187+i*22;box(island,t,.02,t*.72,18,.05,5,0xd8bf83,.62);box(island,t,.02,-t*.72,18,.05,5,0xcbb27a,-.62)}

const colliders=[]; // {x,z,r,gone}
const harvestables=[];
// Breakable world (Fortnite parity): almost everything gives mats.
// wood = trees/furniture/crates/fences, brick = houses/rocks/rubble/walls,
// metal = cars/containers/barrels/lamps. Pickaxe harvests, guns only damage.
const BREAKABLE_MATS={wood:{icon:'🪵',label:'drewno',color:0xa9744f},brick:{icon:'🧱',label:'cegła',color:0xb91c1c},metal:{icon:'🔩',label:'metal',color:0x64748b}};
function registerBreakable(mesh,x,z,o={}){
  const hp=o.hp||300;
  const h={x,z,mesh,kind:o.kind||'prop',mat:o.mat||'wood',hp,maxHp:hp,yield:o.yield||5,
    r:o.r??2,label:o.label||o.kind||'obiekt',colliders:o.colliders||[],platforms:o.platforms||[],
    baseRotZ:mesh.rotation.z,shake:0,broken:false};
  if(o.collide!==false){const c={x,z,r:o.r??2};colliders.push(c);h.colliders.push(c)}
  harvestables.push(h);return h;
}
function breakObject(h){
  h.broken=true;h.hp=0;h.mesh.visible=false;
  for(const c of h.colliders)c.gone=true;
  for(const pf of h.platforms)pf.gone=true;
  spawnDebris(h,26);
}
function spawnDebris(h,n=10){
  const color=BREAKABLE_MATS[h.mat].color;
  for(let i=0;i<n;i++){
    const m=box(scene,h.x+rand(-1.4,1.4),rand(.6,3.2),h.z+rand(-1.4,1.4),rand(.22,.55),rand(.22,.55),rand(.22,.55),color,rand(0,3));
    fx.push({mesh:m,life:rand(.45,.9),vx:rand(-3.4,3.4),vy:rand(2.5,6.5),vz:rand(-3.4,3.4),spin:rand(-7,7)});
  }
}
function house(x,z,ry,wall,roof){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
  box(g,0,3,0,12.5,6,9.5,wall);
  const r=box(g,0,7.1,0,14,.6,11,roof);r.rotation.z=.0;
  box(g,-3.3,6.7,0,7.6,.4,11.2,roof).rotation.z=.42;
  box(g,3.3,6.7,0,7.6,.4,11.2,roof).rotation.z=-.42;
  box(g,0,2.1,4.81,2.2,4.2,.18,0x5b341d);
  box(g,-3.8,3.7,4.82,2.1,2,.16,0xbfefff);box(g,3.8,3.7,4.82,2.1,2,.16,0xbfefff);box(g,-3.8,1.6,4.82,2.1,1.6,.16,0xbfefff);box(g,3.8,1.6,4.82,2.1,1.6,.16,0xbfefff);
  box(g,4.4,8.1,0,1,2.6,1,0x9a6a55);
  registerBreakable(g,x,z,{kind:'house',mat:'brick',hp:900,yield:8,r:7.2,label:'dom'});return g;
}
house(-28,-24,.3,0xf6d7a8,0xb84a62);house(27,-30,-.25,0xbfe3ff,0x6d4ac8);house(-34,25,-.4,0xffc7d6,0x8b3d5c);house(34,26,.35,0xd9f2c2,0x2f7d5b);house(0,-52,0,0xfff0b8,0xd97706);house(-54,-2,1.2,0xe7d4ff,0x7c3aed);house(55,2,-1.1,0xcffafe,0x0e7490);

const POI_SPOTS=[[-140,-105,53],[-41,-38,46],[0,65,35],[151,70,46],[-130,100,46],[-159,11,46],[84,-140,49],[119,-70,46],[-78,-151,42],[159,-24,42],[-51,151,46],[46,46,42],[140,146,42],[-11,-173,42],[70,159,42],[0,-8,39],[-89,57,42],[-70,-59,42],[97,89,52]];
const nearPOISpot=(x,z,m=0)=>POI_SPOTS.some(([px,pz,r])=>Math.hypot(x-px,z-pz)<r*.82+m);
function tree(x,z,s=1){
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);island.add(g);
  cyl(g,0,1.8,0,.32,.48,3.6,0x7a4a2b);
  ball(g,0,4.7,0,2.2,0x2f8f46);ball(g,-1.3,3.9,.3,1.5,0x3da653);ball(g,1.25,4,-.25,1.55,0x27803f);
  registerBreakable(g,x,z,{kind:'tree',mat:'wood',hp:450,yield:7,r:.75*s,label:'drzewo'});return g;
}
for(let i=0;i<280;i++){
  const a=rand(0,Math.PI*2),r=rand(16,200),x=Math.cos(a)*r,z=Math.sin(a)*r;
  if(!onLand(x,z,6)||Math.abs(x)<6||Math.abs(z)<6||nearPOISpot(x,z)||inWater(x,z)||terrainHeight(x,z)>7)continue;const _t=tree(x,z,rand(.75,1.45));_t.position.y=terrainHeight(x,z);
}
for(let i=0;i<100;i++){
  const a=rand(0,Math.PI*2),r=rand(18,200),x=Math.cos(a)*r,z=Math.sin(a)*r;
  if(!onLand(x,z,5)||nearPOISpot(x,z,-4)||inWater(x,z))continue;
  const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(rand(.7,1.8),0),mat(0x8b939e,1));
  rock.position.set(x,.55,z);rock.rotation.set(rand(0,3),rand(0,3),rand(0,3));rock.castShadow=rock.receiveShadow=true;island.add(rock);
  registerBreakable(rock,x,z,{kind:'rock',mat:'brick',hp:400,yield:6,r:1.15,label:'skała'});
}
// Metal: original paw-cars + containers (harvest metal).
function metalProp(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
 box(g,0,.75,0,4.4,1.1,2,0x38bdf8);box(g,-.3,1.55,0,2.2,.8,1.8,0x1e3a5f);
 for(const sx of[-1.5,1.5])for(const sz of[-1,1]){const w=cyl(g,sx,.42,sz,.42,.42,.25,0x111827,12);w.rotation.x=Math.PI/2}
 registerBreakable(g,x,z,{kind:'car',mat:'metal',hp:500,yield:5,r:2.2,label:'auto'});}
[[-18,38,.4],[20,40,-.3],[-42,-38,1],[44,-42,.2],[8,-34,.9],[-8,64,-.6],[-96,72,.8],[102,-64,-.5],[-118,-44,.2],[88,96,1.1]].forEach(a=>metalProp(...a));
function container(x,z,ry,c){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
 box(g,0,1.5,0,7,3,2.6,c);for(let i=-3;i<=3;i++)box(g,i,1.5,1.34,.18,2.8,.08,0x334155);
 registerBreakable(g,x,z,{kind:'container',mat:'metal',hp:600,yield:5,r:3,label:'kontener'});}
container(-58,34,.5,0x0ea5e9);container(58,38,-.4,0xf97316);container(38,-58,.1,0x22c55e);container(112,54,.2,0xec4899);container(104,62,-.15,0xfacc15);container(120,44,.45,0x38bdf8);
// Paw tower landmark.
const tower=new THREE.Group();tower.position.set(0,0,65);tower.scale.setScalar(1.55);island.add(tower);
cyl(tower,0,7,0,3.2,4.2,14,0x8b5cf6,8);cyl(tower,0,15,0,4.8,3.4,2.4,0xec4899,8);
ball(tower,0,18,0,2.2,0xffd166);colliders.push({x:0,z:65,r:7});


// ---- Handmade POIs: huge island, named places like a real BR map ----
// Each POI is hand-built from original props, with sign, minimap name and loot tier.
const POIS=[];
function sign(x,z,name,color='#ec4899'){
  const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');
  g.fillStyle='#101828dd';g.beginPath();g.roundRect(6,18,500,92,26);g.fill();
  g.strokeStyle=color;g.lineWidth=8;g.stroke();g.fillStyle='#fff';g.font='900 44px system-ui';
  g.textAlign='center';g.textBaseline='middle';g.fillText(name.toUpperCase(),256,66);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:true}));
  sp.position.set(x,17,z);sp.scale.set(20,5,1);scene.add(sp);return sp;
}

// ---- POI districts: Fortnite POIs are towns, not single props ----
// Streets, big enterable buildings with interiors, stairs and roof loot.
const platforms=[]; // {x,z,w,d,y,ry} walkable slabs/stairs
const interiorLootSpots=[]; // [x,z,y] chests inside buildings
let districtBuildings=0;const districtBuildingList=[];
function districtStreet(x,z,len,wid,ry,asphalt=true){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
  box(g,0,.07,0,len,.14,wid,asphalt?0x3f4756:0xcbb27a);
  box(g,0,.1,-wid/2-.7,len,.18,1.4,0x9aa3ad);box(g,0,.1,wid/2+.7,len,.18,1.4,0x9aa3ad);
  if(asphalt)for(let d=-len/2+4;d<len/2-3;d+=7)box(g,d,.16,0,3.4,.05,.45,0xfde047);
  return g;
}
const _l2w=(x,z,ry,lx,lz)=>[x+lx*Math.cos(ry)+lz*Math.sin(ry),z-lx*Math.sin(ry)+lz*Math.cos(ry)];
function wallRun(g,x,z,ry,lx,lz,len,h,wall,alongX=true,gapAt=null,gapW=3.4){
  // wall segment in building-local coords, with optional door gap + colliders
  const segs=gapAt===null?[[0,len]]:[[-len/2,(gapAt-gapW/2)+len/2],[gapAt+gapW/2,len/2-(gapAt+gapW/2)]];
  for(const [a,b] of segs){
    if(b<=.2)continue;const mid=a+b/2;
    if(alongX)box(g,lx+mid,h/2,lz,b,h,.55,wall);else box(g,lx,h/2,lz+mid,.55,h,b,wall);
    for(let d=a+.8;d<a+b;d+=2.1){
      const [wx,wz]=alongX?_l2w(x,z,ry,lx+d,lz):_l2w(x,z,ry,lx,lz+d);
      colliders.push({x:wx,z:wz,r:.85});
    }
  }
  if(gapAt!==null){ // lintel over door
    if(alongX)box(g,lx+gapAt,h-.55,lz,gapW,1.1,.55,wall);else box(g,lx,h-.55,lz+gapAt,.55,1.1,gapW,wall);
  }
}
function bigBuilding(x,z,ry,wall,roof,floors=2,w=18,d=14){
  districtBuildings++;districtBuildingList.push({x,z,ry,floors,w,d});
  const _c0=colliders.length,_p0=platforms.length;
  const furn=(mesh,lx,lz,kind,label,hp=150,yield_=5)=>{const [wx,wz]=_l2w(x,z,ry,lx,lz);
    registerBreakable(mesh,wx,wz,{kind,mat:'wood',hp,yield:yield_,r:1.7,label,collide:false});return mesh};
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
  const fh=4.3,H=fh*floors;
  box(g,0,.16,0,w+.8,.32,d+.8,0x8a7a63); // slab
  // ground floor walls, door gap facing +z (street / POI centre)
  wallRun(g,x,z,ry,0,d/2,w,fh,wall,true,0,3.6);
  wallRun(g,x,z,ry,0,-d/2,w,fh,wall,true,-w/4,3.2);
  wallRun(g,x,z,ry,-w/2,0,d,fh,wall,false,null);
  wallRun(g,x,z,ry,w/2,0,d,fh,wall,false,d/5,3.2);
  // windows both floors
  for(let f=0;f<floors;f++)for(const wx of[-w/3,0,w/3]){
    if(f===0&&wx===0)continue;
    box(g,wx,f*fh+2.7,d/2+.3,2.3,1.9,.14,0xbfefff);box(g,wx,f*fh+2.7,-d/2-.3,2.3,1.9,.14,0xbfefff);
  }
  // interior: counter, tables, shelves, crates, sofa, bed upstairs
  furn(box(g,-w/4,.75,-d/4,5.5,1.5,1.6,0x8a5a2b),-w/4,-d/4,'counter','lada',200,6);
  box(g,-w/4,1.65,-d/4,5.9,.3,1.9,0xf59e0b);
  for(const [tx,tz] of [[w/4,-2],[w/4,2.6],[-2,3]]){furn(box(g,tx,.85,tz,2.6,.22,2.6,0xb07a45),tx,tz,'table','stół',120,4);cyl(g,tx,.42,tz,.22,.22,.85,0x5b341d,8)}
  for(let i=0;i<3;i++){furn(box(g,-w/2+1,1.1+i*1.15,-d/4+i*2.6,.9,2.2,2.2,[0xec4899,0x38bdf8,0x22c55e][i]),-w/2+1,-d/4+i*2.6,'shelf','półka',150,5)}
  furn(box(g,w/3,.7,d/3,4.6,1.4,2,0x7c3aed),w/3,d/3,'sofa','kanapa',180,5);
  box(g,w/3,1.55,d/3-.7,4.6,1.1,.7,0x6d28d9);
  furn(box(g,2,.65,-d/3,1.8,1.3,1.8,0xb45309),2,-d/3,'crate','skrzynia',150,6);
  furn(box(g,4,.65,-d/3,1.8,1.3,1.8,0x92400e),4,-d/3,'crate','skrzynia',150,6);
  // stairs up the east wall to a partial upper floor, then roof
  const steps=8;
  for(let i=0;i<steps;i++){
    const sy=(i+1)*fh/steps,sz=d/2-2-i*(d-4)/steps;
    box(g,w/2-1.7,sy/2,sz,3,sy,1.7,0xa9744f);
    const [px,pz]=_l2w(x,z,ry,w/2-1.7,sz);
    platforms.push({x:px,z:pz,w:3.2,d:2,y:sy,ry});
  }
  for(let f=1;f<floors;f++){
    const fy=f*fh;
    box(g,-1.8,fy-.18,0,w-3.6,.36,d,0xd8bf83); // upper slab, stairwell open at east
    const [px,pz]=_l2w(x,z,ry,-1.8,0);
    platforms.push({x:px,z:pz,w:w-3.6,d,y:fy,ry});
    // upper walls as bands (ground colliders already guard the perimeter)
    box(g,0,fy+fh/2,d/2,w,fh,.4,wall);box(g,0,fy+fh/2,-d/2,w,fh,.4,wall);
    box(g,-w/2,fy+fh/2,0,.4,fh,d,wall);box(g,w/2,fy+fh/2,0,.4,fh,d,wall);
    furn(box(g,-w/4,fy+.55,-d/4,4.4,1.1,2.4,0xfbcfe8),-w/4,-d/4,'bed','łóżko',180,5);box(g,-w/4,fy+1.05,-d/4-1,4.4,.5,.5,0xec4899);
    furn(box(g,w/5,fy+.8,d/4,3,.25,2,0xb07a45),w/5,d/4,'desk','biurko',120,4);
    const [lx2,lz2]=_l2w(x,z,ry,0,0);interiorLootSpots.push([lx2,lz2,fy]);
  }
  // roof: pitched slabs + walkable ridge platform with loot
  const r1=box(g,-w/4,H+1.5,0,w/1.7,.45,d+1.6,roof);r1.rotation.z=.38;
  const r2=box(g,w/4,H+1.5,0,w/1.7,.45,d+1.6,roof);r2.rotation.z=-.38;
  box(g,0,H+.25,0,w,.5,d,0x6b5a44);
  platforms.push({x,z,w:w*.8,d:d*.8,y:H+.5,ry});
  interiorLootSpots.push([x,z,H+.5]);
  const [ix,iz]=_l2w(x,z,ry,-w/5,1);interiorLootSpots.push([ix,iz,0]);
  lamp(..._l2w(x,z,ry,-w/2-2,d/2+2),0xffd166);lamp(..._l2w(x,z,ry,w/2+2,d/2+2),0xffd166);
  // Whole building is brick-breakable: walls, colliders and floor platforms go with it.
  registerBreakable(g,x,z,{kind:'building',mat:'brick',hp:1600,yield:9,r:Math.max(w,d)/2,
    label:'budynek',collide:false,colliders:colliders.slice(_c0),platforms:platforms.slice(_p0)});
  return g;
}
const CITY_POIS=new Set(['Łapkowe Miasto','Port Kontenerów','Rynek Paw','Paw Plaza','Elektrownia Aura','Stacja Balonowa','Stadion Tanks','Zamek Kintsugi','Solne Źródła','Farma Kości','Różowa Wieża']);
const PALETTES=[[0xfde68a,0xb45309],[0xfbcfe8,0x9d174d],[0xbfdbfe,0x1d4ed8],[0xbbf7d0,0x166534],[0xe7d4ff,0x7c3aed],[0xfef3c7,0x92400e]];
function district(P){
  const city=CITY_POIS.has(P.name),idx=POIS.length;
  districtStreet(P.x,P.z,P.r*2.15,city?8:5.5,idx*.7,city);
  districtStreet(P.x,P.z,P.r*2.15,city?8:5.5,idx*.7+Math.PI/2,city);
  const n=city?3:2;
  for(let i=0;i<n;i++){
    const a=idx*1.13+i*(Math.PI*2/n)+.55,dist=P.r*.8;
    const bx=P.x+Math.cos(a)*dist,bz=P.z+Math.sin(a)*dist;
    if(!onLand(bx,bz,12))continue;
    const ry=Math.atan2(P.x-bx,P.z-bz); // door faces POI centre / street
    const [wall,roof]=PALETTES[(idx+i)%PALETTES.length];
    bigBuilding(bx,bz,ry,wall,roof,city?2+(i===0?1:0):2,city?19:16,city?15:13);
    P.buildings++;
  }
  if(city)metalProp(P.x+P.r*.45,P.z+P.r*.3,idx);
  // Breakable scatter so every POI harvests wood + brick + metal on the spot.
  for(let i=0;i<4;i++){const a=idx*2.1+i*1.7,px=P.x+Math.cos(a)*P.r*.42,pz=P.z+Math.sin(a)*P.r*.42;
    if(!onLand(px,pz,4))continue;
    if(i%3===0)crateProp(px,pz,a);else if(i%3===1)barrelProp(px,pz);else rubbleProp(px,pz);}
}

function poi(name,x,z,r,chests,color,build){
  // Scale the whole handmade POI up: centre spread x1.35, content x1.6,
  // radius x1.75, more chests. Fortnite POIs are districts you loot through.
  const cx=x*1.35,cz=z*1.35,S=1.6;
  const P={name,x:cx,z:cz,r:r*1.75,chests:chests+5,color,buildings:0};
  POIS.push(P);
  const g=new THREE.Group();g.position.set(cx,0,cz);g.scale.setScalar(S);island.add(g);
  const oldAdd=island.add.bind(island),c0=colliders.length,h0=harvestables.length;
  island.add=obj=>{if(obj!==g){obj.position.x-=x;obj.position.z-=z;g.add(obj)}return island};
  try{build(x,z)}finally{island.add=oldAdd}
  for(let i=c0;i<colliders.length;i++){const c=colliders[i];c.x=cx+(c.x-x)*S;c.z=cz+(c.z-z)*S;c.r*=S}
  for(let i=h0;i<harvestables.length;i++){const h=harvestables[i];h.x=cx+(h.x-x)*S;h.z=cz+(h.z-z)*S}
  district(P);sign(cx,cz,name,color);return P;
}
function crystal(x,z,s=1,c=0xffffff){const g=new THREE.Group();g.position.set(x,0,z);island.add(g);
  for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(rand(.7,1.5)*s,0),mat(i%2?0xfbcfe8:c,.35));
   m.position.set(rand(-1.4,1.4)*s,rand(.8,1.9)*s,rand(-1.4,1.4)*s);m.scale.y=2.1;m.rotation.set(rand(-.3,.3),rand(0,3),rand(-.3,.3));m.castShadow=true;g.add(m)}
  registerBreakable(g,x,z,{kind:'salt',mat:'brick',hp:500,yield:8,r:1.6*s,label:'kryształ soli'});return g}
function lamp(x,z,c=0xffd166){const g=new THREE.Group();g.position.set(x,0,z);island.add(g);
  cyl(g,0,2.2,0,.12,.16,4.4,0x334155,8);ball(g,0,4.7,0,.42,c);
  registerBreakable(g,x,z,{kind:'lamp',mat:'metal',hp:150,yield:4,r:.4,label:'lampa'});return g}
function fenceRun(x,z,n,ry,c=0x8a5a2b){const g=new THREE.Group();island.add(g);
  for(let i=0;i<n;i++){const px=x+Math.cos(ry)*i*2.2,pz=z-Math.sin(ry)*i*2.2;box(g,px,.8,pz,.22,1.6,.22,c);
    if(i<n-1)box(g,px+Math.cos(ry)*1.1,1.15,pz-Math.sin(ry)*1.1,2.3,.16,.14,c,ry)}
  const cx=x+Math.cos(ry)*(n-1)*1.1,cz=z-Math.sin(ry)*(n-1)*1.1;
  registerBreakable(g,cx,cz,{kind:'fence',mat:'wood',hp:250,yield:6,r:n*1.1,label:'płot',collide:false});return g}
// Scatter props every POI gets: wood crates/pallets, metal barrels, brick rubble.
function crateProp(x,z,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
  box(g,0,.8,0,1.7,1.6,1.7,0xb45309);box(g,0,1.68,0,1.85,.16,1.85,0x92400e);
  box(g,0,.8,.87,1.7,.22,.06,0x7a4a2b);box(g,0,.8,-.87,1.7,.22,.06,0x7a4a2b);
  registerBreakable(g,x,z,{kind:'crate',mat:'wood',hp:150,yield:6,r:1.1,label:'skrzynia'});return g}
function barrelProp(x,z){const g=new THREE.Group();g.position.set(x,0,z);island.add(g);
  cyl(g,0,.85,0,.62,.62,1.7,0x2563eb,14);cyl(g,0,1.25,0,.66,.66,.18,0x1e3a5f,14);cyl(g,0,.45,0,.66,.66,.18,0x1e3a5f,14);
  registerBreakable(g,x,z,{kind:'barrel',mat:'metal',hp:200,yield:6,r:.8,label:'beczka'});return g}
function rubbleProp(x,z){const g=new THREE.Group();g.position.set(x,0,z);island.add(g);
  for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(rand(.45,.95),0),mat(i%2?0xb91c1c:0x9a6a55,1));
    m.position.set(rand(-1.2,1.2),rand(.3,.8),rand(-1.2,1.2));m.rotation.set(rand(0,3),rand(0,3),rand(0,3));
    m.castShadow=m.receiveShadow=true;g.add(m)}
  registerBreakable(g,x,z,{kind:'rubble',mat:'brick',hp:250,yield:7,r:1.5,label:'gruz'});return g}
// Large POI variants (docs/FORTNITE-POI-CHAPTERS.md): multi-storey tower block
// with lit windows + roof loot pad, shop unit with awning/sign, street slab.
function towerBlock(x,z,floors,w,d,c,accent){
  const g=new THREE.Group();g.position.set(x,0,z);island.add(g);
  const h=floors*3.1;box(g,0,h/2,0,w,h,d,c);
  for(let f=0;f<floors;f++)for(let i=-1;i<=1;i++){
    box(g,i*w*.3,1.7+f*3.1,d/2+.06,1.3,1.5,.12,(f+i)%3?0xbfefff:0xffe9a8);
    box(g,i*w*.3,1.7+f*3.1,-d/2-.06,1.3,1.5,.12,0xbfefff);}
  box(g,0,h+.35,0,w+1,.7,d+1,accent);box(g,0,1.6,d/2+.1,2,3.2,.2,0x3b2a1a);
  registerBreakable(g,x,z,{kind:'tower',mat:'brick',hp:floors*400,yield:9,r:Math.max(w,d)*.62,label:'wieżowiec'});
  return h;
}
function clockTower(x,z){const h=towerBlock(x,z,6,6.5,6.5,0xe7d4ff,0x7c3aed);
  const face=cyl(island,x,h-1.6,z+3.35,1.9,1.9,.25,0xffffff,24);face.rotation.x=Math.PI/2;
  box(island,x,h-1.6,z+3.55,.18,1.5,.1,0x111827);const hand=box(island,x+.55,h-1.95,z+3.55,1.2,.18,.1,0x111827);
  const spire=new THREE.Mesh(new THREE.ConeGeometry(4.6,4.5,4),mat(0xec4899));spire.position.set(x,h+2.9,z);spire.rotation.y=Math.PI/4;spire.castShadow=true;island.add(spire);return h}
function shopUnit(x,z,ry,c,accent){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
  box(g,0,2.6,0,8,5.2,6,c);box(g,0,5.6,0,8.8,.8,6.8,accent);
  box(g,0,2,3.05,5.6,3.2,.15,0xbfefff);box(g,0,4.35,3.35,7.6,.25,1.6,accent).rotation.x=.35;
  box(g,0,6.35,3.1,6.4,1.1,.3,0xffffff);ball(g,0,6.35,3.35,.45,accent);
  registerBreakable(g,x,z,{kind:'shop',mat:'brick',hp:900,yield:8,r:4.6,label:'sklep'});return g}
function street(x,z,w,d,ry=0){box(island,x,.06,z,w,.12,d,0x475569,ry);
  const n=Math.floor(Math.max(w,d)/4);for(let i=0;i<n;i++){const t=-Math.max(w,d)/2+2+i*4;
    box(island,x+(w>=d?t*Math.cos(ry):0),.14,z+(w>=d?-t*Math.sin(ry):t),w>=d?2:.35,.05,w>=d?.35:2,0xfacc15,ry)}}
function garage(x,z,ry,c){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;island.add(g);
  box(g,0,1.7,0,5.5,3.4,5,c);box(g,0,3.7,0,6.2,.5,5.7,0x64748b);box(g,0,1.5,2.55,4.2,3,.15,0x94a3b8);
  registerBreakable(g,x,z,{kind:'garage',mat:'brick',hp:700,yield:7,r:3.4,label:'garaż'});return g}
// KOPALNIA SOLI: terraced salt benches, brine pools, tunnel mouth, rails+cart, headframe.
poi('Kopalnia Soli',-104,-78,30,5,'#f9a8d4',(x,z)=>{
  for(let i=0;i<5;i++){const t=cyl(island,x,0.5+i*.85,z,26-i*3.6,27-i*3.6,1.1,i%2?0xfdf2f8:0xfbcfe8,36);t.receiveShadow=true}
  for(const [dx,dz,r] of [[-14,10,7],[13,12,5.5],[4,-16,6]]){const pool=cyl(island,x+dx,1.15,z+dz,r,r,.25,0x67e8f9,28);pool.material.roughness=.15}
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;crystal(x+Math.cos(a)*rand(10,22),z+Math.sin(a)*rand(10,22),rand(.8,1.7))}
  for(let i=0;i<7;i++){const pile=new THREE.Mesh(new THREE.ConeGeometry(rand(2,3.6),rand(2.2,3.8),18),mat(0xffffff,.95));pile.position.set(x+rand(-20,20),1.4,z+rand(-18,18));pile.castShadow=pile.receiveShadow=true;island.add(pile)}
  // tunnel mouth in salt wall + timber frame
  box(island,x,4.2,z-24,17,8.4,5,0xfdf2f8);box(island,x,3,z-21.4,7.5,6,1.2,0x1f2937);
  const arch=cyl(island,x,6,z-21.2,3.9,3.9,1,0x111827,20);arch.rotation.x=Math.PI/2;
  for(const sx of[-4.2,4.2])box(island,x+sx,3.2,z-20.8,.7,6.4,.7,0x7a4a2b);box(island,x,6.7,z-20.8,9.4,.8,.8,0x7a4a2b);
  colliders.push({x,z:z-24,r:7});
  // rails + salt cart rolling out of the mine
  for(const sx of[-.8,.8])box(island,x+sx,.35,z-8,.18,.18,26,0x64748b);
  for(let i=0;i<9;i++)box(island,x,.22,z-19+i*3,2.6,.16,.7,0x7a4a2b);
  const cart=new THREE.Group();cart.position.set(x,0,z-6);island.add(cart);
  box(cart,0,1.15,0,2.6,1.5,3.4,0x475569);const salt=new THREE.Mesh(new THREE.ConeGeometry(1.35,1.5,14),mat(0xffffff,.95));salt.position.y=2.3;cart.add(salt);
  for(const sx of[-1,1])for(const sz of[-1.25,1.25]){const w=cyl(cart,sx*.85,.45,sz,.45,.45,.22,0x111827,14);w.rotation.z=Math.PI/2}
  colliders.push({x,z:z-6,r:2});
  // headframe tower with pulley + cable
  for(const sx of[-3,3])for(const sz of[-3,3]){const leg=cyl(island,x+16+sx*.55,6,z+2+sz*.55,.28,.36,12.5,0x7a4a2b,8);leg.rotation.z=sx*.09;leg.rotation.x=-sz*.09}
  box(island,x+16,12.6,z+2,5.4,.7,5.4,0x8a5a2b);const wheel=cyl(island,x+16,11.4,z+2,1.7,1.7,.5,0x334155,20);wheel.rotation.z=Math.PI/2;
  cyl(island,x+16,6,z+2,.06,.06,11,0x111827,6);box(island,x+16,.9,z+2,2.4,1.8,2.4,0xf59e0b);
  colliders.push({x:x+16,z:z+2,r:3.4});lamp(x-8,z+18,0xf9a8d4);lamp(x+9,z+16,0xf9a8d4);lamp(x,z+24,0x67e8f9);
});
// ŁAPKOWE MIASTO large: Pleasant Park suburb (7 houses, pitch, garages, streets)
// + Tilted-style Krzywe Wieże towers and clock tower, most loot on the map.
poi('Łapkowe Miasto',-30,-28,34,8,'#f59e0b',(x,z)=>{
  street(x,z,64,7);street(x,z,7,58);
  house(x-24,z-14,.1,0xfde68a,0xb45309);house(x-13,z-15,-.08,0xfbcfe8,0x9d174d);house(x+16,z-15,.12,0xbfdbfe,0x1d4ed8);house(x+26,z-13,-.15,0xbbf7d0,0x166534);
  house(x-25,z+15,Math.PI+.1,0xfff0b8,0xd97706);house(x+24,z+16,Math.PI-.12,0xe7d4ff,0x7c3aed);house(x-8,z+24,Math.PI,0xcffafe,0x0e7490);
  garage(x-18,z-8,0,0xfca5a5);garage(x+21,z-8,0,0x93c5fd);garage(x+18,z+10,Math.PI,0xfde68a);
  // football pitch with goals (Pleasant Park pattern)
  box(island,x-16,.08,z+13,20,.16,12,0x3da653);box(island,x-16,.17,z+13,.4,.06,12,0xffffff);
  const ring=cyl(island,x-16,.18,z+13,3,3,.06,0xffffff,28);ring.material=mat(0xffffff);
  for(const gx of[-25.5,-6.5]){box(island,gx,1.5,z+10,.25,3,.25,0xffffff);box(island,gx,1.5,z+16,.25,3,.25,0xffffff);box(island,gx,3,z+13,.25,.25,6.2,0xffffff)}
  // Krzywe Wieże: 4-6 floor towers + clock tower, streets between
  towerBlock(x+8,z+12,5,9,9,0xfde68a,0xb45309);towerBlock(x+19,z+22,4,8,8,0xfbcfe8,0x9d174d);
  towerBlock(x-2,z-22,4,8.5,8.5,0xbfdbfe,0x1d4ed8);clockTower(x+7,z-21);
  cyl(island,x,2.6,z,3.4,3.8,.5,0x94a3b8,20);ball(island,x,3.6,z,1.15,0xec4899);
  for(const [dx,dz] of [[-28,0],[28,0],[0,-26],[0,26],[-14,-6],[14,6]])lamp(x+dx,z+dz);
  for(let i=0;i<8;i++)tree(x-30+i*8.5,z+(i%2?20:-20),1);
});
poi('Różowa Wieża',0,48,20,4,'#ec4899',(x,z)=>{for(let i=0;i<8;i++){const a=i/8*Math.PI*2;tree(x+Math.cos(a)*13,z+Math.sin(a)*13,1.15)}fenceRun(x-13,z+13,12,0,0xec4899);lamp(x-6,z+8,0xf9a8d4);lamp(x+6,z+8,0xf9a8d4)});
poi('Port Kontenerów',112,52,32,7,'#38bdf8',(x,z)=>{
  street(x,z+16,58,7);
  for(let i=0;i<6;i++)container(x-22+i*8.5,z-16,(i%3-1)*.12,[0x7c3aed,0x16a34a,0xdc2626,0x0ea5e9,0xf59e0b,0xec4899][i]);
  for(let i=0;i<4;i++){const cx=x-16+i*10;container(cx,z-9.5,.05,0x334155);box(island,cx,4.6,z-9.5,7,3,2.6,[0xfacc15,0x22c55e,0x38bdf8,0xf97316][i])}
  // warehouses with big doors (Dirty Docks / Seaport pattern)
  for(const [dx,c] of [[-18,0x94a3b8],[14,0xb6c2d2]]){box(island,x+dx,4.5,z+6,16,9,11,c);box(island,x+dx,9.6,z+6,17.4,1.2,12.4,0x475569);
    box(island,x+dx,3,z+11.6,7,6,.3,0x1e293b);for(let i=0;i<4;i++)box(island,x+dx-6+i*4,7.4,z+11.6,2.4,1.6,.2,0xbfefff);
    colliders.push({x:x+dx,z:z+6,r:8})}
  const crane=new THREE.Group();crane.position.set(x,0,z-2);island.add(crane);
  for(const sx of[-6,6])box(crane,sx,9,0,.8,18,.8,0xf59e0b);box(crane,0,18.4,0,17,.9,.9,0xf59e0b);
  cyl(crane,3,13.5,0,.06,.06,9,0x111827,6);box(crane,3,8.6,0,5.5,2.4,2.6,0x0ea5e9);colliders.push({x,z:z-2,r:5});
  lamp(x-26,z+10,0x7dd3fc);lamp(x+26,z+10,0x7dd3fc);lamp(x,z+22,0x7dd3fc)});
poi('Farma Kości',-96,74,26,4,'#a3e635',(x,z)=>{house(x-10,z-8,.4,0xfef3c7,0x92400e);box(island,x+11,4,z-9,10,8,9,0xb91c1c);const br=box(island,x+11,9.2,z-9,11.4,.6,10.4,0x7f1d1d);box(island,x+11,3,z-4.4,4.5,6,.3,0x451a03);colliders.push({x:x+11,z:z-9,r:6});for(let i=0;i<6;i++){box(island,x-14+i*5,.35,z+9,4.2,.5,7,i%2?0xfacc15:0x84cc16)}for(let i=0;i<8;i++)ball(island,x+rand(-15,15),.55,z+rand(2,16),.75,0xffffff,1.6,.55,.7);fenceRun(x-16,z+18,15,0);fenceRun(x-16,z-16,15,0)});
poi('Las Szyszek',-118,8,26,3,'#22c55e',(x,z)=>{for(let i=0;i<26;i++)tree(x+rand(-20,20),z+rand(-20,20),rand(.9,1.8));for(let i=0;i<10;i++)ball(island,x+rand(-18,18),.5,z+rand(-18,18),.8,0x92400e,.8,1.25,.8)});
poi('Jezioro Mgły',62,-104,30,6,'#67e8f9',(x,z)=>{
  const lake=cyl(island,x,.18,z,21,21,.35,0x38bdf8,40);lake.material.roughness=.12;
  cyl(island,x,.5,z,8,9,.8,0x65b957,26);house(x,z,0.4,0xfff7ed,0x0e7490);tree(x+6,z+5,1.4);tree(x-6,z-5,1.2);
  // pier from shore to island house (Loot Lake pattern)
  for(let i=0;i<6;i++)box(island,x,.45,z+9+i*2.4,3,.25,2.4,0x8a5a2b);
  for(const [dx,dz] of [[-17,13],[17,13],[-19,-9],[19,-9]])house(x+dx,z+dz,dx<0?.5:-.5,0xe0f2fe,0x0369a1);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ball(island,x+Math.cos(a)*22,.5,z+Math.sin(a)*22,rand(1,2),0x94a3b8)}
  lamp(x-16,z+16,0xa5f3fc);lamp(x+16,z+16,0xa5f3fc)});
poi('Zamek Kintsugi',88,-52,26,5,'#facc15',(x,z)=>{for(const [dx,dz] of [[-11,-11],[11,-11],[-11,11],[11,11]]){cyl(island,x+dx,7,z+dz,3.2,3.8,14,0xe7e5e4,12);const roof=new THREE.Mesh(new THREE.ConeGeometry(4.4,5,12),mat(0x7c3aed));roof.position.set(x+dx,16.5,z+dz);roof.castShadow=true;island.add(roof);colliders.push({x:x+dx,z:z+dz,r:3.8})}box(island,x,5,z-11,19,10,3,0xd6d3d1);box(island,x,5,z+11,19,10,3,0xd6d3d1);box(island,x-11,5,z,3,10,19,0xe7e5e4);box(island,x+11,5,z,3,10,19,0xe7e5e4);for(let i=0;i<7;i++)box(island,x-9+i*3,10.8,z-11,1.6,1.8,3.2,0xf59e0b);box(island,x,3.4,z-12.7,5,6.8,.5,0x451a03);ball(island,x,12.5,z,2,0xfacc15);colliders.push({x,z:z-11,r:6},{x,z:z+11,r:6})});
poi('Stacja Balonowa',-58,-112,24,4,'#f472b6',(x,z)=>{cyl(island,x,.6,z,13,14,1.2,0x64748b,32);for(let i=0;i<3;i++){const bx=x-11+i*11;ball(island,bx,8.5,z-6,3.6,[0xec4899,0x38bdf8,0xf59e0b][i],1,1.12,1);box(island,bx,3.6,z-6,3,2,3.6,0x8a5a2b);colliders.push({x:bx,z:z-6,r:2.4})}house(x,z+12,0,0xfbcfe8,0x9d174d);lamp(x-12,z+8,0xf9a8d4);lamp(x+12,z+8,0xf9a8d4)});
poi('Plaża Muszelek',118,-18,24,3,'#fda4af',(x,z)=>{for(let i=0;i<9;i++){const ux=x+rand(-16,16),uz=z+rand(-14,14);cyl(island,ux,1.7,uz,.09,.12,3.4,0xffffff,8);const um=new THREE.Mesh(new THREE.ConeGeometry(2.6,1.1,12),mat([0xec4899,0x38bdf8,0xf59e0b][i%3]));um.position.set(ux,3.7,uz);um.castShadow=true;island.add(um);box(island,ux+.8,.18,uz+1.6,3.4,.22,1.7,[0xfbcfe8,0xbae6fd,0xfde68a][i%3],rand(0,3))}for(let i=0;i<14;i++)ball(island,x+rand(-18,18),.3,z+rand(-16,16),.55,0xfff7ed,1.3,.5,1)});
poi('Wzgórze Jeleni',-38,112,26,4,'#fb923c',(x,z)=>{for(let i=0;i<5;i++)ball(island,x+rand(-14,14),-1.5,z+rand(-12,12),rand(8,13),0x65b957,1,.42,1);for(let i=0;i<7;i++){const dx=x+rand(-15,15),dz=z+rand(-13,13);ball(island,dx,2.1,dz,1.25,0xa9744f,1.35,.85,.8);ball(island,dx+1.7,3,dz,.62,0xb98a5e);for(const s of[-1,1]){const a=cyl(island,dx+1.7+s*.25,4.1,dz+s*.3,.05,.08,1.5,0xe8d8b0,6);a.rotation.z=-.4;a.rotation.x=s*.35}colliders.push({x:dx,z:dz,r:1.4})}for(let i=0;i<12;i++)tree(x+rand(-19,19),z+rand(-17,17),rand(.8,1.3))});
// RYNEK PAW large: Retail Row shop row + parking + market stalls.
poi('Rynek Paw',34,34,30,7,'#a78bfa',(x,z)=>{
  street(x,z+8,56,8);
  shopUnit(x-21,z-8,0,0xfbcfe8,0xec4899);shopUnit(x-10.5,z-8,0,0xbfdbfe,0x2563eb);
  shopUnit(x,z-8,0,0xfde68a,0xf59e0b);shopUnit(x+10.5,z-8,0,0xbbf7d0,0x16a34a);shopUnit(x+21,z-8,0,0xe7d4ff,0x7c3aed);
  // parking lot with paw-cars
  box(island,x,.05,z+19,44,.1,13,0x64748b);
  for(let i=0;i<7;i++)box(island,x-18+i*6,.13,z+19,.35,.05,11,0xffffff);
  metalProp(x-15,z+19,0);metalProp(x-3,z+19,.15);metalProp(x+9,z+19,-.1);metalProp(x+18,z+19,0);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2,sx=x+Math.cos(a)*14,sz=z+2+Math.sin(a)*5;
    box(island,sx,1.4,sz,4.6,2.8,3.4,[0xec4899,0x38bdf8,0xf59e0b,0x22c55e][i%4],-a);
    box(island,sx,3.4,sz,5.4,.35,4.2,0xffffff,-a);colliders.push({x:sx,z:sz,r:2.8})}
  cyl(island,x,2.2,z+2,3,3.6,.6,0x38bdf8,22);ball(island,x,4.6,z+2,1.3,0xf472b6);
  lamp(x-24,z+8,0xc4b5fd);lamp(x+24,z+8,0xc4b5fd);lamp(x,z-16,0xc4b5fd)});
poi('Elektrownia Aura',104,108,24,4,'#c084fc',(x,z)=>{for(let i=0;i<3;i++){const tx=x-12+i*12;cyl(island,tx,8,z-6,3.4,4.2,16,0xcbd5e1,18);ball(island,tx,17.2,z-6,2.2,0xa855f7);colliders.push({x:tx,z:z-6,r:4.2})}for(let i=0;i<6;i++){box(island,x-15+i*6,2.4,z+10,3.6,4.8,3,0x334155);ball(island,x-15+i*6,5.4,z+10,.8,0xe879f9)}lamp(x,z+16,0xe879f9)});
poi('Lodowa Grota',-8,-128,24,4,'#bae6fd',(x,z)=>{for(let i=0;i<16;i++)crystal(x+rand(-18,18),z+rand(-15,15),rand(1,2.1),0xe0f2fe);box(island,x,5,z-16,20,10,6,0xe0f2fe);box(island,x,3.6,z-12.6,8,7.2,1.2,0x082f49);const arch=cyl(island,x,7,z-12.4,4.2,4.2,1,0x0c4a6e,20);arch.rotation.x=Math.PI/2;colliders.push({x,z:z-16,r:7});const ice=cyl(island,x+8,.25,z+9,9,9,.4,0xa5f3fc,30);ice.material.roughness=.1});
poi('Świątynia Kości',52,118,24,4,'#fde68a',(x,z)=>{for(let i=0;i<6;i++){const px=x-12.5+i*5;cyl(island,px,5,z-8,1,1.2,10,0xfef3c7,12);cyl(island,px,5,z+8,1,1.2,10,0xfef3c7,12);colliders.push({x:px,z:z-8,r:1.2},{x:px,z:z+8,r:1.2})}box(island,x,11,z,30,1.6,20,0xf59e0b);const ped=new THREE.Mesh(new THREE.ConeGeometry(16,5,4),mat(0xb45309));ped.position.set(x,14.2,z);ped.rotation.y=Math.PI/4;ped.scale.z=.62;ped.castShadow=true;island.add(ped);ball(island,x,3.2,z,2.1,0xffffff,1.5,.8,1);lamp(x-10,z,0xfde68a);lamp(x+10,z,0xfde68a)});

poi('Paw Plaza',0,-6,22,5,'#f472b6',(x,z)=>{cyl(island,x,.5,z,12,13,1,0xe7d4ff,32);ball(island,x,5.2,z,2.6,0xec4899);cyl(island,x,2.4,z,.5,.7,4.8,0x7c3aed,12);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;lamp(x+Math.cos(a)*10,z+Math.sin(a)*10,0xf9a8d4)}colliders.push({x,z,r:2})});
poi('Wulkan Puppy',-66,42,24,4,'#f97316',(x,z)=>{const v=new THREE.Mesh(new THREE.ConeGeometry(17,15,28),mat(0x57534e,.95));v.position.set(x,7.5,z);v.castShadow=v.receiveShadow=true;island.add(v);cyl(island,x,15.2,z,4.6,5.6,1,0xf97316,24);for(let i=0;i<7;i++){const a=i/7*Math.PI*2;box(island,x+Math.cos(a)*11,3.2,z+Math.sin(a)*11,2.2,6.5,2.2,0xea580c,a)}colliders.push({x,z,r:13})});
poi('Stadion Tanks',-52,-44,24,4,'#84cc16',(x,z)=>{cyl(island,x,.45,z,16,17,.9,0x65a30d,36);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;box(island,x+Math.cos(a)*17,2.4,z+Math.sin(a)*17,7,4.8,2.4,i%2?0x365314:0x84cc16,-a)}for(const dx of[-8,8]){box(island,x+dx,1.2,z,6.5,1.6,3.4,0x4d7c0f);box(island,x+dx,2.6,z,3.4,1.4,2.8,0x365314);cyl(island,x+dx+(dx<0?4.4:-4.4),2.8,z,.28,.28,5.5,0x1a2e05,10).rotation.z=Math.PI/2;colliders.push({x:x+dx,z,r:3.6})}lamp(x-14,z-12,0xd9f99d);lamp(x+14,z+12,0xd9f99d)});
// SOLNE ŹRÓDŁA: Salty-scale suburb district. Enterable district buildings
// (interiors/stairs/roof loot via district()) around turquoise salt spring
// pools with white salt rims, fences, gardens. Original name and layout.
poi('Solne Źródła',72,66,30,7,'#2dd4bf',(x,z)=>{
  for(const [dx,dz,r] of [[-9,0,5.5],[9,1,4.6],[1,-9,3.8],[0,10,3.2]]){
    cyl(island,x+dx,.32,z+dz,r+1.1,r+1.5,.65,0xffffff,30);
    const pool=cyl(island,x+dx,.62,z+dz,r,r,.3,0x2dd4bf,30);pool.material.roughness=.12;
    crystal(x+dx+r*.8,z+dz-r*.6,.8);
  }
  house(x-15,z-13,.12,0xfef3c7,0xb45309);house(x+15,z-13,-.18,0xffe4e6,0xbe123c);
  house(x-15,z+13,-.1,0xdbeafe,0x1d4ed8);house(x+15,z+13,.2,0xdcfce7,0x15803d);
  for(const [dx,dz] of [[-22,-5],[22,-5],[-22,7],[22,7],[-6,-20],[6,20]])tree(x+dx,z+dz,rand(.95,1.35));
  fenceRun(x-22,z-18,10,0,0xffffff);fenceRun(x+3,z+18,10,0,0xffffff);
  for(const [dx,dz] of [[-7,-7],[7,-7],[-7,8],[7,8]])lamp(x+dx,z+dz,0x99f6e4);
  metalProp(x-10,z+5.2,-.08);metalProp(x+11,z-5.2,Math.PI+.1);
  for(let i=0;i<10;i++)ball(island,x+rand(-22,22),.45,z+rand(-18,18),.6,0xffffff,1.3,.5,1);
});
window.__pawPoi=POIS.map(P=>[P.name,P.x,P.z]);
// Terrain visuals: snow peaks, river ribbons, lakes, bridges, waterfall, ziplines.
const waterMat=new THREE.MeshStandardMaterial({color:0x1fb6e8,roughness:.15,metalness:.05,transparent:true,opacity:.88});
for(const M of MOUNTAINS){
 const cone=new THREE.Mesh(new THREE.ConeGeometry(M.r,M.h,26),mat(0x6b7a68,.95));
 cone.position.set(M.x,M.h/2-1.2,M.z);cone.castShadow=cone.receiveShadow=true;island.add(cone);
 const rock=new THREE.Mesh(new THREE.ConeGeometry(M.r*.62,M.h*.72,18),mat(0x7d8590,1));
 rock.position.set(M.x+3,M.h*.36-1,M.z-2);rock.rotation.y=.6;rock.castShadow=true;island.add(rock);
 const snow=new THREE.Mesh(new THREE.ConeGeometry(M.r*.34,M.h*.4,20),mat(0xffffff,.6));
 snow.position.set(M.x,M.h*.8-1.2,M.z);snow.castShadow=true;island.add(snow);
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2,px=M.x+Math.cos(a)*M.r*.58,pz=M.z+Math.sin(a)*M.r*.58;
  if(!inWater(px,pz)){const t=tree(px,pz,rand(.8,1.2));t.position.y=terrainHeight(px,pz)-.3}}
 sign(M.x,M.z,M.name,'#bae6fd');
}
for(const L of LAKES){
 const lake=new THREE.Mesh(new THREE.CircleGeometry(L.r,40),waterMat);
 lake.rotation.x=-Math.PI/2;lake.position.set(L.x,WATER_Y,L.z);island.add(lake);
 const sand=new THREE.Mesh(new THREE.RingGeometry(L.r-1.2,L.r+2.4,40),mat(0xe8d49a,1));
 sand.rotation.x=-Math.PI/2;sand.position.set(L.x,.05,L.z);island.add(sand);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;
  ball(island,L.x+Math.cos(a)*(L.r+1),.35,L.z+Math.sin(a)*(L.r+1),rand(.7,1.5),0x94a3b8)}
 if(L.name!=='Jezioro Mgły')sign(L.x,L.z,L.name,'#67e8f9');
}
for(const B of BRIDGES){
 const g=new THREE.Group();g.position.set(B.x,0,B.z);g.rotation.y=-B.ry;island.add(g);
 box(g,0,.45,0,18,.35,6.4,0x9a6a3b);
 for(let i=-4;i<=4;i++)box(g,i*2,.68,0,1.7,.14,6.2,0xb07a45);
 for(const sz of[-3,3]){box(g,0,1.5,sz,18,.22,.22,0x7a4a2b);
  for(let i=-4;i<=4;i++)box(g,i*2,1.05,sz,.2,1.1,.2,0x7a4a2b)}
}
// Waterfall off Gora Korone into Rzeka Szyszek + foam pool.
const falls=box(island,-116,9,-104,4.5,19,.5,0x7dd3fc,.7);falls.material=waterMat;falls.rotation.z=.28;
for(let i=0;i<7;i++)ball(island,-110+rand(-3,3),.4,-98+rand(-3,3),rand(.8,1.6),0xe0f7ff,1,.45,1);
function tube(a,b,r,c){const A=V3(...a),B=V3(...b),d=B.clone().sub(A),len=d.length();
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,8),mat(c,.5));
 m.position.copy(A).addScaledVector(d,.5);
 m.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());m.castShadow=true;scene.add(m);return m}
for(const Z of ZIPLINES){
 for(const end of[Z.a,Z.b]){
  const gy=terrainHeight(end[0],end[2]);
  cyl(island,end[0],(gy+end[1])/2,end[2],.32,.45,Math.max(2,end[1]-gy),0x7a4a2b,10);
  box(island,end[0],end[1]+.4,end[2],3.4,.5,.5,0xf59e0b);
  ball(island,end[0],end[1],end[2],.55,0xec4899);
  colliders.push({x:end[0],z:end[2],r:.8});
 }
 tube(Z.a,Z.b,.09,0x334155);
 sign(Z.a[0],Z.a[2],Z.name,'#fde047');
}
const splash=new THREE.Mesh(new THREE.RingGeometry(1.1,1.7,28),
 new THREE.MeshBasicMaterial({color:0xe0f7ff,transparent:true,opacity:.85,side:THREE.DoubleSide}));
splash.rotation.x=-Math.PI/2;splash.visible=false;scene.add(splash);
function nearestPOI(pos){let best=null,bd=1e9;for(const P of POIS){const d=Math.hypot(P.x-pos.x,P.z-pos.z);if(d<bd){bd=d;best=P}}return{poi:best,dist:bd}}
let currentPOI='';

// Original procedural character: puppygirl for player, deer rivals for bots.
function character(kind,dress,hair){
  // zrigowany model PawRig: kości/stawy, broń w kości wristR
  const rig=window.PawRig.create(THREE,{kind:kind==='puppy'?'puppygirl':'deer',
    dress,hair,skin:0xffd9b3,accent:0xec4899,scale:.92});
  const g=rig.group,parts=rig.parts;
  const gun=new THREE.Group();gun.position.set(0,-.12,.18);gun.rotation.x=.15;
  rig.bones.wristR.add(gun);
  box(gun,0,0,.25,.22,.28,1.05,0x273449);box(gun,0,.2,.55,.16,.16,.55,0xec4899);
  cyl(gun,0,0,.88,.09,.09,.32,0xffd166,10).rotation.x=Math.PI/2;
  parts.gun=gun;parts.rig=rig;g.userData.parts=parts;scene.add(g);return g;
}
function animateChar(g,t,speed,aiming=false){
  const p=g.userData.parts,amt=clamp(speed/7,0,1);
  const bob=amt>.04?PawRig.walk(p.bones,t,amt):PawRig.idle(p.bones,t,g.position.x);
  if(aiming)PawRig.aim(p.bones);
  g.position.y+=bob*.35*amt;
}

// Fortnite emotes: V / 💃 = wheel, model dances + music, move/fire/jump cancels.
let emoteId=null,emoteStart=0,emoteYaw=0;
function startEmote(id){emoteId=id;emoteStart=elapsed;emoteYaw=player.mesh.rotation.y;const em=window.PawEmotes?PawEmotes.byId(id):null;const dl=$('dancelabel');if(dl){dl.hidden=false;dl.textContent='💃 '+(em?em.name:id)+' 🎵';}}
function stopEmote(){if(!emoteId)return;emoteId=null;const dl=$('dancelabel');if(dl)dl.hidden=true;if(window.PawEmotes)PawEmotes.stop();
 player.mesh.scale.set(1,1,1);player.mesh.rotation.z=0;}
function toggleEmoteWheel(){if(!window.PawEmotes||player.phase!=='ground')return;
 if(PawEmotes.wheelOpen()){PawEmotes.closeWheel();return;}
 PawEmotes.wheel(id=>startEmote(id));}
window.pawverseDance=id=>{if(window.PawEmotes&&PawEmotes.play(id).ok)startEmote(id)};
// Quickbar like Fortnite: pickaxe + 5 weapon slots, rarity colours the slot,
// ammo is shared per type (light/medium/heavy/shells), reload draws from pool.
// Weapon types like Fortnite classes, original paw names + filled silhouettes:
// pompa = thick pump shotgun, SMG = compact + long mag, M4 = long rifle +
// carry handle + curved mag, sniper = longest barrel + scope + bipod,
// pistol = small L, bow = arc + arrow. Icons must read at slot size.
const WEAPONS={
 rifle:{name:'Karabin M4 Łapa',kind:'M4',dmg:22,rate:.16,mag:30,reload:1.4,spread:.05,pellets:1,range:90,color:0xec4899,ammoType:'medium',icon:'M4 30h26l5-9h9M15 30l3 10h8l-3-10M31 21l3-7h7',iconSvg:'<path fill="#fff" d="M1 22l7-3h6l2-6h8l1 6h13l9 3-1 4H28l-4 14h-7l3-14h-7l-2 8h-6l1-10-5 3z"/><rect x="41" y="21" width="7" height="2.6" fill="#fff"/><circle cx="20" cy="9" r="2.6" fill="#facc15"/>'},
 smg:{name:'SMG Mruczek',kind:'SMG',dmg:11,rate:.07,mag:36,reload:1.1,spread:.11,pellets:1,range:55,color:0x38bdf8,ammoType:'light',icon:'M8 28h24l4-7h8M17 28l2 11h7l-2-11M32 21l1-6h7',iconSvg:'<path fill="#fff" d="M8 14h20l4-4h5v7h4v7H29l-1 20h-9l1-20h-6l-2 7H6l2-9H5v-8z"/><rect x="36" y="14" width="11" height="8" rx="4" fill="#fff"/><circle cx="15" cy="18" r="2.6" fill="#38bdf8"/>'},
 scatter:{name:'Pompa Łapa',kind:'POMPA',dmg:9,rate:.85,mag:6,reload:2,spread:.16,pellets:7,range:34,color:0xf97316,ammoType:'shells',icon:'M4 26h30l6-6h6M13 26l4 11h8l-4-11M34 20l4-5',iconSvg:'<path fill="#fff" d="M2 24l9-6h25v7H24l-1 6h-9l1-6h-5l-2 9H3l2-8-3-1z"/><rect x="35" y="16" width="12" height="9" rx="2" fill="#fff"/><rect x="17" y="29" width="12" height="6" rx="3" fill="#fb923c"/><circle cx="42" cy="36" r="3" fill="#fb923c"/><circle cx="34" cy="38" r="3" fill="#facc15"/>'},
 sniper:{name:'Snajperka Długa Łapa',kind:'SNAJPERKA',dmg:78,rate:1.5,mag:5,reload:2.2,spread:.004,pellets:1,range:150,color:0xa855f7,ammoType:'heavy',icon:'M2 30h34l8-6M18 30l3 9h7l-3-9M20 18h12M26 18v6',iconSvg:'<path fill="#fff" d="M1 27l10-4h13l2-3h8l1 3h12v4H26l-2 7h-6l1-7h-8l-3 6H3l2-5-4-1z"/><circle cx="24" cy="14" r="6" fill="none" stroke="#fff" stroke-width="4"/><path stroke="#fff" stroke-width="3.4" stroke-linecap="round" d="M34 30l5 12M38 30l-1 12"/><circle cx="24" cy="14" r="2" fill="#c084fc"/>'},
 pistol:{name:'Pistolet Łapa',kind:'PISTOLET',dmg:16,rate:.28,mag:16,reload:1.2,spread:.03,pellets:1,range:65,color:0xfacc15,ammoType:'light',icon:'M10 22h24l3-6h7M16 22l3 16h9l-3-16',iconSvg:'<path fill="#fff" d="M16 14h20l3 3v7H29l2 16h-9l-3-16h-3z"/><circle cx="22" cy="20" r="2.4" fill="#facc15"/>'},
 bow:{name:'Łuk Kostny',kind:'ŁUK',dmg:55,rate:.9,mag:1,reload:1.6,spread:.006,pellets:1,range:110,color:0xfde68a,ammoType:'heavy',icon:'M14 6c12 10 12 26 0 36M14 6l24 18-24 18M20 24h20M34 18l6 6-6 6',iconSvg:'<path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M16 4c13 11 13 29 0 40"/><path stroke="#fde68a" stroke-width="2.6" d="M16 4l22 20L16 44M12 24h30"/><path fill="#fff" d="M38 17l8 7-8 7-2-7z"/>'}};
const weaponSvg=(w,size=44)=>`<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-label="${w.kind} ${w.name}">${w.iconSvg}</svg>`;
const weaponStats=w=>`${w.dmg}${w.pellets>1?'×'+w.pellets:''} dmg · ${(1/w.rate).toFixed(1)}/s · mag ${w.mag} · reload ${w.reload}s · zasięg ${w.range} · ${AMMO_TYPES[w.ammoType].label}`;
const AMMO_TYPES={light:{label:'lekka',color:'#fde047',per:24},medium:{label:'średnia',color:'#4ade80',per:20},heavy:{label:'ciężka',color:'#c084fc',per:8},shells:{label:'śrut',color:'#fb923c',per:8}};
const QUICKBAR_SLOTS=5;
const RARITY=[['Common',0x9ca3af,1],['Uncommon',0x4ade80,1.08],['Rare',0x38bdf8,1.18],['Epic',0xa855f7,1.32],['Legendary',0xf59e0b,1.5],['Mythic',0xef4444,1.75]]; // Fortnite rarity ladder
function makeWeapon(type,rarity=0){const w=WEAPONS[type];return{type,...w,rarity,rarityName:RARITY[rarity][0],color:RARITY[rarity][1],dmg:Math.round(w.dmg*RARITY[rarity][2]),ammo:w.mag}}
const reserveOf=w=>player.ammo[w.ammoType]||0;
const _save=readSave();
const _hex=(c,d)=>{const n=parseInt(String(c||'').replace('#',''),16);return Number.isFinite(n)?n:d};
const _q=new URLSearchParams(location.search);const PARTY=Math.min(4,Math.max(1,parseInt(_q.get('party'))||({solo:1,duo:2,duos:2,trio:3,trios:3,squad:4,squads:4}[_q.get('party')]||1)));const ZERO_BUILD=_q.get('build')==='0'||_q.get('build')==='zero'||_q.get('mode')==='zero';
const player={mesh:character('puppy',_hex(_save.skin,0xec4899),_hex(_save.hair,0x7c2d12)),pos:V3(-165,58,-165),velY:0,hp:100,shield:0,overshield:ZERO_BUILD?50:0,lastHurt:-99,downed:false,bleed:0,mats:{wood:30,brick:0,metal:0},mat:'wood',alive:true,phase:'bus',weapons:[makeWeapon('rifle',0)],wi:0,reloading:0,ammo:{light:72,medium:90,heavy:16,shells:16}};
const weapon=()=>player.weapons[player.wi];
const _lo=window.PawLocker?PawLocker.colors():{};const _load=window.PawLocker?PawLocker.loadout():{};
const glider=new THREE.Group();ball(glider,0,4.6,0,2.4,_hex(_lo.trail,0xec4899),1,.35,1);cyl(glider,0,3.7,0,.06,.06,1.8,0x5b341d,6);glider.visible=false;player.mesh.add(glider);
player.mesh.position.copy(player.pos); // crouching declared later (mobile HUD), no TDZ here
// Cosmetics in-scene: wrap recolors blaster, pickaxe on back, trail ribbon.
try{const _gun=player.mesh.userData.parts.gun;_gun.children.forEach(m=>{if(m.material)m.material=mat(_hex(_load.wrap?_load.wrap.color:_lo.wrap,0xec4899))});
const _pick=new THREE.Group();_pick.position.set(-.2,.1,-.5);_pick.rotation.z=.7;player.mesh.userData.parts.bones.chest.add(_pick);
cyl(_pick,0,0,0,.05,.05,1.5,_hex(_lo.banner,0xf59e0b),8);box(_pick,0,.8,0,1.1,.16,.16,_hex(_load.pickaxe?_load.pickaxe.color:_lo.trail,0x38bdf8));
ball(_pick,0,.8,0,.22,_hex(_lo.accent,0xec4899));}catch(e){}
const trailPts=[];const trailLine=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:_hex(_lo.trail,0xec4899)}));scene.add(trailLine);
const botNames=['debil','pedał','Osaka, zdrajczyni DAO, która ustawiła profilowe AI','jelen','łapa','chmura','kintsugi','aura','paw','szyszka','mgła','błysk','sarna','rogacz','śnieżka','piorun','kotka','lisica','wydra'];
const bots=[];
for(let i=0;i<19;i++){
  const a=i/19*Math.PI*2+rand(-.15,.15),r=rand(55,Math.max(60,coastR(a)-16));
  const pos=V3(Math.cos(a)*r,rand(28,44),Math.sin(a)*r);
  const mesh=character('deer',[0x2563eb,0x16a34a,0x9333ea,0xea580c,0x0891b2][i%5],0x451a03);
  mesh.position.copy(pos);
  bots.push({name:botNames[i],mesh,pos,hp:100,shield:rand(0,50),alive:true,teammate:i<PARTY-1,downed:false,bleed:0,reviveT:0,rebootCard:false,cd:rand(4,7),phase:rand(0,9),target:V3(rand(-35,35),0,rand(-35,35)),speed:rand(3.6,5.4),landed:false,heal:0,buildCd:0});
}

// Loot: chests and floor items.
const loot=[];
function chest(x,z,y=0){
  const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rand(0,3);scene.add(g);
  box(g,0,.55,0,1.7,1.1,1.15,0x8a5a2b);
  const lid=new THREE.Group();lid.position.set(0,1.1,-.6);g.add(lid);
  box(lid,0,.16,.6,1.85,.32,1.3,0xb45309);box(lid,0,.36,.6,1.5,.12,.9,0xffd166);
  box(g,0,.78,.61,.38,.48,.12,0xffd166);ball(g,0,1.65,0,.22,0xffe66d);
  // golden glow beam so chests read from afar, like Fortnite chest audio/glow cue
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.34,.5,7,10,1,true),
    new THREE.MeshBasicMaterial({color:0xfde047,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));
  beam.position.set(x,y+3.5,z);scene.add(beam);
  loot.push({mesh:g,pos:V3(x,y,z),kind:'chest',taken:false,lid,beam,openT:0});
}
function spawnWeaponLoot(w,x,z,y=0){
  const g=new THREE.Group();g.position.set(x,y+.55,z);scene.add(g);
  // Distinct floor model per type: pompa thick/short, sniper longest+scope,
  // SMG compact+mag down, pistol tiny, bow curved, M4 long+handle.
  const _wm={rifle:[.24,.3,1.9],smg:[.3,.36,1.1],scatter:[.48,.5,1.25],sniper:[.2,.26,2.6],pistol:[.26,.34,.75],bow:[.16,.16,1.7]}[w.type]||[.28,.34,1.5];
  box(g,0,0,0,_wm[0],_wm[1],_wm[2],w.color);box(g,0,.3,-.2,.2,.3,.7,0x273449);
  if(w.type==='sniper')ball(g,0,.48,-.1,.24,0x111827);
  if(w.type==='smg')box(g,0,-.42,.1,.22,.55,.3,0x273449);
  if(w.type==='scatter')box(g,0,-.32,.25,.42,.3,.6,0xfb923c);
  if(w.type==='bow'){const t=new THREE.Mesh(new THREE.TorusGeometry(.75,.07,8,20,Math.PI),mat(w.color));t.rotation.z=Math.PI/2;g.add(t)}
  ball(g,0,.85,0,.2,w.color);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.26,.4,5,10,1,true),
    new THREE.MeshBasicMaterial({color:w.color,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));
  beam.position.set(x,y+2.5,z);scene.add(beam); // rarity beam, Fortnite floor loot
  const l={mesh:g,pos:V3(x,y,z),kind:'weapon',taken:false,weapon:w,beam};loot.push(l);return l;
}
function spawnItemLoot(kind,x,z,extra={}){
  const c={ammo:0xfacc15,shield:0x38bdf8,med:0xf87171,wood:0xb07a45,brick:0xc2410c,metal:0x94a3b8}[kind];
  const y=extra.y||0;const m=box(scene,x,y+.45,z,.75,.75,.75,c,rand(0,3));
  const l={mesh:m,pos:V3(x,y,z),kind,taken:false,...extra};loot.push(l);return l;
}
for(const [lx,lz,ly] of interiorLootSpots)chest(lx,lz,ly); // interiors + roofs first
for(const P of POIS)for(let i=0;i<P.chests;i++){const a=i/P.chests*Math.PI*2+.5;chest(P.x+Math.cos(a)*P.r*.62,P.z+Math.sin(a)*P.r*.62)}chest(0,0);chest(-16,78);chest(18,-78);
for(let i=0;i<190;i++){
  const a=rand(0,Math.PI*2),r=rand(10,Math.max(20,coastR(a)-12)),x=Math.cos(a)*r,z=Math.sin(a)*r;
  const kind=['ammo','shield','med','wood','weapon','weapon'][i%6];
  if(kind==='weapon'){
    const type=['smg','scatter','sniper','rifle','pistol','bow'][i%6],rarity=Math.random()<.02?5:Math.min(4,Math.floor(Math.random()*Math.random()*5));
    spawnWeaponLoot(makeWeapon(type,rarity),x,z);continue;
  }
  if(kind==='ammo'){const at=['light','medium','heavy','shells'][i%4];spawnItemLoot('ammo',x,z,{ammoType:at,amount:AMMO_TYPES[at].per});continue}
  spawnItemLoot(kind,x,z);
}

// Storm wall.
let stormR=ISLAND_R,stormTarget=ISLAND_R,stormTimer=45;
// Fortnite storm: phases shrink to an offset next circle, dps grows per phase.
const STORM_PHASES=[{wait:45,shrink:35,dps:1},{wait:30,shrink:30,dps:2},{wait:25,shrink:25,dps:5},{wait:20,shrink:20,dps:8},{wait:18,shrink:18,dps:10},{wait:15,shrink:15,dps:15},{wait:12,shrink:12,dps:20},{wait:10,shrink:10,dps:25}];
let stormPhase=0,stormShrinking=false;const stormC={x:0,z:0},stormNextC={x:0,z:0};
const stormDps=()=>STORM_PHASES[Math.min(stormPhase,STORM_PHASES.length-1)].dps;
const inStorm=(x,z)=>Math.hypot(x-stormC.x,z-stormC.z)>stormR;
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
function cycleBuild(){const p=BUILD_MODES[(BUILD_MODES.indexOf(buildMode)+1)%BUILD_MODES.length];if(typeof setPiece==='function')setPiece(p);else buildMode=p}
const GRID=5.2,LEVEL=3.42;
const snapGrid=v=>Math.round(v/GRID)*GRID;
function buildKey(x,y,z,mode){return [Math.round(x/GRID),Math.round(y/LEVEL),Math.round(z/GRID),mode].join(':')}
function hasSupport(x,y,z){if(y<LEVEL*.5)return true; // ground support
 return builds.some(b=>Math.abs(b.y-(y-LEVEL))<1.2&&Math.hypot(b.x-x,b.z-z)<GRID*1.45)||builds.some(b=>Math.abs(b.y-y)<1.2&&Math.hypot(b.x-x,b.z-z)<GRID*1.05)}
function collapseUnsupported(){let fell=0,again=true;while(again){again=false;
 for(let i=builds.length-1;i>=0;i--){const b=builds[i];if(!hasSupport(b.x,b.y,b.z)){scene.remove(b.mesh);builds.splice(i,1);fell++;again=true}}}
 if(fell)banner('unsupported build collapsed x'+fell,900);return fell}
function placeBuild(owner,pos,yawv,mode,matName='wood'){if(ZERO_BUILD)return null;const M=MATS[matName];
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
function buildWall(){if(ZERO_BUILD)return banner('ZERO BUILD - no building, overshield!',1100);
  if(!player.alive||player.phase!=='ground')return;
  if(player.mats[player.mat]<BUILD_COST)return banner('need '+player.mat+' - harvest!',900);
  const placed=placeBuild('cwel',player.pos,yaw,buildMode,player.mat);
  if(!placed)return banner('blocked / unsupported / duplicate cell',700);
  player.mats[player.mat]-=BUILD_COST;xp(0,{build:1});beep(180,.07,'square');updateHUD();return placed;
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
  let h=terrainHeight(pos.x,pos.z);
  for(const pf of platforms){
    if(pf.gone||pf.y>player.pos.y+1.6)continue; // do not snap up through floors
    const dx=pos.x-pf.x,dz=pos.z-pf.z,c=Math.cos(pf.ry),sn=Math.sin(pf.ry);
    const lx=c*dx-sn*dz,lz=sn*dx+c*dz;
    if(Math.abs(lx)<pf.w/2&&Math.abs(lz)<pf.d/2)h=Math.max(h,pf.y);
  }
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
// Distance to the object's edge, so big buildings harvest from the wall.
function harvestDist(h){return Math.hypot(h.x-player.pos.x,h.z-player.pos.z)-Math.min(h.r||0,7)}
function nearestHarvest(){let best=null,bs=1e9;
  for(const h of harvestables)if(h.hp>0&&!h.broken){const d=harvestDist(h);
    if(d<5){const score=d+Math.min(h.r||0,7)*.8; // small props win over the building around them
      if(score<bs){bs=score;best=h}}}
  return best}
function rollWeak(h){weak={h,ang:Math.random()*Math.PI*2,y:1+Math.random()*2.2}}

// Destroy UI like Fortnite: floating damage numbers projected from the hit,
// target structure HP bar (ghost damage lag), hitmarker, mats fly to counter.
const _demoDestroy=new URLSearchParams(location.search).get('demo')==='destroy';
function screenPos(x,y,z){const v=V3(x,y,z).project(camera);return v.z>1?null:{x:(v.x*.5+.5)*innerWidth,y:(-v.y*.5+.5)*innerHeight}}
function spawnDmgNum(text,x,y,z,cls=''){const layer=$('dmgLayer');if(!layer)return null;
  const pt=screenPos(x,y,z);if(!pt)return null;
  const el=document.createElement('div');el.className='dmgnum '+cls;el.textContent=text;
  el.style.left=(pt.x+rand(-48,48))+'px';el.style.top=pt.y+'px';
  if(_demoDestroy)el.style.animationDuration='2.6s';
  layer.append(el);setTimeout(()=>el.remove(),_demoDestroy?2700:950);return el}
function showHitmark(crit=false){const el=$('hitmark');if(!el)return;
  el.className='hud show'+(crit?' crit':'');clearTimeout(el._t);
  el._t=setTimeout(()=>el.className='hud',240)}
let targetRef=null,targetUntil=0;
function setTarget(ref,label,matKey){targetRef={ref,label,matKey};targetUntil=performance.now()+2600;renderTarget(true)}
let _tLast=0,_tKey='';
function renderTarget(shake=false){const el=$('target');if(!el)return;
  const now=performance.now();if(!shake&&now-_tLast<150)return;_tLast=now;
  let t=targetRef;
  if(!t||performance.now()>targetUntil||t.ref.broken||t.ref.hp<=0){
    const h=player.phase==='ground'?nearestHarvest():null;
    t=h?{ref:h,label:h.label,matKey:h.mat}:null;targetRef=t}
  if(!t){if(_tKey){_tKey='';el.className='hud'}return}
  const hp=Math.max(0,Math.ceil(t.ref.hp)),max=t.ref.maxHp||hp,pct=max?hp/max*100:0;
  const key=t.label+'|'+hp+'|'+max;if(!shake&&key===_tKey)return;_tKey=key;
  el.className='hud show'+(pct<=30?' low':'')+(shake?' shake':'');
  const m=BREAKABLE_MATS[t.matKey];
  $('tname').textContent=(m?m.icon+' ':'')+t.label+(m?' · '+m.label:'');
  $('thp').textContent=hp+' / '+max+' HP';
  $('tfill').style.width=pct+'%';$('tghost').style.width=pct+'%'}
function flyMat(matKey,gain,x,y,z){if(gain<=0)return;
  const pt=screenPos(x,y,z),counter=document.querySelector('#mats span[data-mat="'+matKey+'"]');
  setTimeout(()=>{const c=document.querySelector('#mats span[data-mat="'+matKey+'"]');
    if(c){c.classList.remove('pulse');void c.offsetWidth;c.classList.add('pulse')}},_demoDestroy?1500:600)
  if(!pt||!counter||!counter.animate)return;
  const r=counter.getBoundingClientRect(),el=document.createElement('div');
  el.className='flymat';el.textContent=BREAKABLE_MATS[matKey].icon;
  el.style.left=pt.x+'px';el.style.top=pt.y+'px';document.body.append(el);
  el.animate([{transform:'translate(-50%,-50%) scale(1.3)',opacity:1},
    {transform:'translate('+(r.left+r.width/2-pt.x)+'px,'+(r.top+r.height/2-pt.y)+'px) scale(.6)',opacity:.35}],
    {duration:_demoDestroy?1600:650,easing:'cubic-bezier(.3,.7,.4,1)'}).onfinish=()=>el.remove()}
function damageBreakable(h,dmg,harvestIt=false,crit=false){
  if(h.broken||h.hp<=0)return 0;
  h.hp-=dmg;h.shake=1;spawnDebris(h,crit?16:9);
  const hy=1.6+Math.min(h.r||0,4)*.55;
  spawnDmgNum('-'+Math.round(dmg)+(crit?' ◎':''),h.x,hy,h.z,crit?'crit':'');
  showHitmark(crit);setTarget(h,h.label,h.mat);
  let gain=0;
  if(harvestIt){gain=Math.min(MAT_CAP-player.mats[h.mat],h.yield*(crit?2:1));player.mats[h.mat]+=gain}
  if(h.hp<=0){
    breakObject(h);
    if(harvestIt){const bonus=Math.min(MAT_CAP-player.mats[h.mat],10);player.mats[h.mat]+=bonus;gain+=bonus}
    spawnDmgNum('💥 ZNISZCZONY',h.x,hy+.7,h.z,'big');
    banner('💥 '+h.label+' +'+gain+' '+BREAKABLE_MATS[h.mat].icon,900);
    if(weak.h===h)weak.h=null;
  }else if(harvestIt){rollWeak(h)}
  if(harvestIt&&gain>0){spawnDmgNum('+'+gain+' '+BREAKABLE_MATS[h.mat].icon,h.x,hy+1.1,h.z,'mat mat-'+h.mat);
    flyMat(h.mat,gain,h.x,hy,h.z)}
  return gain;
}
function harvest(crit=false){
  if(over||!player.alive||player.phase!=='ground')return;
  const best=crit&&weak.h&&weak.h.hp>0?weak.h:nearestHarvest();
  if(!best)return banner('podejdź do drzewa, domu, skrzyni albo auta',650);
  const gain=damageBreakable(best,crit?100:50,true,crit); // pickaxe 50 world, weak point x2
  beep(crit?880:120,.08,'square');
  xp(crit?2:1,{harvest:gain,weak:crit?1:0});updateHUD();
}
function updateWeak(){
  const el=$('weak');if(!el)return;
  const h=player.phase==='ground'?nearestHarvest():null;
  if(!h){el.style.display='none';weak.h=null;return}
  if(weak.h!==h)rollWeak(h);
  const wr=Math.min(1.1+(h.r||0)*.18,3.2);
  const v=V3(h.x+Math.cos(weak.ang)*wr,weak.y,h.z+Math.sin(weak.ang)*wr).project(camera);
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
const keys={};let yaw=Math.PI,pitch=.16,aiming=false,firing=false,crouching=false,sprintLock=false,building=false,placeCd=0; // Fortnite Mobile HUD state
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;const k=e.key.toLowerCase();
  if(e.code==='Space'){if(player.phase==='bus')drop();else firing=true;e.preventDefault()}
  if(k==='b')toggleBuildMode();if(k==='f')cycleBuild();if(k==='e'&&!tryPickup())editBuild();if(k==='g')repairBuild();if(k==='h')harvest();if(k==='x')cycleMat();
  if(k==='c')toggleCrouch();if(k==='z')useZipline();if(k==='v')toggleEmoteWheel();if(k==='q')swapWeapon();if(k==='r')reload();if(k==='t')interact();if(['1','2','3','4','5'].includes(k))setWeapon(+k-1)});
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
// Fortnite build mode: build button toggles, pieces replace the weapon
// quickbar, FIRE places the selected piece (turbo-build hold).
function toggleBuildMode(force){if(ZERO_BUILD)return banner('Zero Build',700);building=force!==undefined?force:!building;document.body.classList.toggle('building',building);$('build').classList.toggle('on',building);banner(building?'tryb budowania: '+buildMode:'tryb walki',700)}
hold('build',()=>toggleBuildMode());
hold('edit',()=>editBuild());hold('repair',()=>repairBuild());const _ed=$('editDone');if(_ed)_ed.onclick=closeEdit;const _er=$('editReset');if(_er)_er.onclick=resetEdit;const weakEl=$('weak');if(weakEl)weakEl.addEventListener('pointerdown',e=>{e.preventDefault();harvest(true)});const _eb=$('emote');if(_eb)_eb.addEventListener('pointerdown',e=>{e.preventDefault();toggleEmoteWheel()});let turboPick=null;hold('pick',()=>{harvest();turboPick=setInterval(()=>harvest(),320)},()=>clearInterval(turboPick));
hold('jump',()=>jump());const _zip=$('zip');if(_zip)hold('zip',()=>useZipline());
function toggleCrouch(){crouching=!crouching;$('crouch').classList.toggle('on',crouching);banner(crouching?'crouch':'stand',500)}
hold('crouch',()=>toggleCrouch());hold('reload',()=>reload());const _ib=$('interact');if(_ib)hold('interact',()=>interact());
// Sprint: push joystick to the edge (ml>.92), no sprint button.
// Build piece bar + weapon slots, tap like Fortnite Mobile inventory.
function setPiece(p){buildMode=p;document.querySelectorAll('#pieces button').forEach(b=>b.classList.toggle('on',b.dataset.piece===p));banner('build: '+p,500)}
document.querySelectorAll('#pieces button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();setPiece(b.dataset.piece)}));
function renderSlots(){
 const hex=c=>'#'+c.toString(16).padStart(6,'0');
 const pick=`<button data-pick="1" class="pick" title="kilof - harvest"><svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M8 14c10-8 22-8 32 0M24 10v18M18 42l6-14 6 14"/></svg><small>kilof</small></button>`;
 let slots='';
 for(let i=0;i<QUICKBAR_SLOTS;i++){const w=player.weapons[i];
  slots+=w?`<button data-slot="${i}" class="${i===player.wi?'on':''}" title="${w.rarityName} ${w.name} - ${weaponStats(w)}" style="background:linear-gradient(160deg,${hex(w.color)}e6,#101828d9 78%)">${weaponSvg(w,40)}<small>${w.kind} ${w.ammo}/${reserveOf(w)}</small></button>`
   :`<button disabled class="empty"><small>${i+1} pusty</small></button>`}
 $('slots').innerHTML=pick+slots;
 document.querySelectorAll('#slots button[data-slot]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();setWeapon(+b.dataset.slot)}));
 const pb=document.querySelector('#slots button[data-pick]');if(pb)pb.addEventListener('pointerdown',e=>{e.preventDefault();harvest()});}
// Landscape only gameplay: fullscreen + orientation lock on user gesture.
async function lockLandscape(){try{await document.documentElement.requestFullscreen()}catch(e){}try{await screen.orientation.lock('landscape')}catch(e){}}
if(ZERO_BUILD)document.body.classList.add('zero');if(new URLSearchParams(location.search).has('buildmode'))toggleBuildMode(true);
const _fs=$('fs');if(_fs)_fs.addEventListener('click',lockLandscape);
addEventListener('pointerdown',()=>{if(matchMedia('(pointer:coarse)').matches)lockLandscape()},{once:true});

let vy=0,grounded=true;
function jump(){stopEmote();
  if(player.phase==='bus')return drop();
  if(zipRide){zipRide=null;vy=6.5;grounded=false;banner('zeskok z zipline!',700);return}
  if(swimming&&player.alive){vy=9.2;grounded=false;swimming=false;beep(520,.12);return} // dolphin leap
  if(player.alive&&grounded){vy=8.8;grounded=false;
    // Mantle assist: jumping beside a build/house edge pops you up onto it.
    const near=builds.some(b=>Math.hypot(b.x-player.pos.x,b.z-player.pos.z)<4);
    if(near)vy=11;
  }
}
function drop(){if(player.phase!=='bus')return;player.phase='fall';vy=-2;banner('GLIDE! steer with joystick',1400);beep(660,.15)}
function setWeapon(i){if(player.weapons[i]){player.wi=i;player.reloading=0;updateHUD();banner(weapon().rarityName+' '+weapon().name,700)}}
function swapWeapon(){if(player.weapons.length>1)setWeapon((player.wi+1)%player.weapons.length)}
function reload(){const w=weapon();if(player.reloading>0||w.ammo>=w.mag||reserveOf(w)<=0)return;player.reloading=w.reload;banner('przeładowanie '+AMMO_TYPES[w.ammoType].label+'...',w.reload*1000)}
addEventListener('keydown',e=>{if(e.key==='Shift')keys.shift=true;if(e.key.toLowerCase()==='e'&&!pickupTarget())toggleVehicle()});addEventListener('keyup',e=>{if(e.key==='Shift')keys.shift=false});

function banner(text,ms=1600){$('banner').textContent=text;clearTimeout(banner.t);banner.t=setTimeout(()=>$('banner').textContent='',ms)}
function feed(text){
  const d=document.createElement('div');d.textContent=text;$('feed').prepend(d);
  while($('feed').children.length>3)$('feed').lastChild.remove();
  setTimeout(()=>d.remove(),5200);
}

// Compass strip like Fortnite: cardinal + degree ticks, heading from yaw.
// North is -z on the paw island (minimap N up), east is +x.
const COMPASS_PX=2.2;
(function buildCompass(){const strip=$('compassStrip');if(!strip)return;const names={0:'N',45:'NE',90:'E',135:'SE',180:'S',225:'SW',270:'W',315:'NW'};
 let h='';for(let d=-180;d<=540;d+=15){const n=((d%360)+360)%360;const x=(d+180)*COMPASS_PX;
  h+=names[n]?`<span class="card" style="left:${x}px">${names[n]}</span>`:(n%45===0?`<span style="left:${x}px">${n}</span>`:`<span class="tick" style="left:${x}px"></span>`)}
 strip.innerHTML=h})();
function headingDeg(){return ((Math.atan2(Math.sin(yaw),-Math.cos(yaw))*180/Math.PI)+360)%360}
function updateCompass(){const c=$('compass'),strip=$('compassStrip');if(!c||!strip)return;
 strip.style.transform=`translateX(${c.clientWidth/2-(headingDeg()+180)*COMPASS_PX}px)`}
function aliveCount(){return bots.filter(b=>b.alive).length+(player.alive?1:0)}
function updateHUD(){
  const sq=$('squad');if(sq)sq.innerHTML=bots.filter(b=>b.teammate).map(b=>`<div class="mate${b.downed?' down':''}">${b.downed?'⏳':''}${b.name}<i style="width:${clamp(b.shield,0,100)}%"></i><b style="width:${clamp(b.hp,0,100)}%"></b></div>`).join('');
  $('alive').textContent=`👥${aliveCount()} ☠${eliminations}`;
  $('storm').textContent=player.phase==='bus'?'⬇':`⛈${stormShrinking?'↓':''} ${Math.max(0,Math.ceil(stormTimer))}s`;
  $('storm').title=`storm phase ${stormPhase+1}, ${Math.round(stormR)}m, ${stormDps()} dps`;
  const w=weapon();$('weapon').title=`${w.rarityName} ${w.name} · ${AMMO_TYPES[w.ammoType].label}`;$('weapon').innerHTML=player.reloading>0?'↻':`<span style="color:#${w.color.toString(16).padStart(6,'0')}">${w.ammo}</span><small>/ ${reserveOf(w)}</small>`;
  document.querySelector('#hp i').style.width=clamp(player.hp,0,100)+'%';
  document.querySelector('#shield i').style.width=clamp(player.shield,0,100)+'%';
  if(typeof renderSlots==='function')renderSlots();$('stats').textContent=`❤${Math.ceil(player.hp)} 🛡${Math.ceil(player.shield)}${ZERO_BUILD?' +'+Math.ceil(player.overshield):''}${player.downed?' ⏳'+Math.ceil(player.bleed):''}`;document.body.classList.toggle('lowammo',w.ammo<w.mag&&w.reserve>0&&player.reloading<=0);document.body.classList.toggle('nearzip',!!nearZipline(player.pos)||!!zipRide);const me=$('mats');if(me){me.title='tap: material';me.onclick=()=>cycleMat();me.innerHTML=`<span data-mat="wood" class="${player.mat==='wood'?'on':''}" title="wood">🪵${player.mats.wood}</span><span data-mat="brick" class="${player.mat==='brick'?'on':''}" title="brick">🧱${player.mats.brick}</span><span data-mat="metal" class="${player.mat==='metal'?'on':''}" title="metal">🔩${player.mats.metal}</span>`;}}
let eliminations=0,over=false;
function showEnd(win,place){
  if(place<=5)xp(win?100:25,{top5:1});
  $('endTitle').textContent=win?'VICTORY ROYALE PAW!':'#'+place+' ELIMINATED';
  $('endStats').textContent=`${eliminations} eliminations · ${Math.round(elapsed)}s survived`;
  setTimeout(()=>$('end').style.display='grid',win?600:1200);beep(win?880:220,.4)}
function xp(n,stats){
  if(!_q.has('demo'))awardProgress('br',n,{stats});
}
function damagePlayer(n,from){
  if(!player.alive||over||player.downed)return;
  player.lastHurt=elapsed;
  const ov=Math.min(player.overshield,n);player.overshield-=ov;n-=ov;
  const absorbed=Math.min(player.shield,n);player.shield-=absorbed;player.hp-=n-absorbed;
  banner(ov>0?'overshield hit':player.shield>0?'shield hit':'hit!',450);
  if(player.hp<=0){player.hp=0;
    if(bots.some(b=>b.teammate&&b.alive&&!b.downed)){ // DBNO: crawl, bleed out, teammate revives
      player.downed=true;player.bleed=45;player.mesh.rotation.z=.9;banner('DOWNED! teammate reviving...',2500);feed('cwel is downed');
    }else{player.alive=false;over=true;feed(`${from} eliminated cwel`);showEnd(false,1+bots.filter(b=>b.alive&&!b.teammate).length)}}
  updateHUD();
}
// Teammate DBNO / revive / reboot card + reboot van (Fortnite squad loop).
function downTeammate(b,by){if(b.downed||!b.alive)return;b.downed=true;b.bleed=45;b.hp=0;b.mesh.rotation.z=.9;feed(`${b.name} is downed`);banner(b.name+' DOWNED - revive!',1800)}
function reviveBot(b){b.downed=false;b.hp=30;b.shield=0;b.mesh.rotation.z=0;b.reviveT=0;feed(b.name+' revived');banner(b.name+' revived +30 HP',1400);xp(10)}
const rebootVans=[];
function spawnRebootVans(){for(const P of POIS.slice(0,6)){const g=new THREE.Group();const x=P.x+P.r*.8,z=P.z;g.position.set(x,terrainHeight(x,z),z);scene.add(g);
 box(g,0,1.6,0,5.4,2.6,2.6,0x2563eb);box(g,0,3.4,0,4.6,1,2.2,0x93c5fd);ball(g,0,4.6,0,.7,0x38bdf8);
 for(const sx of[-1.8,1.8])for(const sz of[-1.25,1.25]){const w=cyl(g,sx,.55,sz,.55,.55,.3,0x111827,12);w.rotation.x=Math.PI/2}
 rebootVans.push({mesh:g,pos:V3(x,0,z),name:P.name})}}
// Drivable paw-cars (Fortnite vehicles): enter, drive fast, fuel, exit.
const vehicles=[];let driving=null;
function spawnVehicles(){const spots=POIS.slice(1,7);spots.forEach((P,i)=>{const g=new THREE.Group();const x=P.x+8,z=P.z+6;g.position.set(x,terrainHeight(x,z),z);scene.add(g);
 const c=[0xec4899,0x38bdf8,0xf59e0b,0x4ade80,0xa855f7,0xef4444][i%6];
 box(g,0,.8,0,2.1,.9,4.2,c);box(g,0,1.55,-.2,1.8,.8,2.1,0x1e293b);ball(g,0,1.1,2.15,.32,0xffe66d);
 for(const sx of[-.95,.95])for(const sz of[-1.45,1.45]){const w=cyl(g,sx,.45,sz,.45,.45,.32,0x111827,14);w.rotation.z=Math.PI/2}
 vehicles.push({mesh:g,pos:V3(x,0,z),yaw:rand(0,6.28),fuel:100,speed:0})})}
function toggleVehicle(){if(driving){driving.speed=0;player.pos.x+=2.6;driving=null;banner('exited vehicle',800);return}
 const v=vehicles.find(v=>Math.hypot(v.pos.x-player.pos.x,v.pos.z-player.pos.z)<5);
 if(v){if(v.fuel<=0)return banner('no fuel!',900);driving=v;banner('DRIVING - joystick/WASD, E exit',1600);beep(180,.15,'sawtooth')}}
function eliminate(bot,by='cwel'){
  if(!bot.alive)return;if(bot.teammate&&!bot.downed)return downTeammate(bot,by);bot.alive=false;bot.mesh.rotation.z=Math.PI/2;bot.mesh.position.y=.45;
  feed(`${by} eliminated ${bot.name}`);
  if(by==='cwel'){eliminations++;xp(15);banner(`eliminated ${bot.name}!`,1100)}
  if(!over&&!bots.some(b=>b.alive&&!b.teammate)&&player.alive&&player.phase==='ground'){over=true;showEnd(true,1);if(window.PawEmotes&&PawEmotes.play('victory-howl',{force:true}).ok)startEmote('victory-howl')}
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
    for(const b of bots){if(!b.alive||!b.landed||b.teammate)continue;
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
    // World breakables block shots and take structure damage (no mats from guns).
    let hitBreak=null,hitBreakD=1e9;
    for(const h of harvestables){if(h.broken||h.hp<=0)continue;
      const d=Math.hypot(h.x-origin.x,h.z-origin.z);
      if(d>w.range||d>hitBreakD)continue;
      const to=V3(h.x-origin.x,0,h.z-origin.z).normalize();
      if(dir.angleTo(to)<clamp(Math.atan2(Math.min(h.r||1,7),Math.max(d,1)),.05,.4)){hitBreak=h;hitBreakD=d}}
    if(hitBreak&&(!hitBuild||hitBreakD<Math.hypot(hitBuild.x-origin.x,hitBuild.z-origin.z))&&(!best||hitBreakD<origin.distanceTo(best.pos))){
      end=V3(hitBreak.x,origin.y,hitBreak.z);damageBreakable(hitBreak,w.dmg,false);
    }
    else if(hitBuild){end=V3(hitBuild.x,origin.y,hitBuild.z);hitBuild.hp-=w.dmg;
      spawnDmgNum('-'+w.dmg,hitBuild.x,2.4,hitBuild.z,'');showHitmark(false);
      setTarget(hitBuild,hitBuild.mode+' · '+(BREAKABLE_MATS[hitBuild.mat]?.label||hitBuild.mat),hitBuild.mat);
      if(hitBuild.hp<=0){spawnDmgNum('💥 ZNISZCZONY',hitBuild.x,3.1,hitBuild.z,'big');scene.remove(hitBuild.mesh);builds.splice(builds.indexOf(hitBuild),1);banner('build broken!',600);collapseUnsupported()}}
    else if(best){
      end=best.pos.clone().add(V3(rand(-.25,.25),rand(1.5,2.35),rand(-.25,.25)));
      const dist=origin.distanceTo(best.pos);
      const falloff=clamp(1-Math.max(0,dist-25)/90,.45,1);
      const dmg=Math.round(w.dmg*falloff);
      const absorbed=Math.min(best.shield,dmg);best.shield-=absorbed;best.hp-=dmg-absorbed;
      $('cross').classList.add('hit');setTimeout(()=>$('cross').classList.remove('hit'),90);
      spawnDmgNum('-'+dmg,best.pos.x,2.9,best.pos.z,best.hp<=0?'elim':absorbed>=dmg?'shield':'');showHitmark(best.hp<=0);
      beep(980,.05);
      // Shot bots build cover and strafe harder.
      if(best.alive&&best.buildCd<=0){placeBuild(best.name,best.pos,Math.atan2(player.pos.x-best.pos.x,player.pos.z-best.pos.z),'wall');best.buildCd=6}
      if(best.hp<=0)banner('elimination!',700);
      if(best.hp<=0)eliminate(best);
    }
    tracer(origin.clone().add(V3(Math.cos(yaw)*.55,.05,-Math.sin(yaw)*.55)),end,w.color);
  }
  if(w.ammo===0)reload();
  updateHUD();
}

function collide(pos,r=.75){
  const d=Math.hypot(pos.x,pos.z),lim=coastR(Math.atan2(pos.z,pos.x))+12;if(d>lim){pos.x*=lim/d;pos.z*=lim/d} // coast swim margin
  for(const c of[...colliders.filter(c=>!c.gone),...builds.filter(b=>b.mode==='wall')]){
    const dx=pos.x-c.x,dz=pos.z-c.z,dist=Math.hypot(dx,dz),min=c.r+r;
    if(dist>0&&dist<min){pos.x=c.x+dx/dist*min;pos.z=c.z+dz/dist*min}
  }
}

const dpSafe=b=>Math.hypot(b.pos.x-player.pos.x,b.pos.z-player.pos.z);
function giveWeapon(w){
  if(player.weapons.length<QUICKBAR_SLOTS){player.weapons.push(w);player.wi=player.weapons.length-1}
  else{const old=player.weapons[player.wi];player.weapons[player.wi]=w;
    spawnWeaponLoot(old,player.pos.x+Math.sin(yaw+2.4)*2.2,player.pos.z+Math.cos(yaw+2.4)*2.2,Math.max(0,player.pos.y)); // swap drops old gun, Fortnite style
    banner('wymiana: stara na ziemię ('+old.name+')',1100)}
  player.reloading=0;beep(740,.1);updateHUD();
}
// Chests open with interact (T / OTWÓRZ button), not by walking over:
// lid flips, rarity weapon + ammo + heal spill out as floor loot.
function nearestLoot(maxD=4.2){let best=null,bd=maxD;
 for(const l of loot){if(l.taken)continue;const d=Math.hypot(l.pos.x-player.pos.x,l.pos.z-player.pos.z);
  if(d<bd&&Math.abs(player.pos.y-l.pos.y)<3.4){bd=d;best=l}}return best}
let searching=null; // chest search progress (tap-to-search, ~0.45s)
function openChest(l){
  searching=null;
  l.taken=true;l.openT=.0001;if(l.beam)l.beam.visible=false;beep(880,.16,'triangle');
  const types=['rifle','smg','scatter','sniper','pistol','bow'];
  const w=makeWeapon(types[Math.floor(Math.random()*types.length)],1+Math.floor(Math.random()*4));
  const a=rand(0,Math.PI*2);
  spawnWeaponLoot(w,l.pos.x+Math.cos(a)*1.8,l.pos.z+Math.sin(a)*1.8,l.pos.y);
  spawnItemLoot('ammo',l.pos.x+Math.cos(a+2.1)*1.8,l.pos.z+Math.sin(a+2.1)*1.8,{ammoType:w.ammoType,amount:AMMO_TYPES[w.ammoType].per*2});
  spawnItemLoot(Math.random()<.5?'med':'shield',l.pos.x+Math.cos(a+4.2)*1.8,l.pos.z+Math.sin(a+4.2)*1.8,{y:l.pos.y});
  spawnItemLoot(['wood','brick','metal'][Math.floor(Math.random()*3)],l.pos.x+Math.cos(a+5.4)*1.8,l.pos.z+Math.sin(a+5.4)*1.8,{y:l.pos.y,amount:30});
  banner('SKRZYNKA OTWARTA!',1400);pickupToast('skrzynka: '+w.rarityName+' '+w.name,'#f59e0b');feed('otwarto skrzynkę');xp(5);updateHUD();renderPickupCard();
}
function interact(){tryPickup()}
// ---- Pickup prompt + auto-collect (Fortnite parity, original paw loot) ----
// Ammo/materials auto-collect on walk-over: fly to player + toast.
// Weapon (full quickbar), shield, med, chest, supply drop: prompt card
// with rarity name, T/E on desktop, tap the card on phone. Chest search
// takes ~0.45s with a progress bar, then loot spills (openChest).
const AUTO_LOOT=new Set(['ammo','wood','brick','metal']);
const _ring=new THREE.Mesh(new THREE.TorusGeometry(1.15,.07,8,32),
  new THREE.MeshBasicMaterial({color:0xfde047,transparent:true,opacity:.9}));
_ring.rotation.x=Math.PI/2;_ring.visible=false;scene.add(_ring);
function pickupToast(text,color='#fde047'){
  const boxEl=$('pickups');if(!boxEl)return;
  const d=document.createElement('div');d.textContent=text;d.style.borderColor=color;
  boxEl.appendChild(d);while(boxEl.children.length>4)boxEl.firstChild.remove();
  setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),350)},2200);
}
function nearestSupply(){if(player.phase!=='ground'||!player.alive)return null;
  return supplyDrops.find(d=>!d.opened&&d.landed&&Math.hypot(d.pos.x-player.pos.x,d.pos.z-player.pos.z)<4.2)||null}
function pickupTarget(){
  if(player.phase!=='ground'||!player.alive||driving)return null;
  let best=null,bd=4.2;
  for(const l of loot){if(l.taken||AUTO_LOOT.has(l.kind))continue;
    if(l.kind==='weapon'&&player.weapons.length<QUICKBAR_SLOTS)continue; // auto-pickup, free slot
    if(Math.abs(player.pos.y-l.pos.y)>3.4)continue;
    const d=Math.hypot(l.pos.x-player.pos.x,l.pos.z-player.pos.z);
    if(d<bd){bd=d;best=l}}
  const sd=nearestSupply();
  if(sd&&(!best||Math.hypot(sd.pos.x-player.pos.x,sd.pos.z-player.pos.z)<bd))return{kind:'supply',drop:sd,pos:sd.pos};
  return best;
}
function collectItem(l){
  l.taken=true;l.mesh.visible=false;if(l.beam)l.beam.visible=false;xp(2);
  if(l.kind==='ammo'){player.ammo[l.ammoType]+=l.amount;
    pickupToast('+'+l.amount+' amunicji '+AMMO_TYPES[l.ammoType].label,AMMO_TYPES[l.ammoType].color);beep(660,.07)}
  else if(AUTO_LOOT.has(l.kind)){const amt=l.amount||50,got=Math.min(amt,MAT_CAP-player.mats[l.kind]);
    player.mats[l.kind]+=got;
    pickupToast('+'+got+' '+({wood:'drewna',brick:'cegły',metal:'metalu'}[l.kind]),'#fde047');beep(520,.07)}
  else if(l.kind==='shield'){const got=Math.min(40,100-player.shield);player.shield+=got;
    pickupToast('+'+Math.round(got)+' tarczy','#38bdf8');beep(740,.1)}
  else if(l.kind==='med'){const got=Math.min(40,100-player.hp);player.hp+=got;
    pickupToast('+'+Math.round(got)+' HP','#f87171');beep(740,.1)}
  else if(l.kind==='weapon'){giveWeapon(l.weapon);
    pickupToast(l.weapon.rarityName+' '+l.weapon.name,'#'+l.weapon.color.toString(16).padStart(6,'0'))}
  updateHUD();renderPickupCard();
}
function openSupply(d){
  d.opened=true;d.mesh.visible=false;d.beam.visible=false;
  const w=makeWeapon(['sniper','rifle','scatter'][Math.floor(Math.random()*3)],4);
  spawnWeaponLoot(w,d.pos.x+1.6,d.pos.z+1);
  spawnItemLoot('ammo',d.pos.x-1.6,d.pos.z+1,{ammoType:w.ammoType,amount:AMMO_TYPES[w.ammoType].per*3});
  for(const m of['wood','brick','metal'])spawnItemLoot(m,d.pos.x+rand(-2,2),d.pos.z-1.6,{amount:60});
  spawnItemLoot('shield',d.pos.x,d.pos.z+2.2);
  banner('SUPPLY DROP: legendary + mats + shield',1700);feed('supply drop otwarty');xp(20);beep(880,.15);
  updateHUD();renderPickupCard();
}
function tryPickup(){
  const t=pickupTarget();if(!t)return false;
  if(t.kind==='supply'){openSupply(t.drop);return true}
  if(t.kind==='chest'){if(!searching)searching={l:t,started:performance.now()};return true}
  if(t.kind==='shield'&&player.shield>=100){banner('TARCZA MAX',800);return true}
  if(t.kind==='med'&&player.hp>=100){banner('HP MAX',800);return true}
  collectItem(t);return true;
}
function pickupCardData(){
  const t=pickupTarget();if(!t)return null;
  if(t.kind==='supply')return{t,icon:'🎈',title:'Supply Drop',sub:'legendarny loot',color:'#a855f7',action:'OTWÓRZ'};
  if(t.kind==='weapon')return{t,icon:weaponSvg(t.weapon,46),title:t.weapon.rarityName+' '+t.weapon.name,
    sub:weaponStats(t.weapon)+' · zamieni: '+weapon().name,
    color:'#'+t.weapon.color.toString(16).padStart(6,'0'),action:'PODNIEŚ'};
  if(t.kind==='chest')return{t,icon:'🧰',title:'Skrzynka',
    sub:searching&&searching.l===t?'otwieranie…':'broń + amunicja + materiał + leczenie',
    color:'#f59e0b',action:'OTWÓRZ'};
  const shield=t.kind==='shield',max=shield?player.shield>=100:player.hp>=100;
  return{t,icon:shield?'🛡️':'❤️',title:(shield?'Tarcza':'Apteczka')+' +40',
    sub:max?'MAX - nie potrzebujesz':'użyj od razu',color:shield?'#38bdf8':'#f87171',
    action:max?'MAX':'PODNIEŚ'};
}
function renderPickupCard(){
  const card=$('pickup');if(!card)return;
  const d=pickupCardData();
  if(!d){card.style.display='none';_ring.visible=false;return}
  card.style.display='flex';card.style.borderColor=d.color;
  if(String(d.icon).startsWith('<svg'))$('pickupIcon').innerHTML=d.icon;else $('pickupIcon').textContent=d.icon;
  $('pickupTitle').textContent=d.title;$('pickupTitle').style.color=d.color;
  $('pickupSub').textContent=d.sub;
  $('pickupBtn').textContent='T / TAP '+d.action;
  $('pickupBar').style.width=(searching?Math.min(100,(performance.now()-searching.started)/4.5):0)+'%';
  _ring.visible=true;_ring.position.set(d.t.pos.x,(d.t.pos.y||0)+.18,d.t.pos.z);
  _ring.material.color.set(d.color);
}
const _pc=$('pickup');if(_pc)_pc.addEventListener('pointerdown',e=>{e.preventDefault();tryPickup()});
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
function updateVehicles(dt){for(const v of vehicles){v.mesh.position.set(v.pos.x,terrainHeight(v.pos.x,v.pos.z),v.pos.z);v.mesh.rotation.y=v.yaw}
 if(!driving)return;const v=driving;
 const fwd=((keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y),turn=((keys.a||keys.arrowleft?1:0)-(keys.d||keys.arrowright?1:0)-joy.x);
 v.speed+=((fwd*24)-v.speed)*Math.min(1,dt*1.6);v.yaw+=turn*dt*1.5*Math.sign(v.speed||1)*Math.min(1,Math.abs(v.speed)/8);
 v.fuel=Math.max(0,v.fuel-Math.abs(v.speed)*dt*.12);if(v.fuel<=0){banner('out of fuel!',1000);toggleVehicle();return}
 v.pos.x+=Math.sin(v.yaw)*v.speed*dt;v.pos.z+=Math.cos(v.yaw)*v.speed*dt;collide(v.pos,1.6);
 player.pos.set(v.pos.x,terrainHeight(v.pos.x,v.pos.z)+1.1,v.pos.z);player.mesh.rotation.y=v.yaw;yaw=v.yaw;
 if(Math.abs(v.speed)>14)for(const b of bots)if(b.alive&&!b.teammate&&Math.hypot(b.pos.x-v.pos.x,b.pos.z-v.pos.z)<2.6){b.hp-=40;banner('vehicle hit '+b.name,700);if(b.hp<=0)eliminate(b)}}
function updateSupplyDrops(dt){
  supplyTimer-=dt;
  if(supplyTimer<=0&&player.phase==='ground'&&!over){spawnSupplyDrop();supplyTimer=75}
  for(const d of supplyDrops){
    if(d.opened)continue;
    if(!d.landed){d.pos.y-=dt*5.2;d.mesh.position.copy(d.pos);d.mesh.rotation.y+=dt*.7;
      if(d.pos.y<=1){d.pos.y=1;d.mesh.position.copy(d.pos);d.landed=true;feed('supply drop landed');beep(220,.15)}}
    else{
      d.mesh.rotation.y+=dt*.5; // opens via pickup prompt, not walk-over
    }
  }
}
let last=performance.now(),elapsed=0;
const _emq=new URLSearchParams(location.search).get('emote');if(_emq)setTimeout(()=>{player.phase='ground';player.pos.set(0,0,10);yaw=0;camera.position.set(0,5.8,19);window.pawverseDance(_emq)},800);
if(_q.get('demo')==='weapons'){player.phase='ground';player.pos.set(0,0,14);yaw=Math.PI;
 player.weapons=[makeWeapon('rifle',2),makeWeapon('scatter',4),makeWeapon('smg',1),makeWeapon('sniper',3),makeWeapon('pistol',4)];player.wi=1;
 chest(0,4);spawnWeaponLoot(makeWeapon('bow',5),2,11);spawnItemLoot('ammo',4,7,{ammoType:'shells',amount:16});
 setTimeout(()=>banner('M4 · POMPA · SMG · SNAJPERKA · PISTOLET · ŁUK na ziemi',2600),400)}
banner((_load.glider?_load.glider.name.toUpperCase():'PAW BALLOON')+'! tap JUMP to drop',3000);feed('20 fighters on the balloon');$('prompt').textContent='⬆ ⬇';updateHUD();
function frame(now){
  function updatePrompt(){
  if(player.phase!=='ground')return;
  const l=loot.find(x=>!x.taken&&Math.hypot(x.pos.x-player.pos.x,x.pos.z-player.pos.z)<4);
  const h=nearestHarvest();const sd=supplyDrops.find(d=>!d.opened&&d.landed&&Math.hypot(d.pos.x-player.pos.x,d.pos.z-player.pos.z)<7);
  const near=nearestPOI(player.pos);const poiName=near.dist<near.poi.r?near.poi.name:'';
  if(poiName&&poiName!==currentPOI){currentPOI=poiName;banner(poiName.toUpperCase(),1800);feed('entered '+poiName)}else if(!poiName)currentPOI='';
  const ib=$('interact');if(ib)ib.style.display='none'; // pickup card replaces the old button
  $('prompt').textContent=driving?'🚗 '+Math.round(Math.abs(driving.speed))+' ⛽'+Math.round(driving.fuel):vehicles.some(v=>Math.hypot(v.pos.x-player.pos.x,v.pos.z-player.pos.z)<5)?'🚗 E':bots.some(b=>b.teammate&&b.downed)?'➕':bots.some(b=>b.rebootCard)?'🪪→🚐':zipRide?'🪂 ⬆':swimming?'🏊 ⬆':nearZipline(player.pos)?'🪂 Z':sd?'🎈':l?(l.kind==='weapon'?'🔫':l.kind==='chest'?'🧰':l.kind==='shield'?'🛡':l.kind==='med'?'❤':l.kind==='ammo'?'•':'🪵'):h?('⛏ '+BREAKABLE_MATS[h.mat].icon+' '+Math.ceil(h.hp)+'/'+h.maxHp+' ◎×2'):'';
  $('prompt').style.display=$('prompt').textContent?'':'none';
}
// Detailed map like Fortnite: zoomed minimap around player, full map with
// grid coordinates, roads between POIs, building footprints, biome tints,
// rivers, storm + next circle shading, bus route, chest/supply markers,
// POI icons + name pills, compass. Original paw island data only.
const POI_ICON={'Kopalnia Soli':'🧂','Łapkowe Miasto':'🏙️','Różowa Wieża':'🗼','Port Kontenerów':'⚓','Farma Kości':'🦴','Las Szyszek':'🌲','Jezioro Mgły':'🌫️','Zamek Kintsugi':'🏰','Stacja Balonowa':'🎈','Plaża Muszelek':'🐚','Wzgórze Jeleni':'🦌','Rynek Paw':'🛍️','Elektrownia Aura':'⚡','Lodowa Grota':'❄️','Świątynia Kości':'⛩️','Paw Plaza':'🐾','Wulkan Puppy':'🌋','Stadion Tanks':'🏟️'};
const MAP_ROADS=[[0,15],[15,1],[1,11],[11,3],[3,12],[15,5],[5,0],[15,7],[7,2],[2,9],[15,10],[10,4],[4,13],[15,6],[6,8],[8,14],[15,16],[16,17],[1,7],[11,16]];
function drawMap(){
  const c=$('map'),x=c.getContext('2d'),S=c.width,big=c.classList.contains('big');
  // minimap zooms to ~150m around player like Fortnite; big map = whole island
  const view=big?500:170,k=S/view,cx=big?0:player.pos.x,cz=big?0:player.pos.z;
  const X=wx=>S/2+(wx-cx)*k,Y=wz=>S/2+(wz-cz)*k;
  x.clearRect(0,0,S,S);
  const sea=x.createLinearGradient(0,0,0,S);sea.addColorStop(0,'#1fb6d9');sea.addColorStop(1,'#0b6ea8');
  x.fillStyle=sea;x.fillRect(0,0,S,S);
  x.strokeStyle='#ffffff22';x.lineWidth=1;
  for(let i=0;i<7;i++){x.beginPath();x.moveTo(0,(i*57+((elapsed*9)%57)));x.lineTo(S,(i*57+((elapsed*9)%57))-24);x.stroke()}
  const coastPath=sc=>{x.beginPath();COAST_PTS.forEach(([px,pz],i)=>i?x.lineTo(X(px*sc),Y(pz*sc)):x.moveTo(X(px*sc),Y(pz*sc)));x.closePath()};
  x.fillStyle='#ecd9a0';coastPath(1.09);x.fill();
  x.fillStyle='#4da653';coastPath(1);x.fill();
  coastPath(1);x.save();x.clip();
  for(const[,bx,bz,rx,rz,col]of BIOMES){x.fillStyle='#'+col.toString(16).padStart(6,'0');x.beginPath();x.ellipse(X(bx),Y(bz),rx*k,rz*k,0,0,7);x.fill()}
  // contour shading rings for hills
  x.strokeStyle='#2f7d3a55';x.lineWidth=2;
  for(const[hx,hz,hr]of[[-70,-30,34],[70,-70,30],[40,70,36],[-40,80,28],[100,20,24],[-110,40,26]]){
    for(let r=hr;r>8;r-=9){x.beginPath();x.ellipse(X(hx),Y(hz),r*k,r*.72*k,.4,0,7);x.stroke()}}
  // rivers with sandy banks
  for(const river of RIVERS){for(const[w,col]of[[7,'#ecd9a0'],[4.5,'#2ea8dd']]){x.strokeStyle=col;x.lineWidth=Math.max(1.5,w*k);x.lineJoin='round';x.beginPath();
    river.forEach(([px,pz],i)=>i?x.lineTo(X(px),Y(pz)):x.moveTo(X(px),Y(pz)));x.stroke()}}
  // roads connecting POIs: casing + asphalt + dashed centre line
  for(const[a,b]of MAP_ROADS){const A=POIS[a],B=POIS[b];if(!A||!B)continue;
    const mx=(A.x+B.x)/2+(B.z-A.z)*.14,mz=(A.z+B.z)/2-(B.x-A.x)*.14;
    for(const[w,col,dash]of[[7,'#8a7a55',[]],[4.6,'#5b6470',[]],[1.4,'#facc15',[7,7]]]){
      x.strokeStyle=col;x.lineWidth=Math.max(1,w*k);x.setLineDash(dash);x.beginPath();
      x.moveTo(X(A.x),Y(A.z));x.quadraticCurveTo(X(mx),Y(mz),X(B.x),Y(B.z));x.stroke()}x.setLineDash([])}
  // POI urban footprint + deterministic building blocks (map detail)
  POIS.forEach((P,pi)=>{
    x.fillStyle='#d8cfb8aa';x.beginPath();x.ellipse(X(P.x),Y(P.z),P.r*.72*k,P.r*.58*k,pi,0,7);x.fill();
    let seed=pi*997+13;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
    const n=big?16:9;
    for(let i=0;i<n;i++){const a=rnd()*6.28,d=rnd()*P.r*.52,bx=P.x+Math.cos(a)*d,bz=P.z+Math.sin(a)*d*.8;
      x.save();x.translate(X(bx),Y(bz));x.rotate(rnd()*3.14);
      x.fillStyle=['#e7d4ff','#f6d7a8','#bfe3ff','#ffc7d6','#d9f2c2'][i%5];
      x.strokeStyle='#10182866';x.lineWidth=1;
      const bw=(4+rnd()*6)*k,bh=(3+rnd()*5)*k;x.fillRect(-bw/2,-bh/2,bw,bh);x.strokeRect(-bw/2,-bh/2,bw,bh);x.restore()}
  });
  // trees speckle in forest biome
  x.fillStyle='#1e5c2e';let ts=42;const trnd=()=>{ts=(ts*1103515245+12345)%2147483648;return ts/2147483648};
  for(let i=0;i<(big?130:50);i++){const a=trnd()*6.28,d=20+trnd()*185,tx=Math.cos(a)*d,tz=Math.sin(a)*d;
    if(!onLand(tx,tz,8))continue;x.beginPath();x.arc(X(tx),Y(tz),Math.max(1.6,2.6*k),0,7);x.fill()}
  x.restore();
  // grid coordinates like Fortnite (A-H / 1-8) on full map
  if(big){x.strokeStyle='#ffffff33';x.lineWidth=1;x.fillStyle='#fff';x.font='900 15px system-ui';x.textAlign='center';
    for(let i=0;i<=8;i++){const gx=-224+i*56;x.beginPath();x.moveTo(X(gx),0);x.lineTo(X(gx),S);x.stroke();
      x.beginPath();x.moveTo(0,Y(gx));x.lineTo(S,Y(gx));x.stroke();
      if(i<8){x.strokeStyle='#101828';x.lineWidth=3;x.strokeText('ABCDEFGH'[i],X(gx+28),20);x.fillText('ABCDEFGH'[i],X(gx+28),20);
        x.strokeText(String(i+1),16,Y(gx+28)+5);x.fillText(String(i+1),16,Y(gx+28)+5);x.strokeStyle='#ffffff33';x.lineWidth=1}}}
  // bus route dashed
  x.strokeStyle='#ffffffaa';x.lineWidth=2.5;x.setLineDash([9,8]);x.beginPath();
  x.moveTo(X(-215),Y(-215));x.lineTo(X(215),Y(215));x.stroke();x.setLineDash([]);
  // storm: purple shade outside current circle + white next circle
  x.beginPath();x.rect(0,0,S,S);x.arc(X(stormC.x),Y(stormC.z),stormR*k,0,7,true);
  x.fillStyle='#7c3aed66';x.fill('evenodd');
  x.strokeStyle='#c084fc';x.lineWidth=4;x.beginPath();x.arc(X(stormC.x),Y(stormC.z),stormR*k,0,7);x.stroke();
  if(stormTarget<stormR-1){x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(X(stormNextC.x),Y(stormNextC.z),stormTarget*k,0,7);x.stroke()}
  // chests + supply drops
  for(const l of loot)if(!l.taken&&l.kind==='chest'){x.fillStyle='#f59e0b';x.strokeStyle='#78350f';x.lineWidth=1.2;
    const px=X(l.pos.x),py=Y(l.pos.z);x.fillRect(px-4,py-3,8,6);x.strokeRect(px-4,py-3,8,6)}
  for(const d of supplyDrops)if(!d.opened){const px=X(d.pos.x),py=Y(d.pos.z);
    x.fillStyle='#38bdf8';x.beginPath();x.arc(px,py,9,0,7);x.fill();x.strokeStyle='#fde047';x.lineWidth=3;x.stroke();
    x.font='12px system-ui';x.textAlign='center';x.fillText('🎈',px,py+4)}
  // POI icons + name pills (all on big map, nearby on minimap)
  x.textAlign='center';
  POIS.forEach((P,pi2)=>{const px=X(P.x),py=Y(P.z);
    if(px<-70||px>S+70||py<-40||py>S+40)return;
    const near=Math.hypot(P.x-player.pos.x,P.z-player.pos.z)<95;
    x.fillStyle=P.color;x.beginPath();x.arc(px,py,big?10:10,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2.5;x.stroke();
    x.font=(big?12:13)+'px system-ui';x.fillText(POI_ICON[P.name]||'🐾',px,py+(big?4:5));
    if(big){const label=P.name.toUpperCase();x.font='900 '+(big?10.5:11)+'px system-ui';const ly=py+((big&&pi2%2)?24:-(big?30:30));
      const w=x.measureText(label).width+12;x.fillStyle='#101828d9';
      x.beginPath();x.roundRect(px-w/2,ly,w,big?17:18,8);x.fill();
      x.strokeStyle=P.color;x.lineWidth=1.6;x.stroke();x.fillStyle='#fff';x.fillText(label,px,ly+(big?12.5:13))}});
  // player arrow with view cone
  const px=X(player.pos.x),py=Y(player.pos.z),ang=Math.atan2(Math.cos(yaw),Math.sin(yaw));
  x.fillStyle='#ffffff33';x.beginPath();x.moveTo(px,py);
  x.arc(px,py,44,ang-.42,ang+.42);x.closePath();x.fill();
  x.save();x.translate(px,py);x.rotate(ang);
  x.fillStyle='#fff';x.strokeStyle='#ec4899';x.lineWidth=3;x.beginPath();
  x.moveTo(13,0);x.lineTo(-9,-8);x.lineTo(-4,0);x.lineTo(-9,8);x.closePath();x.fill();x.stroke();x.restore();
  // compass + scale + storm timer chip
  x.fillStyle='#101828d9';x.beginPath();x.roundRect(S/2-34,8,68,26,13);x.fill();
  x.fillStyle='#fff';x.font='900 14px system-ui';x.textAlign='center';
  x.fillText('🧭 N',S/2,26);
  x.fillStyle='#101828d9';x.beginPath();x.roundRect(8,S-34,150,26,13);x.fill();
  x.fillStyle='#e9d5ff';x.textAlign='left';
  x.fillText('⛈️ '+Math.round(stormR)+'m · '+Math.max(0,Math.ceil(stormTimer))+'s',16,S-16);
  x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(S-58,S-18);x.lineTo(S-58+50*k,S-18);x.stroke();
  x.fillStyle='#fff';x.textAlign='center';x.font='900 11px system-ui';x.fillText('50m',S-58+25*k,S-24);
}
// Full map like Fortnite: M key or tap minimap toggles big island view.
const toggleMap=()=>$('map').classList.toggle('big');$('map').addEventListener('pointerdown',toggleMap);
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='m')toggleMap()});
const _mq=new URLSearchParams(location.search);if(_mq.get('map')==='1')$('map').classList.add('big');if(_mq.get('demo')==='br'||_mq.get('map')){player.phase='ground';player.pos.set(-58,0,-18);yaw=.8;bus.visible=false;drawMap()}
requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-last)/1000);last=now;elapsed+=dt;shotCd-=dt;
  if(player.reloading>0){player.reloading-=dt;if(player.reloading<=0){const w=weapon(),take=Math.min(w.mag-w.ammo,reserveOf(w));w.ammo+=take;player.ammo[w.ammoType]-=take;updateHUD()}}
  // Balloon flies a diagonal route; player rides, then glides down steering.
  if(player.phase==='bus'){
    player.pos.x+=dt*9;player.pos.z+=dt*9;
    if(player.pos.x>168){player.pos.x=-168;player.pos.z=-168}
    bus.position.copy(player.pos).add(V3(0,2,0));bus.rotation.y=Math.PI/4;
    player.mesh.position.copy(player.pos);if(!emoteId)player.mesh.scale.set(1,crouching?.68:1,1);player.mesh.rotation.y=yaw;
  }
  // Storm phases.
  stormTimer-=dt;
  if(stormTimer<=0&&stormTarget>18){const ph=STORM_PHASES[Math.min(stormPhase,STORM_PHASES.length-1)];
    if(!stormShrinking){stormShrinking=true;stormTarget=Math.max(18,stormR*.62);
      const a=rand(0,Math.PI*2),off=rand(0,(stormR-stormTarget)*.8); // next circle offset inside current
      stormNextC.x=stormC.x+Math.cos(a)*off;stormNextC.z=stormC.z+Math.sin(a)*off;
      stormTimer=ph.shrink;banner('STORM SHRINKING ph'+(stormPhase+1)+' · '+ph.dps+'dps',1700);feed('storm is shrinking')}
    else{stormShrinking=false;stormPhase++;stormTimer=STORM_PHASES[Math.min(stormPhase,STORM_PHASES.length-1)].wait;banner('storm phase '+(stormPhase+1),1200)}}
  stormR+=(stormTarget-stormR)*Math.min(1,dt*.12);
  stormC.x+=(stormNextC.x-stormC.x)*Math.min(1,dt*.12);stormC.z+=(stormNextC.z-stormC.z)*Math.min(1,dt*.12);
  storm.scale.set(stormR,1,stormR);storm.position.x=stormC.x;storm.position.z=stormC.z;
  if(player.alive&&player.phase==='ground'&&inStorm(player.pos.x,player.pos.z))damagePlayer(dt*stormDps(),'storm');
  // Zero Build overshield regen after 5s without damage.
  if(ZERO_BUILD&&player.alive&&elapsed-player.lastHurt>5)player.overshield=clamp(player.overshield+dt*10,0,50);
  // DBNO bleedout + teammate revive run.
  if(player.downed){player.bleed-=dt;const t=bots.find(b=>b.teammate&&b.alive&&!b.downed);
    if(t){t.target.copy(player.pos);if(Math.hypot(t.pos.x-player.pos.x,t.pos.z-player.pos.z)<3.4){t.reviveT+=dt;banner('reviving... '+Math.ceil(4-t.reviveT),300);
      if(t.reviveT>=4){player.downed=false;player.hp=30;player.mesh.rotation.z=0;t.reviveT=0;banner('REVIVED +30 HP',1600);feed(t.name+' revived cwel')}}}
    if(player.bleed<=0){player.downed=false;player.alive=false;over=true;showEnd(false,1+bots.filter(b=>b.alive&&!b.teammate).length)}}
  for(const b of bots){if(!b.teammate||!b.alive)continue;
    if(b.downed){b.bleed-=dt;
      if(Math.hypot(player.pos.x-b.pos.x,player.pos.z-b.pos.z)<3.4&&player.alive&&!player.downed){b.reviveT+=dt;banner('reviving '+b.name+'... '+Math.ceil(4-b.reviveT),300);if(b.reviveT>=4)reviveBot(b)}
      if(b.bleed<=0&&b.downed){b.downed=false;b.alive=false;b.rebootCard=true;b.mesh.visible=false;feed(b.name+' reboot card dropped');banner('REBOOT CARD: '+b.name+' - take to a blue van',2400)}}
    else if(b.rebootCard){const van=rebootVans.find(v=>Math.hypot(v.pos.x-player.pos.x,v.pos.z-player.pos.z)<6);
      if(van){b.rebootCard=false;b.alive=true;b.hp=50;b.shield=50;b.mesh.visible=true;b.mesh.rotation.z=0;b.pos.set(van.pos.x,26,van.pos.z);b.landed=false;feed(b.name+' rebooted at '+van.name);banner(b.name+' REBOOTED!',1800);xp(20)}}}
  updateVehicles(dt);

  // Player movement relative to camera. Joystick up (joy.y<0) moves forward.
  let mx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;
  let mz=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y;
  const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const sprint=(keys.shift||sprintLock||ml>.92)&&!crouching&&!aiming;
  swimming=player.alive&&player.phase==='ground'&&grounded&&!zipRide&&inWater(player.pos.x,player.pos.z)&&terrainHeight(player.pos.x,player.pos.z)<-.35;
  const speed=driving?0:player.downed?1.6:!player.alive||player.phase==='bus'||zipRide?0:player.phase==='fall'?16:swimming?(sprint?6.9:4.7):(crouching?2.8:aiming?4.2:sprint?9.5:6.4);
  const forward=V3(Math.sin(yaw),0,Math.cos(yaw)),right=V3(-forward.z,0,forward.x) /* screen right, was inverted */;
  const move=forward.multiplyScalar(mz).add(right.multiplyScalar(mx));
  if(player.alive&&ml>.05){
    player.pos.addScaledVector(move,speed*dt);collide(player.pos);
    player.mesh.rotation.y=Math.atan2(move.x,move.z);
  }else if(aiming||firing)player.mesh.rotation.y=yaw;
  if(zipRide){
    zipRide.t+=dt*17/zipRide.len;
    const t=Math.min(1,zipRide.t);
    player.pos.lerpVectors(zipRide.A,zipRide.B,t);
    player.pos.y-=Math.sin(t*Math.PI)*2.2+1.6; // sag + hang below cable
    const dir=zipRide.B.clone().sub(zipRide.A);
    player.mesh.rotation.y=Math.atan2(dir.x,dir.z);
    if(t>=1){player.pos.y=groundHeight(player.pos);zipRide=null;grounded=true;vy=0;banner('zipline: lądowanie!',900)}
  }else if(player.phase==='fall'){
    vy=Math.max(vy-14*dt,-11); // glider sink, steerable
    player.pos.y+=vy*dt;
    const gh0=groundHeight(player.pos);
    if(player.pos.y<=gh0){player.pos.y=gh0;player.phase='ground';grounded=true;vy=0;
      banner('LANDED! loot fast',1400);$('prompt').textContent='';feed('cwel landed');beep(520,.12)}
  }else if(!grounded||player.phase==='ground'){
    const gh=groundHeight(player.pos);
    if(!grounded){player.pos.y+=vy*dt;vy-=24*dt;
      if(player.pos.y<=gh){player.pos.y=gh;vy=0;grounded=true}}
    else if(swimming){const wy=(!onLand(player.pos.x,player.pos.z,-4)?-.45:WATER_Y)-.95;
      player.pos.y+=(wy+Math.sin(elapsed*3.2)*.14-player.pos.y)*Math.min(1,dt*6)}
    else player.pos.y+=(gh-player.pos.y)*Math.min(1,dt*14); // walk up mountains/ramps/floors
  }
  player.mesh.position.copy(player.pos);if(!emoteId)player.mesh.scale.set(1,crouching?.68:1,1);glider.visible=player.phase==='fall';
  if(player.phase==='ground'&&ml>.05){trailPts.push(player.pos.clone().add(V3(0,.4,0)));if(trailPts.length>42)trailPts.shift();trailLine.geometry.setFromPoints(trailPts)}
  if(ml>.05||firing||aiming)stopEmote();
  if(emoteId&&window.PawEmotes&&player.phase==='ground'&&player.alive){
    const p=PawEmotes.apply3D(player.mesh.userData.parts,PawEmotes.pose(emoteId,elapsed-emoteStart));
    player.mesh.position.y=player.pos.y+p.bob;player.mesh.scale.set(1,p.squash,1);
    player.mesh.rotation.z=p.lean;
    if(p.spin)player.mesh.rotation.y=emoteYaw+p.spin;
    if(elapsed-emoteStart>40)stopEmote();
  }else animateChar(player.mesh,elapsed,ml*speed,aiming||firing);
  splash.visible=swimming;
  if(swimming){splash.position.set(player.pos.x,(!onLand(player.pos.x,player.pos.z,-4)?-.4:WATER_Y+.06),player.pos.z);
   const sc=1+Math.sin(elapsed*6)*.22;splash.scale.set(sc,sc,1)}
  if(firing){if(building){if(elapsed>placeCd){placeCd=elapsed+.18;buildWall()}}else shoot()}

  // Bots seek zone/loot, strafe in fights, shoot with readable tracers.
  for(const b of bots){
    if(!b.alive)continue;
    b.buildCd-=dt;
    if(!b.landed){b.pos.y-=dt*7;b.mesh.position.copy(b.pos);
      const bgh=terrainHeight(b.pos.x,b.pos.z);
      if(b.pos.y<=bgh){b.pos.y=bgh;b.landed=true}continue}
    if(b.hp<35&&dpSafe(b)>26){b.heal+=dt;if(b.heal>2){b.hp=clamp(b.hp+25,0,100);b.heal=0}}
    const toPlayer=player.pos.clone().sub(b.pos);toPlayer.y=0;const dp=toPlayer.length();
    const outside=inStorm(b.pos.x,b.pos.z);
    let dest=b.downed?b.pos:b.teammate?(dp>7?player.pos:b.pos):outside?V3(stormNextC.x+rand(-8,8),0,stormNextC.z+rand(-8,8)):(dp<34?player.pos:b.target);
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
    b.pos.y=terrainHeight(b.pos.x,b.pos.z);b.mesh.position.copy(b.pos);animateChar(b.mesh,elapsed+b.phase,b.speed,dp<38);
    if(inStorm(b.pos.x,b.pos.z)&&!b.downed){b.hp-=dt*stormDps();if(b.hp<=0)eliminate(b,'storm')}
    b.cd-=dt;
    if(!b.teammate&&!b.downed&&player.alive&&dp<38&&b.cd<=0){
      b.cd=rand(1.15,2.1);
      const blocked=builds.some(w=>w.mode==='wall'&&Math.hypot(w.x-player.pos.x,w.z-player.pos.z)<3.4);
      const hit=!blocked&&player.phase==='ground'&&Math.random()<clamp((dp<16?.5:.3)-(sprint?.14:0)-(aiming?0:.05),.08,.6);
      tracer(b.pos.clone().add(V3(0,2,0)),player.pos.clone().add(V3(hit?0:rand(-2,2),rand(1.2,2.4),hit?0:rand(-2,2))),0xff8fa3);
      if(hit)damagePlayer(rand(5,10),b.name);
    }
    // Bot-vs-bot only when actually close: tracers, damage, no fake far elims.
    if(Math.random()<dt*.5){
      const foe=bots.find(x=>x.alive&&x.landed&&x!==b&&x.teammate!==b.teammate&&!x.downed&&Math.hypot(x.pos.x-b.pos.x,x.pos.z-b.pos.z)<26);
      if(foe&&Math.random()<.55){tracer(b.pos.clone().add(V3(0,2,0)),foe.pos.clone().add(V3(0,1.9,0)),0xffd166);
        const ab=Math.min(foe.shield,14);foe.shield-=ab;foe.hp-=14-ab;
        if(foe.hp<=0)eliminate(foe,b.name)}
    }
  }

  // Loot: auto-collect ammo/materials (fly + toast), prompt for the rest.
  for(const l of loot){
    if(l.kind==='chest'&&l.openT>0&&l.openT<1){l.openT=Math.min(1,l.openT+dt*2.4);if(l.lid)l.lid.rotation.x=-1.9*l.openT}
    if(l.taken)continue;if(l.kind!=='chest')l.mesh.rotation.y+=dt*1.4;
    if(l.fly){l.fly+=dt*3.2;const t=Math.min(1,l.fly);
      l.mesh.position.lerpVectors(l.flyFrom,V3(player.pos.x,player.pos.y+1.4,player.pos.z),t);
      l.mesh.scale.setScalar(1-t*.7);if(t>=1)collectItem(l);continue}
    const near=player.alive&&player.phase==='ground'
      &&Math.hypot(l.pos.x-player.pos.x,l.pos.z-player.pos.z)<2.6
      &&Math.abs(player.pos.y-l.pos.y)<3.2;
    if(!near)continue;
    if(AUTO_LOOT.has(l.kind)){
      if(l.kind!=='ammo'&&player.mats[l.kind]>=MAT_CAP)continue; // full stack stays
      l.fly=.01;l.flyFrom=l.mesh.position.clone();
    }else if(l.kind==='weapon'&&player.weapons.length<QUICKBAR_SLOTS){
      collectItem(l); // auto-pickup weapons into a free slot
    }
    // chest/weapon-full/shield/med wait for the prompt (T / tap card)
  }
  if(searching){
    if(searching.l.taken||Math.hypot(searching.l.pos.x-player.pos.x,searching.l.pos.z-player.pos.z)>4.6)searching=null;
    else if(performance.now()-searching.started>=450)openChest(searching.l);
  }
  if(_ring.visible){const rs=1+Math.sin(elapsed*6)*.12;_ring.scale.set(rs,rs,1)}
  renderPickupCard();
  updateSupplyDrops(dt);
  for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;
    if(f.vy!==undefined){f.vy-=16*dt;f.mesh.position.x+=f.vx*dt;f.mesh.position.y=Math.max(.15,f.mesh.position.y+f.vy*dt);
      f.mesh.position.z+=f.vz*dt;f.mesh.rotation.x+=f.spin*dt;f.mesh.rotation.z+=f.spin*.7*dt}
    if(f.life<=0){scene.remove(f.mesh);fx.splice(i,1)}}
  for(const h of harvestables)if(h.shake>0&&!h.broken){h.shake=Math.max(0,h.shake-dt*5);
    h.mesh.rotation.z=h.baseRotZ+Math.sin(elapsed*46)*.035*h.shake}

  // Third-person camera, closer while aiming.
  const dist=window.__demoCamDist||(player.phase==='bus'?27:player.phase==='fall'?16:emoteId?7.5:aiming?6:9),height=window.__demoCamH||(player.phase==='bus'?9:player.phase==='fall'?6:emoteId?2.4:aiming?2.8:3.6);
  const camTarget=player.pos.clone().add(V3(0,2.2,0));
  // Emote camera swings to the FRONT (like Fortnite) so the skin's face
  // and dance are visible, gently orbiting; normal play stays behind.
  const camYaw=emoteId?emoteYaw+Math.PI+Math.sin((elapsed-emoteStart)*.7)*.55:yaw;
  const camPos=camTarget.clone().add(V3(-Math.sin(camYaw)*Math.cos(pitch)*dist,height+Math.sin(pitch)*dist,-Math.cos(camYaw)*Math.cos(pitch)*dist));
  camera.position.lerp(camPos,.18);camera.lookAt(emoteId?camTarget:camTarget.clone().add(V3(Math.sin(yaw)*8,0,Math.cos(yaw)*8)));
  sun.position.set(player.pos.x+45,70,player.pos.z+25);sun.target.position.copy(player.pos);sun.target.updateMatrixWorld();
  if(Math.floor(elapsed*4)!==Math.floor((elapsed-dt)*4)){updateHUD();drawMap();updatePrompt()}
  for(const b of builds)if(b.buildT<b.buildDur){b.buildT+=dt;const f=clamp(b.buildT/b.buildDur,0,1);b.hp=Math.max(b.hp,b.maxHp*(.25+.75*f));b.mesh.scale.y=.25+.75*f}
  updateWeak();renderTarget();updateCompass();renderer.render(scene,camera);
}
requestAnimationFrame(frame);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<innerHeight?70:58;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
// Playtest demo: ?demo=br lands player with roof+wall+supply drop visible.
if(new URLSearchParams(location.search).get('demo')==='br'){
  player.phase='ground';player.pos.set(-140,0,-46);yaw=Math.PI;player.mats={wood:200,brick:200,metal:200};
  placeBuild('cwel',V3(-145,0,-58),0,'roof','brick');placeBuild('cwel',V3(-136,0,-58),0,'wall','wood');
  const w=builds[1];w.hp=w.maxHp*.4;w.tiles[4]=false;w.tiles[7]=false;applyEdit(w);builds.forEach(b=>{b.buildT=b.buildDur;b.mesh.scale.y=1;b.hp=Math.max(b.hp,b.maxHp*.4)});builds[0].hp=builds[0].maxHp;
  const sd=spawnSupplyDrop(-140,-70);sd.pos.y=11;sd.mesh.position.copy(sd.pos);bus.visible=false;banner('KOPALNIA SOLI',3000);$('prompt').textContent='BUILD hold=turbo · PICK hold=harvest';updateHUD();
}
// Playtest demos: ?demo=poi&name=Miasto lands at a POI, ?demo=interior inside a building.
const _demo=new URLSearchParams(location.search).get('demo');
if(_demo==='poi'||_demo==='interior'){
  bus.visible=false;player.phase='ground';player.mats={wood:200,brick:200,metal:200};
  if(_demo==='interior'){
    const b=districtBuildingList[3]||districtBuildingList[0];
    const [dx,dz]=_l2w(b.x,b.z,b.ry,-2,-b.d/2+3);
    player.pos.set(dx,0,dz);yaw=b.ry;window.__demoCamDist=2.4;window.__demoCamH=1.1;banner('WNĘTRZE BUDYNKU',3000);
  }else{
    const q=(new URLSearchParams(location.search).get('name')||'Miasto').toLowerCase();
    const P=POIS.find(p=>p.name.toLowerCase().includes(q))||POIS[1];
    player.pos.set(P.x,0,P.z+P.r*.95);yaw=Math.PI;banner(P.name.toUpperCase(),3000);
  }
  updateHUD();
}
// Playtest demo: ?demo=poi-<slug> lands at a large POI (lapkowe/rynek/port/jezioro).
{const d=new URLSearchParams(location.search).get('demo')||'';
 const spots={'poi-lapkowe':[-30,-4,Math.PI,'ŁAPKOWE MIASTO'],'poi-rynek':[34,66,Math.PI,'RYNEK PAW'],
  'poi-port':[112,88,Math.PI,'PORT KONTENERÓW'],'poi-solne':[150,89,-Math.PI/2,'SOLNE ŹRÓDŁA'],'poi-jezioro':[62,-66,Math.PI,'JEZIORO MGŁY']};
 if(spots[d]){const [sx,sz,syaw,label]=spots[d];player.phase='ground';player.pos.set(sx,0,sz);yaw=syaw;
  camera.position.set(sx-Math.sin(syaw)*11,7,sz-Math.cos(syaw)*11);
  bus.visible=false;banner(label,4000);updateHUD();}}
const _terrainDemo=new URLSearchParams(location.search).get('demo');
if(_terrainDemo==='terrain'){
  player.phase='ground';player.pos.set(-70,-.8,-2);yaw=Math.PI;bus.visible=false;camera.position.set(-70,4.5,9);
  banner('JEZIORO ŁAPEK - PŁYWANIE',3000);$('prompt').textContent='🏊 PŁYWASZ - JUMP = wyskok z wody';updateHUD();
}
if(_terrainDemo==='zipline'){
  player.phase='ground';bus.visible=false;player.pos.set(ZIPLINES[0].a[0],0,ZIPLINES[0].a[2]);useZipline();
  if(zipRide){zipRide.t=.22;camera.position.set(ZIPLINES[0].a[0]-8,26,ZIPLINES[0].a[2]-8)}yaw=Math.atan2(ZIPLINES[0].b[0]-ZIPLINES[0].a[0],ZIPLINES[0].b[2]-ZIPLINES[0].a[2]);
  banner('ZIPLINE KORONE',3000);updateHUD();
}
spawnRebootVans();spawnVehicles();
if(new URLSearchParams(location.search).get('demo')==='mech'){
 player.phase='ground';bus.visible=false;player.pos.set(-30,0,10);yaw=Math.PI;
 const t=bots[0];t.teammate=true;t.landed=true;t.pos.set(-33,0,8);downTeammate(t,'demo');
 const v=vehicles[0];v.pos.set(-24,0,5);v.yaw=Math.PI;
 stormPhase=2;stormTarget=120;stormNextC.x=30;stormNextC.z=-20;stormShrinking=true;stormTimer=20;
 banner('BR MECHANICS: DBNO + vehicle + storm ph3',4000);updateHUD();}
// Test hooks (also useful for DAO playtests).
// Material yard near Paw Plaza + ?demo=breakable playtest spot.
crateProp(-114,-4,.4);barrelProp(-110.5,-6);rubbleProp(-107,-3.5);crateProp(-113,0,-.3);barrelProp(-108.5,-.5);
if(_demoDestroy){
  bus.visible=false;player.phase='ground';player.pos.set(-110.5,0,1.5);yaw=Math.PI;window.__demoCamDist=6.5;window.__demoCamH=2.6;
  player.mats={wood:0,brick:0,metal:0};updateHUD();
  banner('NISZCZENIE: liczby obrażeń + pasek HP + materiały',4000);
  setTimeout(()=>{harvest();setTimeout(()=>harvest(true),650)},700);
}
if(new URLSearchParams(location.search).get('demo')==='breakable'){
  bus.visible=false;player.phase='ground';player.pos.set(-110.5,0,1.5);yaw=Math.PI;window.__demoCamDist=6.5;window.__demoCamH=2.6;
  player.mats={wood:0,brick:0,metal:0};
  banner('NISZCZALNE: skrzynia=drewno beczka=metal gruz=cegła',4000);
  $('prompt').textContent='⛏ PICK / H = harvest · ◎ weak x2 · strzał niszczy bez matów';updateHUD();
}
// Playtest demo: ?demo=loot - prompt card + auto-collect toasts.
if(new URLSearchParams(location.search).get('demo')==='loot'){
  bus.visible=false;player.phase='ground';player.pos.set(-110,0,5);yaw=Math.PI;
  player.hp=65;player.shield=25;window.__demoCamDist=7.5;window.__demoCamH=3;
  camera.position.set(-110,4.5,13);
  player.weapons=[makeWeapon('rifle',0),makeWeapon('smg',1),makeWeapon('scatter',2),makeWeapon('sniper',3),makeWeapon('pistol',1)];player.wi=0;
  chest(-113.2,2);
  spawnWeaponLoot(makeWeapon('scatter',3),-110,1.5);
  spawnItemLoot('shield',-106.8,2);
  spawnItemLoot('ammo',-108.6,3.4,{ammoType:'shells',amount:16});
  spawnItemLoot('wood',-111.4,3.4,{amount:50});
  banner('LOOT: T / TAP = podnieś, amunicja sama wpada',4000);updateHUD();
  if(new URLSearchParams(location.search).get('open')==='1')setTimeout(()=>{
    player.pos.set(-113.2,0,4);tryPickup();
    setTimeout(()=>{player.pos.set(-110,0,5)},1200);
  },700);
}
// Test hooks (also useful for DAO playtests).
window.__br3d={player,bots,loot,builds,POIS,nearestPOI,ISLAND_R,platforms,interiorLootSpots,get districtBuildings(){return districtBuildings},districtBuildingList,COAST,coastR,onLand,BIOMES,RIVERS,GRID,snapGrid,buildKey,hasSupport,collapseUnsupported,placeBuild,harvestables,supplyDrops,spawnSupplyDrop,repairBuild,repairCost,closeEdit,shoot,buildWall,cycleBuild,editBuild,harvest,drop,cycleMat,MATS,MAT_CAP,BUILD_COST,get weak(){return weak},swapWeapon,reload,groundHeight,weapon,WEAPONS,weaponSvg,weaponStats,AMMO_TYPES,QUICKBAR_SLOTS,makeWeapon,giveWeapon,openChest,interact,nearestLoot,pickupTarget,tryPickup,collectItem,pickupCardData,renderPickupCard,pickupToast,nearestSupply,openSupply,get searching(){return searching},spawnWeaponLoot,spawnItemLoot,reserveOf,setWeapon,get stormR(){return stormR},get buildMode(){return buildMode},set buildMode(v){buildMode=v},get yaw(){return yaw},headingDeg,updateCompass,set yaw(v){yaw=v},joy,get crouching(){return crouching},toggleCrouch,get building(){return building},toggleBuildMode,setPiece,renderSlots,lockLandscape,terrainHeight,inWater,riverDist,MOUNTAINS,RIVERS,LAKES,ZIPLINES,nearZipline,useZipline,get swimming(){return swimming},get zipRide(){return zipRide},PARTY,ZERO_BUILD,RARITY,STORM_PHASES,stormDps,stormC,stormNextC,get stormPhase(){return stormPhase},inStorm,vehicles,rebootVans,toggleVehicle,get driving(){return driving},downTeammate,reviveBot,damagePlayer,registerBreakable,damageBreakable,breakObject,BREAKABLE_MATS,nearestHarvest,harvestDist,get over(){return over},get shotCd(){return shotCd},set shotCd(v){shotCd=v}};
