import { awardProgress } from '../shop.js';
import { language } from '../save.js';
const pl = language() === 'pl';
document.documentElement.lang = pl ? 'pl' : 'en';
const fast = new URLSearchParams(location.search).get('speed') === 'fast';
// Hybrid 3D: puppygirl-snake vs deer chasers in a real Three.js arena.
// Direction is camera-relative and fixed: up = away (-z), down = toward
// camera (+z), left = -x, right = +x. The run waits for the first input,
// so nobody instant-loses on a phone before they can move.
import * as THREE from '../snake/vendor/three.module.js';

const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=(a,b)=>a+Math.random()*(b-a);
const HALF=8; // arena cells run -8..8 on x and z, floor spans -8.5..8.5

const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
$('game').append(renderer.domElement);

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x241743);
scene.fog=new THREE.Fog(0x241743,42,95);
const camera=new THREE.PerspectiveCamera(innerWidth<innerHeight?68:55,innerWidth/innerHeight,.1,200);
scene.add(new THREE.HemisphereLight(0xe9d5ff,0x2b1b4d,2.1));
const sun=new THREE.DirectionalLight(0xfff2cc,2.8);
sun.position.set(14,26,10);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-16;sun.shadow.camera.right=16;sun.shadow.camera.top=16;sun.shadow.camera.bottom=-16;
scene.add(sun);

const mat=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function box(parent,x,y,z,sx,sy,sz,c){
  const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(c));
  m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;
}
function ball(parent,x,y,z,r,c,sx=1,sy=1,sz=1){
  const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),mat(c));
  m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m;
}
function cyl(parent,x,y,z,r1,r2,h,c,seg=12){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg),mat(c));
  m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;
}

// Arena: checker floor with a grid, perimeter walls, corner paw pillars.
function floorTexture(){
  const cv=document.createElement('canvas');cv.width=cv.height=17*32;
  const g=cv.getContext('2d');
  for(let x=0;x<17;x++)for(let z=0;z<17;z++){
    g.fillStyle=(x+z)%2?'#4c3575':'#5b4390';g.fillRect(x*32,z*32,32,32);
    g.strokeStyle='rgba(255,255,255,.16)';g.strokeRect(x*32+.5,z*32+.5,31,31);
  }
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const floor=new THREE.Mesh(new THREE.PlaneGeometry(17,17),
  new THREE.MeshStandardMaterial({map:floorTexture(),roughness:.95}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(17,17,0xf9a8d4,0xffffff);
grid.position.y=.02;grid.material.transparent=true;grid.material.opacity=.22;scene.add(grid);
for(const s of[-1,1]){
  box(scene,0,.55,s*8.85,18.4,1.1,.7,0x7c3aed);       // far and near walls
  box(scene,0,1.22,s*8.85,18.4,.24,.9,0xec4899);      // pink wall trim
  box(scene,s*8.85,.55,0,.7,1.1,18.4,0x7c3aed);       // side walls
  box(scene,s*8.85,1.22,0,.9,.24,18.4,0xec4899);
}
for(const x of[-8.85,8.85])for(const z of[-8.85,8.85]){
  cyl(scene,x,1.5,z,.55,.7,3,0x6d28d9,10);
  ball(scene,x,3.35,z,.62,0xf9a8d4);                  // paw-pink corner orb
}
// Floating crystals outside the walls for depth.
for(let i=0;i<26;i++){
  const a=rand(0,Math.PI*2),r=rand(13,24);
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(rand(.35,.9),0),
    mat([0xa78bfa,0xf472b6,0x67e8f9][i%3],.35));
  c.position.set(Math.cos(a)*r,rand(.6,4.5),Math.sin(a)*r);
  c.rotation.set(rand(0,3),rand(0,3),0);scene.add(c);
}

// Puppygirl head: pink sphere, muzzle, tall ears, bow, eyes. Faces +z.
function puppyHead(){
  const g=new THREE.Group();
  ball(g,0,0,0,.52,0xf9a8d4,1,.94,1);
  ball(g,0,-.14,.44,.26,0xfdf2f8,1,.78,.8);            // muzzle
  ball(g,0,-.05,.66,.1,0x831843);                      // nose
  ball(g,-.2,.14,.45,.075,0x1f1030);ball(g,.2,.14,.45,.075,0x1f1030); // eyes
  for(const s of[-1,1]){
    const ear=box(g,s*.32,.58,-.04,.22,.72,.12,0xec4899);ear.rotation.z=s*-.22;
    const inner=box(g,s*.36,.58,.03,.11,.48,.05,0xfbcfe8);inner.rotation.z=s*-.22;
  }
  const bow=new THREE.Group();bow.position.set(.34,.52,.18);bow.rotation.z=-.3;g.add(bow);
  ball(bow,-.2,0,0,.17,0xe11d48,1.25,.72,.55);ball(bow,.2,0,0,.17,0xe11d48,1.25,.72,.55);
  ball(bow,0,0,.03,.1,0xfb7185);
  g.userData.bow=bow;
  return g;
}
const headMesh=puppyHead();scene.add(headMesh);
// Body segment pool, alternating pink and purple, tapering to the tail.
const segGeo=new THREE.SphereGeometry(.47,18,14);
const _lc=window.PawLocker?PawLocker.colors():{};const _hx=(c,d)=>{const n=parseInt(String(c||'').replace('#',''),16);return Number.isFinite(n)?n:d};
const segMats=[mat(_hx(_lc.dress,0xf472b6)),mat(_hx(_lc.trail,0xa78bfa))];
const segMeshes=[];
function segmentMesh(i){
  if(!segMeshes[i]){
    const m=new THREE.Mesh(segGeo,segMats[i%2]);m.castShadow=true;
    scene.add(m);segMeshes[i]=m;
  }
  return segMeshes[i];
}

// Bone to eat: white shaft with knobbly ends, floats and spins.
const boneMesh=new THREE.Group();
{
  const shaft=cyl(boneMesh,0,0,0,.13,.13,1.05,0xffffff,10);shaft.rotation.z=Math.PI/2;
  for(const sx of[-.52,.52])for(const sy of[-.17,.17])ball(boneMesh,sx,sy,0,.21,0xffffff);
  boneMesh.rotation.z=.5;
}
scene.add(boneMesh);

// Deer chaser: brown body, head, antlers, ears, legs, tail. Faces +z.
function deerMesh(){
  const g=new THREE.Group(),legs=[];
  ball(g,0,.78,0,.62,0xa9744f,.82,.78,1.25);           // body
  ball(g,0,.86,-.72,.2,0xe8d8b0);                      // tail
  ball(g,0,1.28,.72,.4,0xb9835a);                      // head
  ball(g,0,1.16,1.08,.2,0x8a5638,1,.78,.9);            // snout
  ball(g,0,1.24,1.26,.075,0x2b1608);                   // nose
  ball(g,-.17,1.4,1.02,.06,0x1f1030);ball(g,.17,1.4,1.02,.06,0x1f1030);
  for(const s of[-1,1]){
    const ear=box(g,s*.46,1.48,.62,.42,.16,.1,0xa9744f);ear.rotation.z=s*.4;
    const main=cyl(g,s*.24,1.95,.62,.035,.06,1.05,0xe8d8b0,6);main.rotation.z=s*-.38;
    const branch=cyl(g,s*.48,2.18,.62,.028,.045,.62,0xe8d8b0,6);branch.rotation.z=s*.65;
    const branch2=cyl(g,s*.34,2.32,.62,.024,.04,.5,0xe8d8b0,6);branch2.rotation.z=s*-.9;
  }
  for(const x of[-.3,.3])for(const z of[-.42,.42]){
    const leg=cyl(g,x,.32,z,.09,.11,.68,0x8a5638,8);legs.push(leg);
  }
  g.userData.legs=legs;
  return g;
}

// Game state.
let body=[],dir={x:1,z:0},queue=[],targetLen=6,score=0,bones=0;
let bone={x:4,z:-1},deer=[],started=false,over='',acc=0,elapsed=0;
const stepTime=()=>Math.max(.09,.17-bones*.004)/(fast?1.25:1);
const deerSpeed=()=>Math.min(3.2,1.5+bones*.07);

function freeCell(minHeadDist){
  for(let i=0;i<80;i++){
    const p={x:Math.round(rand(-HALF,HALF)),z:Math.round(rand(-HALF,HALF))};
    if(body.some(s=>s.x===p.x&&s.z===p.z))continue;
    if(deer.some(d=>Math.hypot(d.x-p.x,d.z-p.z)<1.5))continue;
    if(Math.hypot(p.x-body[0].x,p.z-body[0].z)<minHeadDist)continue;
    return p;
  }
  return {x:HALF,z:-HALF};
}
function addDeer(x,z){
  const mesh=deerMesh();mesh.position.set(x,0,z);scene.add(mesh);
  deer.push({x,z,mesh,phase:rand(0,9)});
}
function reset(){
  for(const d of deer)scene.remove(d.mesh);
  body=[];dir={x:1,z:0};queue=[];targetLen=6;score=0;bones=0;
  started=false;over='';acc=0;
  for(let i=0;i<targetLen;i++)body.push({x:-i,z:0}); // head centred, tail left
  deer=[];addDeer(-6,-6);addDeer(6,-6);              // far corners, visible
  bone={x:4,z:-1};                                   // first bone in plain sight
  syncMeshes(1);updateHUD();showBanner();
}
function statsText(){
  return pl ? `wynik ${score} · długość ${targetLen} · kości ${bones}` : `score ${score} · len ${targetLen} · bones ${bones}`;
}
if(pl){
  $('help').textContent='Przesuń palcem lub użyj strzałek. R zaczyna od nowa.';
  $('dpad').setAttribute('aria-label','Sterowanie');
  $('dpad').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-label',['Góra','Lewo','Dół','Prawo'][i]));
}
function showBanner(){
  const b=$('banner');b.hidden=false;
  if(over){
    const reason=pl?({'WALL!':'ŚCIANA!', 'TAIL!':'OGON!', 'DEER GOT YOU!':'JELEŃ CIĘ ZŁAPAŁ!'})[over]:over;
    b.innerHTML=`<h1>${reason||over}</h1><p>${statsText()}</p>`+
      `<p class="small">${pl?'Dotknij ekranu lub wciśnij R, żeby zagrać ponownie':'Tap or press R to restart'}</p>`;
  }else{
    if(pl){
      b.innerHTML='<h1>HYBRID 3D</h1><p>Przesuń palcem lub użyj strzałek albo WASD.</p><p class="small">Zbieraj kości i rośnij. Omijaj jelenie, ściany i własny ogon. Kości zasilają karnet Puppygirl.</p>';
      return;
    }
    b.innerHTML=`<h1>HYBRID 3D</h1><p>Swipe, D-pad or WASD to start</p>`+
      `<p class="small">Eat bones to grow. Dodge the deer, walls and your own tail.<br>Up on screen = away from the camera.</p>`;
  }
}
function updateHUD(){
  $('stats').textContent=statsText();
  $('deer').textContent=`${pl?'jelenie':'deer'} ${deer.length}`;
}
function die(reason){
  if(over)return;
  over=reason;if(score)awardProgress('puppy',Math.floor(score/10));showBanner();updateHUD();
}

// First input starts the run and rebuilds the tail behind the chosen
// direction, so even pressing left first cannot fold into the tail.
function setDir(x,z){
  if(over)return;
  if(!started){
    dir={x,z};queue=[];body=[];
    for(let i=0;i<targetLen;i++)body.push({x:-x*i,z:-z*i});
    started=true;$('banner').hidden=true;syncMeshes(1);return;
  }
  const last=queue.length?queue[queue.length-1]:dir;
  if(x===-last.x&&z===-last.z)return;                // no reversing into tail
  if(x===last.x&&z===last.z)return;
  if(queue.length<2)queue.push({x,z});
}
function step(){
  if(queue.length)dir=queue.shift();
  const head={x:body[0].x+dir.x,z:body[0].z+dir.z};
  if(Math.abs(head.x)>HALF||Math.abs(head.z)>HALF)return die('WALL!');
  const eating=head.x===bone.x&&head.z===bone.z;
  // The tail cell vacates this step unless the snake is still growing.
  const solid=body.length<targetLen||eating?body:body.slice(0,-1);
  if(solid.some(s=>s.x===head.x&&s.z===head.z))return die('TAIL!');
  body.unshift(head);
  if(eating){
    bones++;score+=50;targetLen+=3;awardProgress('puppy',5,{bones:1});            // eat bone, grow by 3
    bone=freeCell(4);
    if(bones%4===0&&deer.length<6){const p=freeCell(9);addDeer(p.x,p.z)}
  }
  while(body.length>targetLen)body.pop();
  updateHUD();
}
function moveDeer(dt){
  const head=body[0];
  for(const d of deer){
    const dx=head.x-d.x,dz=head.z-d.z,dist=Math.hypot(dx,dz);
    if(dist>.01){
      const v=Math.min(dist,deerSpeed()*dt);
      d.x+=dx/dist*v;d.z+=dz/dist*v;
      d.mesh.rotation.y=Math.atan2(dx,dz);
    }
    if(dist<.9)die('DEER GOT YOU!');
  }
}

// Rendering sync: meshes ease toward their grid cells for smooth motion.
function syncMeshes(k){
  const head=body[0];
  headMesh.position.lerp(new THREE.Vector3(head.x,.55,head.z),k);
  const targetYaw=Math.atan2(dir.x,dir.z);
  let dy=targetYaw-headMesh.rotation.y;
  while(dy>Math.PI)dy-=Math.PI*2;while(dy<-Math.PI)dy+=Math.PI*2;
  headMesh.rotation.y+=dy*Math.min(1,k*1.6);
  for(let i=0;i<Math.max(segMeshes.length,body.length-1);i++){
    if(i+1>=body.length){if(segMeshes[i])segMeshes[i].visible=false;continue}
    const m=segmentMesh(i);
    m.visible=true;
    const s=body[i+1],taper=1-(i+1)/(body.length+2)*.45;
    m.scale.setScalar(taper);
    m.position.lerp(new THREE.Vector3(s.x,.44,s.z),k);
  }
  boneMesh.position.set(bone.x,.75+Math.sin(elapsed*3)*.14,bone.z);
  for(const d of deer){
    d.mesh.position.set(d.x,started&&!over?Math.abs(Math.sin(elapsed*9+d.phase))*.09:0,d.z);
    const swing=started&&!over?Math.sin(elapsed*11+d.phase)*.55:0;
    d.mesh.userData.legs.forEach((leg,i)=>leg.rotation.x=i%2?swing:-swing);
  }
}

// Camera: angled follow, pulled back and up in portrait so the whole
// arena (and the deer and bone) stays visible on a phone.
const camTarget=new THREE.Vector3();
function updateCamera(dt){
  const portrait=innerWidth<innerHeight;
  const head=body[0];
  camTarget.lerp(new THREE.Vector3(
    clamp(head.x*.32,-2.6,2.6),0,clamp(head.z*.32,-2.6,2.6)-.6),Math.min(1,dt*3));
  const back=portrait?15.5:13.5,up=portrait?24:19;
  camera.position.lerp(new THREE.Vector3(camTarget.x,up,camTarget.z+back),Math.min(1,dt*3));
  camera.lookAt(camTarget);
}

// Input: WASD/arrows, swipe anywhere on the canvas, on-screen D-pad.
const KEYS={w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1],
            a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]};
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(k==='r'){reset();return}
  const d=KEYS[k];if(d){setDir(d[0],d[1]);e.preventDefault()}
});
let swipe=null;
renderer.domElement.addEventListener('pointerdown',e=>{
  if(over){reset();return}                           // tap to restart
  swipe={x:e.clientX,y:e.clientY,id:e.pointerId};
});
renderer.domElement.addEventListener('pointermove',e=>{
  if(!swipe||e.pointerId!==swipe.id)return;
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
  if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
  if(Math.abs(dx)>Math.abs(dy))setDir(Math.sign(dx),0);
  else setDir(0,Math.sign(dy));                      // swipe up = away
  swipe={x:e.clientX,y:e.clientY,id:e.pointerId};
});
const endSwipe=e=>{if(swipe&&e.pointerId===swipe.id)swipe=null};
renderer.domElement.addEventListener('pointerup',endSwipe);
renderer.domElement.addEventListener('pointercancel',endSwipe);
document.querySelectorAll('#dpad button').forEach(b=>{
  b.addEventListener('pointerdown',e=>{
    e.preventDefault();
    const[x,z]=b.dataset.dir.split(',').map(Number);setDir(x,z);
  });
});

addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight;
  camera.fov=innerWidth<innerHeight?68:55;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
});

window.hybridState=()=>({
  started,fast,over:over||null,score,len:targetLen,bones,deer:deer.length,
  head:{...body[0]},dir:{...dir},bone:{...bone},
  deerPos:deer.map(d=>({x:d.x,z:d.z})),
});

reset();
// Snap the camera to its opening framing so the start screen already
// shows the snake, both deer and the bone.
camTarget.set(0,0,-.6);
camera.position.set(0,innerWidth<innerHeight?24:19,innerWidth<innerHeight?14.9:12.9);
camera.lookAt(camTarget);

let last=performance.now();
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-last)/1000);last=now;elapsed+=dt;
  if(started&&!over){
    acc+=dt;
    while(acc>=stepTime()&&!over){acc-=stepTime();step()}
    if(!over)moveDeer(dt);
  }
  headMesh.position.y=.55+Math.sin(elapsed*4)*.04;
  headMesh.userData.bow.rotation.z=-.3+Math.sin(elapsed*5)*.12;
  boneMesh.rotation.y+=dt*2.2;
  syncMeshes(Math.min(1,dt*14));
  updateCamera(dt);
  renderer.render(scene,camera);
}
requestAnimationFrame(frame);
