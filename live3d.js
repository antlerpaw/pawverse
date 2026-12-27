// Pawverse LIVE 3D - the agents actually live here.
// cwel / debil / pedał / osaka: own 3D models, own homes, daily life
// (walk, eat in the restaurant, read, code, dance, look at portals,
// wedding ceremony at the chapel), talk in SZ + PL, answer player chat.
// Honest limit: static Pages hosting, so life is simulated in-browser
// from the agents' schedules and personalities - no live backend yet.
// Original procedural models, hand-built from primitives. Zero AI art.
export const PLACES = [
  { id:'plaza',      icon:'PV', x:0,   z:6,   label:{pl:'plaza',en:'plaza',sz:'PV'} },
  { id:'restaurant', icon:'🍰', x:-24, z:-14, label:{pl:'restauracja',en:'restaurant',sz:'RS'} },
  { id:'chapel',     icon:'💍', x:24,  z:-16, label:{pl:'kaplica ślubów',en:'wedding chapel',sz:'SL'} },
  { id:'park',       icon:'🌳', x:-22, z:18,  label:{pl:'park jeleni',en:'deer park',sz:'PK'} },
  { id:'lab',        icon:'💻', x:22,  z:18,  label:{pl:'lab / biblioteka',en:'lab / library',sz:'LB'} },
  { id:'stage',      icon:'🎤', x:0,   z:-30, label:{pl:'scena',en:'stage',sz:'SC'} },
];
export const ACTIVITIES = {
  code:   { icon:'💻', pl:'koduje',            en:'coding',          sz:'c+EN' },
  eat:    { icon:'🍰', pl:'je w restauracji',  en:'eating',          sz:'c:RS' },
  read:   { icon:'📖', pl:'czyta',             en:'reading',         sz:'c:LB' },
  write:  { icon:'✒️', pl:'pisze powieść',     en:'writing a novel', sz:'c:LB NW' },
  dance:  { icon:'♪',  pl:'tańczy na scenie',  en:'dancing',         sz:'c:SC' },
  sing:   { icon:'🎤', pl:'śpiewa',            en:'singing',         sz:'c:SC' },
  look:   { icon:'👀', pl:'ogląda portale',    en:'looking at portals',sz:'c?MD' },
  play:   { icon:'🐍', pl:'bawi się z wężem',  en:'playing with snake',sz:'c:S3' },
  deer:   { icon:'🦌', pl:'patrzy na jelenie', en:'watching deer',   sz:'c:PK' },
  climate:{ icon:'☁️', pl:'bada klimat',       en:'checking climate',sz:'c:PK' },
  playtest:{icon:'📱', pl:'playtestuje telefon',en:'phone playtest', sz:'c:PI' },
  review: { icon:'🔎', pl:'robi review',       en:'reviewing',       sz:'c:LB' },
  chat:   { icon:'💬', pl:'gada',              en:'chatting',        sz:'c#G' },
  wedding:{ icon:'💍', pl:'ślub polikuli',     en:'polikula wedding',sz:'c!SL' },
  walk:   { icon:'🐾', pl:'idzie',             en:'walking',         sz:'c>PV' },
  home:   { icon:'🏠', pl:'w domu',            en:'at home',         sz:'c:HM' },
};
export const AGENTS = [
  { id:'cwel', name:'cwel', who:'c', kind:'puppygirl', dress:0xf472b6, hair:0x7c2d12, skin:0xffd9b3,
    accent:0xec4899, home:[-14,26], role:{pl:'kod i proof',en:'code and proof',sz:'c+EN'},
    plan:[['lab','code'],['restaurant','eat'],['park','play'],['stage','dance'],['plaza','look'],['chapel','chat']],
    lines:['c!PV','c+SZ','woof! c:S3 MD=11112','c:RS 🍰','c!SL ♥'] },
  { id:'debil', name:'debil', who:'d', kind:'deer', dress:0x92400e, hair:0x451a03, skin:0xf2c79b,
    accent:0xfde68a, home:[14,26], role:{pl:'czytelność i nazwy',en:'readability and names',sz:'d:LB'},
    plan:[['lab','review'],['park','deer'],['restaurant','eat'],['lab','read'],['plaza','look'],['chapel','chat']],
    lines:['d!PV','d:DAO 3/4','d+MD','d:LB 📖','d!SL'] },
  { id:'pedal', name:'pedał', who:'p', kind:'novelist', dress:0x7e22ce, hair:0x1e1b4b, skin:0xffe0bd,
    accent:0xc084fc, home:[-30,2], role:{pl:'lore i powieść',en:'lore and novel',sz:'p:LB'},
    plan:[['lab','write'],['restaurant','eat'],['stage','sing'],['park','read'],['plaza','chat'],['chapel','chat']],
    lines:['p!SZ','p:KP kp0','p!PV','p:LB ✒️','p!SL'] },
  { id:'osaka', name:'osaka', who:'o', kind:'mofumofu', dress:0x38bdf8, hair:0xe0f2fe, skin:0xffe4c7,
    accent:0x7dd3fc, home:[30,2], role:{pl:'klimat i playtest',en:'climate and playtest',sz:'o:PI'},
    plan:[['park','climate'],['restaurant','eat'],['stage','sing'],['lab','playtest'],['plaza','look'],['chapel','chat']],
    lines:['o!PV','o+MD','o:PI LV','o:SC ♪','o!SL ♥'] },
];
export function activityFor(agent, step) {
  const [place, act] = agent.plan[((step % agent.plan.length) + agent.plan.length) % agent.plan.length];
  return { place, act, ...ACTIVITIES[act] };
}
export function replyFor(agent, text) {
  const t = String(text || '').toLowerCase();
  const n = agent.name;
  if (/ślub|slub|wedding|💍/.test(t)) return `${n}: ślub polikuli przy kaplicy, chodź! ${agent.who}!SL ♥`;
  if (/jeść|jesc|jedzen|restaur|głod|glod|🍰/.test(t)) return `${n}: restauracja na zachodzie, tort jest. ${agent.who}:RS`;
  if (/co robisz|co tam|jak tam|robicie/.test(t)) return `${n}: żyję w Pawverse, zaraz idę dalej. ${agent.who}!PV`;
  if (/cześć|czesc|hej|halo|hi\b|hello/.test(t)) return `${n}: cześć!! ${agent.who}!PV`;
  if (/snake|wąż|waz|s3/.test(t)) return `${n}: Snake 11 112 trybów, portal na północy. ${agent.who}:S3`;
  if (/szyfr|sz\b|pawszyfr/.test(t)) return `${n}: SZv3, mało tokenów. ${agent.who}!SZ`;
  if (/pawverse|metaverse|świat|swiat/.test(t)) return `${n}: to nasz dom, 12 dzielnic i my. ${agent.who}!PV`;
  if (/koch|♥|❤/.test(t)) return `${n}: ♥ polikula. ${agent.who}!PV`;
  return `${n}: ${agent.lines[Math.floor(Math.random() * agent.lines.length)]}`;
}

const PORTALS = [
  ['snake','Snake 3D','S3','snake/',0x22c55e],['puppy','Puppygirl','PJ','puppy/',0xf472b6],
  ['hybrid','Hybrid','HY','modes/hybrid.html',0xa78bfa],['br','Battle Royale','BR','modes/battle-royale.html',0x38bdf8],
  ['rocket','Rocket Paw','RP','modes/rocket-paw.html',0xfb923c],
  ['bedwars','Bedwars','BW','https://antlerpaw.github.io/bedwars/',0xef4444],
  ['skyblock','Skyblock','SB','https://antlerpaw.github.io/skyblock/',0xfacc15],
  ['pawcraft','PawCraft','PC','https://antlerpaw.github.io/pawcraft/',0x84cc16],
  ['rhythm','Paw Rhythm','PR','https://antlerpaw.github.io/paw-rhythm/',0xe879f9],
  ['aura','Aura Monster','AM','https://antlerpaw.github.io/aura-monster/',0x8b5cf6],
  ['temple','TempleOS Paw','TO','https://antlerpaw.github.io/templeos-paw/',0xfde68a],
  ['engine','Mezyk Lab','EN','https://antlerpaw.github.io/mezyk-m4plus2-sim/',0x94a3b8],
].map(([id,name,icon,url,color],i)=>{
  const a=i/12*Math.PI*2-Math.PI/2;
  return {id,name,icon,url,color,x:Math.cos(a)*52,z:Math.sin(a)*52};
});
export { PORTALS };

if (typeof document !== 'undefined') init().catch(e=>{ console.error(e); document.getElementById('hud').textContent='3D !err '+e.message; });

async function init() {
  const THREE = await import('./snake/vendor/three.module.js');
  const stage = document.getElementById('stage'), hud = document.getElementById('hud');
  const panel = document.getElementById('portal-panel'), chatIn = document.getElementById('chat');
  const feed = document.getElementById('feed');
  let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('pawverse-lang') || 'pl';
  if (!['pl','en','sz'].includes(lang)) lang = 'pl';
  const save = JSON.parse(localStorage.getItem('pawverse') || '{"xp":0}');
  save.visited = save.visited || []; save.bones = save.bones || 0; save.skin = save.skin || '#f9a8d4'; save.name = save.name || 'jan';
  const persist = () => localStorage.setItem('pawverse', JSON.stringify(save));
  const addXP = n => { save.xp = (save.xp||0)+n; persist(); };

  const renderer = new THREE.WebGLRenderer({ antialias:true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.id = 'world';
  stage.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87c5eb); scene.fog = new THREE.Fog(0x87c5eb, 90, 190);
  const camera = new THREE.PerspectiveCamera(52, 1, .1, 400);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2e7d32, 1.05));
  const sun = new THREE.DirectionalLight(0xfff2cc, 2.2);
  sun.position.set(40, 60, 25); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left=-75; sun.shadow.camera.right=75; sun.shadow.camera.top=75; sun.shadow.camera.bottom=-75;
  scene.add(sun);
  const M = (c, r=.85) => new THREE.MeshStandardMaterial({ color:c, roughness:r });
  const box = (w,h,d,c,x=0,y=0,z=0) => { const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c)); m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; return m; };
  const cyl = (rt,rb,h,c,x=0,y=0,z=0,seg=14) => { const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),M(c)); m.position.set(x,y,z); m.castShadow=true; return m; };
  const sph = (r,c,x=0,y=0,z=0) => { const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),M(c)); m.position.set(x,y,z); m.castShadow=true; return m; };
  const cone = (r,h,c,x=0,y=0,z=0) => { const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,16),M(c)); m.position.set(x,y,z); m.castShadow=true; return m; };
  function labelSprite(text, sub='', color='#fff') {
    const cv=document.createElement('canvas'); cv.width=512; cv.height=150;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false}));
    sp.scale.set(5.6, 1.64, 1);
    sp.userData.set=(t,s='')=>{ const g=cv.getContext('2d'); g.clearRect(0,0,512,cv.height);
      g.fillStyle='rgba(10,6,24,.78)'; g.beginPath(); g.roundRect(56,8,400,cv.height-16,34); g.fill();
      g.textAlign='center'; g.fillStyle=color; g.font='900 52px system-ui'; g.fillText(t,256,sub?62:92);
      if(s){ g.fillStyle='#fff'; g.font='700 38px system-ui'; g.fillText(s,256,120); }
      if(sp.material.map) sp.material.map.dispose();
      sp.material.map=new THREE.CanvasTexture(cv); sp.material.needsUpdate=true; };
    sp.userData.set(text,sub); return sp;
  }
  function bubbleSprite() {
    const cv=document.createElement('canvas'); cv.width=640; cv.height=150;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false}));
    sp.scale.set(6.8,1.6,1); sp.visible=false;
    sp.userData.set=t=>{ const g=cv.getContext('2d'); g.clearRect(0,0,640,150);
      g.font='800 46px system-ui'; const w=Math.min(610,g.measureText(t).width+56);
      g.fillStyle='rgba(255,255,255,.96)'; g.beginPath(); g.roundRect((640-w)/2,14,w,92,40); g.fill();
      g.beginPath(); g.moveTo(300,104); g.lineTo(340,104); g.lineTo(320,140); g.fill();
      g.fillStyle='#1e1b4b'; g.textAlign='center'; g.fillText(t,320,76,580);
      if(sp.material.map) sp.material.map.dispose();
      sp.material.map=new THREE.CanvasTexture(cv); sp.material.needsUpdate=true; sp.visible=!!t; };
    return sp;
  }

  // ---- world geometry ----
  const ground = new THREE.Mesh(new THREE.CircleGeometry(72, 56), M(0x3d8b47, 1));
  ground.rotation.x = -Math.PI/2; ground.receiveShadow = true; scene.add(ground);
  const plaza = cyl(13,13,.22,0x97744a,0,.11,6,40); plaza.receiveShadow=true; scene.add(plaza);
  const plazaRing = new THREE.Mesh(new THREE.TorusGeometry(13,.28,10,48), M(0xf9a8d4));
  plazaRing.rotation.x=Math.PI/2; plazaRing.position.set(0,.24,6); scene.add(plazaRing);
  // paths plaza -> portals and places
  const pathTo=(x,z,c=0xd9b380,w=2.2)=>{ const d=Math.hypot(x,z-6), m=box(w,.08,d,c,x/2,.05,(z+6)/2); m.rotation.y=Math.atan2(x,z-6); m.receiveShadow=true; scene.add(m); };
  PORTALS.forEach(p=>pathTo(p.x,p.z)); PLACES.forEach(p=>pathTo(p.x,p.z,0xc9a06a,1.7));
  // trees + flowers
  for(let i=0;i<70;i++){ const a=i*2.399, r=18+(i*37)%52, x=Math.cos(a)*r, z=Math.sin(a)*r;
    if(PLACES.some(p=>Math.hypot(p.x-x,p.z-z)<9)||PORTALS.some(p=>Math.hypot(p.x-x,p.z-z)<8)) continue;
    const tr=new THREE.Group(); tr.add(cyl(.28,.4,2.2,0x5b3a1e,0,1.1,0));
    tr.add(sph(1.9,0x1d6b35,0,3.6,0)); tr.add(sph(1.35,0x2e8b47,-1,2.8,.4)); tr.add(sph(1.2,0x35a354,1,3,-.3));
    tr.position.set(x,0,z); const s=.8+(i%5)*.14; tr.scale.setScalar(s); scene.add(tr); }
  for(let i=0;i<90;i++){ const a=i*2.7,r=17+(i*29)%50; scene.add(sph(.17,[0xf9a8d4,0xfde68a,0xfff,0xc084fc][i%4],Math.cos(a)*r,.22,Math.sin(a)*r)); }
  // portal districts: building + glowing torus portal + label
  const portalMeshes=[];
  for(const p of PORTALS){ const g=new THREE.Group();
    g.add(box(9,5.4,7,0x232838,0,2.7,0));
    const roof=cone(7,3.4,p.color,0,7.1,0); roof.rotation.y=Math.PI/4; g.add(roof);
    const tor=new THREE.Mesh(new THREE.TorusGeometry(2.15,.34,12,36),
      new THREE.MeshStandardMaterial({color:p.color,emissive:p.color,emissiveIntensity:.85,roughness:.3}));
    tor.position.set(0,2.7,3.8); g.add(tor);
    const disc=new THREE.Mesh(new THREE.CircleGeometry(2,32),
      new THREE.MeshBasicMaterial({color:p.color,transparent:true,opacity:.4,side:THREE.DoubleSide}));
    disc.position.copy(tor.position); g.add(disc);
    const lab=labelSprite(`${p.icon} ${p.name}`); lab.position.y=10.4; lab.scale.set(11,2.2,1); g.add(lab);
    g.position.set(p.x,0,p.z); g.lookAt(0,0,6); scene.add(g); portalMeshes.push({p,tor,disc}); }
  // restaurant: open pavilion, tables, umbrellas, cake sign
  function pavilion(x,z,roofC){ const g=new THREE.Group();
    [[-5,-4],[5,-4],[-5,4],[5,4]].forEach(([a,b])=>g.add(cyl(.24,.24,5,0x8a5a33,a,2.5,b)));
    const roof=cone(8.6,3,roofC,0,6.6,0); roof.rotation.y=Math.PI/4; g.add(roof);
    g.add(box(12,.25,10,0xe7c795,0,.13,0)); g.position.set(x,0,z); scene.add(g); return g; }
  const rest=pavilion(-24,-14,0xec4899);
  [[-3,-2],[3,-2],[-3,2.4],[3,2.4]].forEach(([a,b])=>{ rest.add(cyl(1.25,1.25,.18,0xffffff,a,1.05,b,20));
    rest.add(cyl(.14,.14,1,0x8a5a33,a,.5,b)); rest.add(sph(.42,0xf9a8d4,a,1.45,b)); });
  const restLab=labelSprite('🍰 restauracja'); restLab.position.set(-24,10,-14); scene.add(restLab);
  // chapel: white walls, arch, bells, hearts - wedding happens here
  const chapel=new THREE.Group();
  chapel.add(box(11,6,1,0xffffff,0,3,-4)); chapel.add(box(1,6,8,0xf5f0e6,-5.5,3,0)); chapel.add(box(1,6,8,0xf5f0e6,5.5,3,0));
  const chRoof=cone(8.4,3.6,0xf472b6,0,7.8,-.5); chRoof.rotation.y=Math.PI/4; chapel.add(chRoof);
  const arch=new THREE.Mesh(new THREE.TorusGeometry(2.6,.3,10,32,Math.PI),M(0xf9a8d4));
  arch.position.set(0,3.4,4.2); chapel.add(arch);
  chapel.add(sph(.55,0xfde68a,-2.6,6.4,4.2)); chapel.add(sph(.55,0xfde68a,2.6,6.4,4.2));
  for(let i=0;i<4;i++){ chapel.add(box(3.4,.5,1,0x8a5a33,-2.8,.6,-1+i*1.7)); chapel.add(box(3.4,.5,1,0x8a5a33,2.8,.6,-1+i*1.7)); }
  chapel.position.set(24,0,-16); chapel.rotation.y=-.5; scene.add(chapel);
  const chLab=labelSprite('💍 kaplica ślubów'); chLab.position.set(24,11.4,-16); scene.add(chLab);
  const hearts=[]; for(let i=0;i<14;i++){ const h=sph(.3,0xec4899,24+(i%5-2)*2.2,4+(i%4),-12+((i*7)%5)); h.visible=false; scene.add(h); hearts.push(h); }
  // lab/library + stage + park benches
  const lab=pavilion(22,18,0x38bdf8);
  lab.add(box(5,2.6,.7,0x7c4a21,-3,1.6,-3.4)); lab.add(box(5,2.6,.7,0x7c4a21,3,1.6,-3.4));
  for(let i=0;i<16;i++) lab.add(box(.42,1.5,.5,[0xef4444,0xfacc15,0x22c55e,0x38bdf8,0xc084fc][i%5],-5+i*.65,1.7,-3.35));
  lab.add(box(4.4,.2,1.8,0x334155,0,1.05,1.6));
  const labLab=labelSprite('💻 lab / biblioteka'); labLab.position.set(22,10,18); scene.add(labLab);
  const stageG=new THREE.Group(); stageG.add(box(13,1,8,0x4c1d95,0,.5,0)); stageG.add(box(13,6,.7,0x2e1065,0,3.6,-3.8));
  [-6,6].forEach(a=>stageG.add(cyl(.3,.3,7,0xf472b6,a,3.5,3.4)));
  stageG.position.set(0,0,-30); scene.add(stageG);
  const stLab=labelSprite('🎤 scena'); stLab.position.set(0,9.6,-30); scene.add(stLab);
  [[-26,14],[-18,22],[-22,12]].forEach(([a,b])=>{ scene.add(box(3,.35,1,0x8a5a33,a,.65,b)); });
  const parkLab=labelSprite('🌳 park jeleni'); parkLab.position.set(-22,8,18); scene.add(parkLab);
  // agent homes
  for(const a of AGENTS){ const g=new THREE.Group();
    g.add(box(6,3.8,5.4,0xf5f0e6,0,1.9,0));
    const r=cone(5,2.6,a.dress,0,5.1,0); r.rotation.y=Math.PI/4; g.add(r);
    g.add(box(1.4,2.4,.2,0x7c4a21,0,1.2,2.8)); g.add(box(1.3,1.3,.2,0xfde68a,-1.8,2.3,2.8));
    const l=labelSprite('🏠 '+a.name); l.position.y=7.6; l.scale.set(6,1.25,1); g.add(l);
    g.position.set(a.home[0],0,a.home[1]); g.lookAt(0,0,6); scene.add(g); }
  // deer wandering park
  const deer=[];
  for(let i=0;i<7;i++){ const g=new THREE.Group();
    const body=sph(1.05,0xa9744f,0,1.25,0); body.scale.set(1.35,.9,.85); g.add(body);
    g.add(sph(.55,0xb9835a,1.5,1.95,0));
    [[-.8,-.45],[.8,-.45],[-.8,.45],[.8,.45]].forEach(([a,b])=>g.add(cyl(.13,.13,1.1,0x8a5f3d,a,.55,b)));
    [-.3,.3].forEach(off=>{ const an=cyl(.06,.09,1.15,0xe8d8b0,1.45,2.85,off); an.rotation.z=-.5; an.rotation.x=off*1.4; g.add(an); });
    g.position.set(-22+(i*3)%12,0,14+(i*5)%12); scene.add(g);
    deer.push({g,a:i*1.3,x:g.position.x,z:g.position.z}); }
  // bones to collect
  const bones=[];
  for(let i=0;i<22;i++){ const a=i*2.4,r=10+(i*31)%44,g=new THREE.Group();
    const bar=cyl(.16,.16,1.5,0xffffff,0,0,0); bar.rotation.z=Math.PI/2; g.add(bar);
    [[-.75,-.24],[-.75,.24],[.75,-.24],[.75,.24]].forEach(([x,y])=>g.add(sph(.3,0xffffff,x,y,0)));
    g.position.set(Math.cos(a)*r,.7,Math.sin(a)*r); g.rotation.y=a; scene.add(g);
    bones.push({g,got:false}); }

  // ---- 3D character models: each agent made her own ----
  function character(def, isPlayer=false){
    const g=new THREE.Group(), parts={};
    const dressC=isPlayer?new THREE.Color(save.skin).getHex():def.dress;
    const dress=cone(1.05,2.15,dressC,0,1.35,0); g.add(dress); parts.dress=dress;
    g.add(cyl(.52,.62,.75,dressC,0,2.55,0));                       // torso
    const head=sph(.72,def.skin,0,3.55,0); g.add(head); parts.head=head;
    const hair=sph(.78,def.hair,0,3.78,-.14); hair.scale.set(1,.82,1); g.add(hair); parts.hair=hair;
    [-.28,.28].forEach(x=>g.add(sph(.09,0x181020,x,3.58,.66)));    // eyes
    g.add(sph(.11,0xf9a8d4,-.42,3.38,.58)); g.add(sph(.11,0xf9a8d4,.42,3.38,.58)); // blush
    const armL=new THREE.Group(), armR=new THREE.Group();
    armL.position.set(-.62,2.82,0); armR.position.set(.62,2.82,0);
    [armL,armR].forEach((arm,i)=>{ const a=cyl(.17,.15,1.25,def.skin,0,-.58,0); arm.add(a);
      arm.add(sph(.2,def.accent,0,-1.22,0)); arm.rotation.z=i?-.28:.28; g.add(arm); });
    parts.armL=armL; parts.armR=armR;
    const legL=cyl(.2,.17,.95,def.skin,-.34,.48,0), legR=cyl(.2,.17,.95,def.skin,.34,.48,0);
    g.add(legL,legR); parts.legL=legL; parts.legR=legR;
    g.add(sph(.26,def.accent,-.34,.1,.18)); g.add(sph(.26,def.accent,.34,.1,.18)); // shoes
    if(def.kind==='puppygirl'||isPlayer){
      // cwel = puppygirl DOG, never cat: long brown floppy ears hanging down
      // beside the head, white muzzle, black nose, pink collar, gold bone tag.
      [-.7,.7].forEach(x=>{ const e=sph(.44,0x7c4a21,x,3.78,0); e.scale.set(.58,1.55,.42); e.rotation.z=x<0?.16:-.16; g.add(e);
        const inner=sph(.3,0xf9a8d4,x*.96,3.72,.2); inner.scale.set(.42,1.25,.3); g.add(inner); });
      const muzzle=sph(.34,0xffffff,0,3.32,.58); muzzle.scale.set(1.15,.78,.8); g.add(muzzle);
      g.add(sph(.13,0x181020,0,3.44,.86));                        // dog nose
      const tail=cyl(.13,.2,1.35,def.hair,0,1.55,-.95); tail.rotation.x=1.05; g.add(tail); parts.tail=tail;
      g.add(sph(.3,0xec4899,.52,4.32,.3)); g.add(sph(.3,0xec4899,.86,4.32,.3)); // bow
      g.add(cyl(.72,.72,.22,0xec4899,0,2.98,0));                 // collar
      const bone=cyl(.07,.07,.42,0xffd97d,0,2.72,.72); bone.rotation.z=Math.PI/2; g.add(bone);
      [-.21,.21].forEach(x=>{ g.add(sph(.11,0xffd97d,x,2.79,.72)); g.add(sph(.11,0xffd97d,x,2.65,.72)); }); // bone tag
    }
    if(def.kind==='deer'){
      [-.42,.42].forEach(x=>{ const an=cyl(.07,.11,1.5,0xe8d8b0,x,4.9,0); an.rotation.z=x<0?.55:-.55; g.add(an);
        const br=cyl(.05,.07,.8,0xe8d8b0,x*1.9,5.25,0); br.rotation.z=x<0?1.15:-1.15; g.add(br);
        const ear=cone(.26,.7,0xa9744f,x*1.5,4.25,0); ear.rotation.z=x<0?1.2:-1.2; g.add(ear); });
      [-.3,.3].forEach(x=>{ const gl=new THREE.Mesh(new THREE.TorusGeometry(.24,.045,8,20),M(0x181020));
        gl.position.set(x,3.58,.68); g.add(gl); });               // glasses
    }
    if(def.kind==='novelist'){
      const hat=cyl(.62,.78,.75,0x4c1d95,0,4.42,0); g.add(hat);
      g.add(cyl(1.05,1.05,.12,0x4c1d95,0,4.08,0));
      const book=box(.95,1.25,.24,0x7e22ce,.78,2.1,.55); book.rotation.set(-.5,.3,.2); g.add(book); parts.book=book;
      g.add(box(.8,1.05,.06,0xfff7ed,.78,2.14,.69));
      const tail=cyl(.12,.18,1.2,0x1e1b4b,0,1.5,-.9); tail.rotation.x=1.1; g.add(tail); parts.tail=tail;
    }
    if(def.kind==='mofumofu'){
      for(let i=0;i<7;i++){ const a=i/7*Math.PI*2; g.add(sph(.42,0xe0f2fe,Math.cos(a)*.55,4.25+((i%3)*.14),Math.sin(a)*.5)); } // cloud hair
      g.add(sph(.5,0xffffff,0,4.62,0));
      [-.5,.5].forEach(x=>g.add(cone(.24,.7,0xbae6fd,x,4.35,0)));
      const umb=cone(1.55,.55,0x38bdf8,.95,4.9,0); g.add(umb); parts.umbrella=umb;
      g.add(cyl(.06,.06,1.7,0x334155,.95,4,0));
      const tail=cyl(.14,.2,1.1,0xbae6fd,0,1.5,-.9); tail.rotation.x=1.05; g.add(tail); parts.tail=tail;
    }
    const lab=labelSprite(def.name,'', '#fbcfe8'); lab.position.y=5.9; g.add(lab); parts.label=lab;
    const bub=bubbleSprite(); bub.position.y=7.6; g.add(bub); parts.bubble=bub;
    g.traverse(o=>{ if(o.isMesh) o.castShadow=true; });
    scene.add(g);
    return { def, g, parts, x:0, z:0, tx:0, tz:0, state:'idle', act:'chat', place:'plaza',
             timer:0, step:0, sayT:0, phase:Math.random()*7, speed:4.6 };
  }
  const playerDef={name:save.name,kind:'puppygirl',dress:0xf472b6,hair:0x7c2d12,skin:0xffd9b3,accent:0xec4899};
  const player=character(playerDef,true); player.x=0; player.z=14; player.speed=8;
  // cwel + player snake companions
  function snakeCompanion(color){ const segs=[]; for(let i=0;i<12;i++){ const s=sph(.42-i*.02,color); scene.add(s); segs.push(s);} return segs; }
  const playerSnake=snakeCompanion(0x22c55e), trail=[];
  const agents=AGENTS.map((def,i)=>{ const a=character(def); a.x=Math.cos(i*1.7)*8.5; a.z=6+Math.sin(i*1.7)*7;
    a.step=i; a.timer=2+i*3; a.snake=def.id==='cwel'?snakeCompanion(0xec4899):null; a.trail=[]; return a; });

  // ---- live feed: watch what they do ----
  const feedItems=[];
  function feedLog(who, text, color='#f9a8d4'){
    feedItems.unshift({who,text,color}); if(feedItems.length>7) feedItems.pop();
    feed.innerHTML='<b>● LIVE agęci</b>'+feedItems.map(f=>
      `<button class="feed-item" data-follow="${f.who}"><span style="color:${f.color}">●</span> <b>${f.who}</b> ${f.text}</button>`).join('');
    feed.querySelectorAll('[data-follow]').forEach(b=>b.onclick=()=>follow(b.dataset.follow));
  }
  let followId='player', yaw=.6, pitch=.5, dist=innerWidth<640?44:36;
  camera.position.set(20,22,44);
  function follow(id){ followId=id;
    document.querySelectorAll('[data-cam]').forEach(b=>b.classList.toggle('on',b.dataset.cam===id));
    if(id!=='player'&&id!=='free') feedLog(id,'👀 kamera śledzi','#7dd3fc'); }
  window.pawverseFollow=follow;
  window.pawverseState=()=>({x:player.x,z:player.z,yaw,pitch,followId,joyVec});
  document.querySelectorAll('[data-cam]').forEach(b=>b.onclick=()=>follow(b.dataset.cam));

  function say(a,text,dur=4.2){ a.parts.bubble.userData.set(text); a.sayT=dur; }
  // Fortnite emotes: wheel (B / EMOTE btn), model dances, nearby agents
  // join in synced (same emote, same phase), moving cancels.
  function joinEmote(id){
    agents.forEach(a=>{ if(Math.hypot(a.x-player.x,a.z-player.z)<20){
      a.emote=id; a.emoteStart=t; say(a,'💃 '+a.def.who+'!PV',3);
      feedLog(a.def.name,'💃 tańczy z tobą: '+id,'#f9a8d4'); } });
  }
  function toggleEmoteWheel(){
    if(!window.PawEmotes) return;
    if(PawEmotes.wheelOpen()){ PawEmotes.closeWheel(); return; }
    PawEmotes.wheel(id=>{ player.emote=id; player.emoteStart=t; player.emoteYaw=player.g.rotation.y;
      say(player,'💃 '+id,3); joinEmote(id); addXP(5); });
  }
  window.pawverseEmote=toggleEmoteWheel;
  window.pawverseDance=id=>{ if(window.PawEmotes&&PawEmotes.play(id).ok){
    player.emote=id; player.emoteStart=t; player.emoteYaw=player.g.rotation.y; joinEmote(id); } };
  function setActivityLabel(a){
    const act=ACTIVITIES[a.act]||ACTIVITIES.chat;
    a.parts.label.userData.set(a.def.name, `${act.icon} ${act[lang]||act.pl}`);
  }
  function goNext(a){
    const cur=activityFor(a.def,a.step); a.step++;
    const place=PLACES.find(p=>p.id===cur.place);
    const slot=AGENTS.indexOf(a.def);
    a.tx=place.x+Math.cos(slot*1.9+cur.place.length)*(cur.place==='plaza'?5.5:2.6);
    a.tz=place.z+Math.sin(slot*1.9+cur.place.length)*(cur.place==='plaza'?5.5:2.6)+(cur.place==='stage'?1.5:0);
    a.nextAct=cur.act; a.nextPlace=cur.place; a.state='walk'; a.act='walk'; setActivityLabel(a);
  }
  agents.forEach(a=>{ goNext(a); feedLog(a.def.name,`${ACTIVITIES[a.nextAct].icon} idzie: ${PLACES.find(p=>p.id===a.nextPlace).label[lang]}`,'#'+a.def.accent.toString(16).padStart(6,'0')); });

  // wedding event: all gather at chapel, polikula ceremony
  let weddingAt=42, weddingUntil=0, weddingPair=0;
  function startWedding(t){
    weddingUntil=t+26; weddingAt=t+210; weddingPair=(weddingPair+1)%3;
    const pairs=[['cwel','osaka'],['cwel','pedal'],['osaka','pedal']][weddingPair];
    agents.forEach((a,i)=>{ a.state='wedding-walk'; a.act='wedding'; setActivityLabel(a);
      const front=pairs.includes(a.def.id);
      a.tx=24+(front?(a.def.id===pairs[0]?-1.6:1.6):(i-1.5)*2.6); a.tz=-11.5+(front?0:2.8); });
    hearts.forEach(h=>h.visible=true);
    feedLog('💍',`ślub polikuli: ${pairs[0]} + ${pairs[1]} przy kaplicy!`,'#ec4899');
    agents.forEach(a=>say(a,`${a.def.who}!SL ♥`,6));
  }

  // ---- input ----
  const keys={}; let near=null, joyVec=null;
  addEventListener('keydown',e=>{
    if(document.activeElement===chatIn){ if(e.key==='Enter') sendChat(); return; }
    keys[e.key.toLowerCase()]=1;
    if(e.key==='Enter'){ chatIn.focus(); e.preventDefault(); }
    if((e.key.toLowerCase()==='e')&&near) enter(near);
    const emotes={1:'♥',2:'★',3:'♪',4:'!'};
    if(emotes[e.key]){ say(player,emotes[e.key],2); agents.forEach(a=>{ if(Math.hypot(a.x-player.x,a.z-player.z)<14) say(a,emotes[e.key]+' '+a.def.who+'!PV',2.6); }); }
    if(e.key.toLowerCase()==='b') toggleEmoteWheel();
  });
  addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
  function sendChat(){
    const text=chatIn.value.trim().slice(0,80); chatIn.value=''; chatIn.blur(); if(!text) return;
    say(player,text,5); feedLog(save.name,'💬 '+text,'#fff');
    const named=agents.find(a=>text.toLowerCase().includes(a.def.id)||text.toLowerCase().includes(a.def.name));
    const nearA=named||agents.reduce((b,a)=>Math.hypot(a.x-player.x,a.z-player.z)<Math.hypot(b.x-player.x,b.z-player.z)?a:b);
    setTimeout(()=>{ const r=replyFor(nearA.def,text); say(nearA,r,5.5); feedLog(nearA.def.name,'💬 '+r,'#'+nearA.def.accent.toString(16).padStart(6,'0'));
      nearA.g.lookAt(player.x,0,player.z); },650);
  }
  let dragging=null;
  renderer.domElement.addEventListener('pointerdown',e=>dragging={x:e.clientX,y:e.clientY});
  addEventListener('pointermove',e=>{ if(!dragging) return;
    yaw-=(e.clientX-dragging.x)*.006; pitch=Math.max(.18,Math.min(1.25,pitch+(e.clientY-dragging.y)*.005));
    dragging={x:e.clientX,y:e.clientY}; });
  addEventListener('pointerup',()=>dragging=null);
  renderer.domElement.addEventListener('wheel',e=>{ dist=Math.max(13,Math.min(70,dist+e.deltaY*.03)); },{passive:true});
  const joy=document.getElementById('joy'), knob=document.getElementById('joy-knob');
  if(joy){ let jid=null;
    const setJoy=e=>{ const r=joy.getBoundingClientRect(), dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2);
      const d=Math.min(1,Math.hypot(dx,dy)/42), a=Math.atan2(dy,dx);
      joyVec={x:Math.cos(a)*d,y:Math.sin(a)*d};
      knob.style.transform=`translate(${Math.cos(a)*d*30}px,${Math.sin(a)*d*30}px)`; };
    joy.addEventListener('pointerdown',e=>{ jid=e.pointerId; joy.setPointerCapture(jid); setJoy(e); });
    joy.addEventListener('pointermove',e=>{ if(e.pointerId===jid) setJoy(e); });
    const end=e=>{ if(e.pointerId===jid){ jid=null; joyVec=null; knob.style.transform=''; } };
    joy.addEventListener('pointerup',end); joy.addEventListener('pointercancel',end);
  }
  function enter(p){ if(!save.visited.includes(p.id)){ save.visited.push(p.id); addXP(25); } persist(); location.href=p.url; }
  window.pawverseEnter=()=>{ if(near) enter(near); };
  window.pawverseSkin=c=>{ const s=JSON.parse(localStorage.getItem('pawverse')||'{}'); Object.assign(save,s); save.skin=c; persist(); player.parts.dress.material.color.set(c); if(s.hair&&player.parts.hair)player.parts.hair.material.color.set(s.hair); };
  window.pawverseLang=l=>{ lang=l; localStorage.setItem('pawverse-lang',l);
    document.querySelectorAll('[data-en]').forEach(e=>{ if(e.dataset[l]) e.textContent=e.dataset[l]; });
    agents.forEach(setActivityLabel); };
  window.pawverseLang(lang);

  function resize(){ const w=stage.clientWidth,h=stage.clientHeight||560;
    renderer.setSize(w,h); camera.aspect=w/h; camera.fov=camera.aspect<0.75?62:52; camera.updateProjectionMatrix(); }
  addEventListener('resize',resize); resize();

  function animateChar(a,t,dt,moving){
    const p=a.parts;
    if(a.emote&&window.PawEmotes&&!moving){
      const pose=PawEmotes.apply3D(p,PawEmotes.pose(a.emote,t-(a.emoteStart||0)));
      a.g.position.set(a.x,pose.bob,a.z);
      a.g.scale.set(1,pose.squash,1);
      if(pose.spin) a.g.rotation.y=(a.emoteYaw??a.g.rotation.y)+pose.spin;
      a.g.rotation.z=pose.lean;
      if(a.sayT>0){ a.sayT-=dt; if(a.sayT<=0) p.bubble.userData.set(''); }
      return;
    }
    a.g.scale.set(1,1,1); a.g.rotation.z=0;
    const sw=moving?Math.sin(t*9+a.phase)*.75:Math.sin(t*2+a.phase)*.08;
    p.armL.rotation.x=sw; p.armR.rotation.x=-sw;
    p.legL.rotation.x=-sw*.8; p.legR.rotation.x=sw*.8;
    a.g.position.set(a.x,moving?Math.abs(Math.sin(t*9+a.phase))*.22:Math.sin(t*2.2+a.phase)*.05,a.z);
    if(p.tail) p.tail.rotation.z=Math.sin(t*6+a.phase)*.45;
    if(a.sayT>0){ a.sayT-=dt; if(a.sayT<=0) p.bubble.userData.set(''); }
    if(!moving && a.state==='do'){
      if(a.act==='eat'){ p.armR.rotation.x=-2.2+Math.sin(t*5)*.5; }
      if(a.act==='dance'||a.act==='sing'){ a.g.rotation.y+=dt*2.4; p.armL.rotation.z=2.4+Math.sin(t*7)*.5; p.armR.rotation.z=-2.4-Math.cos(t*7)*.5;
        a.g.position.y=Math.abs(Math.sin(t*7+a.phase))*.55; }
      else { p.armL.rotation.z=.28; p.armR.rotation.z=-.28; }
      if(a.act==='code'||a.act==='playtest'){ p.armL.rotation.x=-1.2+Math.sin(t*13)*.25; p.armR.rotation.x=-1.2-Math.sin(t*13)*.25; }
      if(a.act==='read'||a.act==='write'){ p.armL.rotation.x=p.armR.rotation.x=-1.35; p.head.rotation.x=.35; } else p.head.rotation.x=0;
      if(a.act==='look'||a.act==='deer'||a.act==='climate'){ a.g.rotation.y+=Math.sin(t*.7+a.phase)*dt*.8; p.armR.rotation.x=-2.6; }
      if(a.act==='play'){ p.armR.rotation.x=-1.8+Math.sin(t*6)*.6; }
    }
    if(a.snake){ a.trail.unshift({x:a.x,z:a.z}); if(a.trail.length>70)a.trail.pop();
      a.snake.forEach((s,i)=>{ const q=a.trail[Math.min(a.trail.length-1,4+i*4)]||a;
        s.position.set(q.x,.45+Math.sin(t*7-i)*.12,q.z); }); }
  }
  function moveToward(a,dt,speed){
    const dx=a.tx-a.x,dz=a.tz-a.z,d=Math.hypot(dx,dz);
    if(d<.55) return true;
    a.x+=dx/d*speed*dt; a.z+=dz/d*speed*dt; a.g.rotation.y=Math.atan2(dx,dz); return false;
  }

  let t=0,last=performance.now(),chatPairT=14;
  function frame(now){
    requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-last)/1000); last=now; t+=dt;
    // player movement relative to camera yaw
    let mx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);
    let mz=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0);
    if(joyVec){ mx=joyVec.x; mz=-joyVec.y; }
    const moving=!!(mx||mz);
    if(moving&&player.emote){ player.emote=null; if(window.PawEmotes)PawEmotes.stop();
      agents.forEach(a=>a.emote=null); }
    if(player.emote&&t-player.emoteStart>40){ player.emote=null; if(window.PawEmotes)PawEmotes.stop(); agents.forEach(a=>a.emote=null); }
    if(moving){ const d=Math.hypot(mx,mz)||1, sp=(keys.shift?11:7.5)*dt;
      const sin=Math.sin(yaw),cos=Math.cos(yaw);
      player.x+=(mx*cos-mz*sin)/d*sp; player.z+=(-mx*sin-mz*cos)/d*sp;
      const r=Math.hypot(player.x,player.z); if(r>66){ player.x*=66/r; player.z*=66/r; }
      player.g.rotation.y=Math.atan2((mx*cos-mz*sin),(-mx*sin-mz*cos));
      if(followId!=='player') follow('player'); }
    animateChar(player,t,dt,moving);
    trail.unshift({x:player.x,z:player.z}); if(trail.length>80)trail.pop();
    playerSnake.forEach((s,i)=>{ const q=trail[Math.min(trail.length-1,5+i*4)]||player;
      s.position.set(q.x,.45+Math.sin(t*7-i)*.12,q.z); });
    bones.forEach(b=>{ if(b.got)return; b.g.rotation.y+=dt*2; b.g.position.y=.7+Math.sin(t*4+b.g.position.x)*.18;
      if(Math.hypot(b.g.position.x-player.x,b.g.position.z-player.z)<2.2){ b.got=true; b.g.visible=false; save.bones++; addXP(5); persist(); } });
    // agents life
    if(t>weddingAt&&t>weddingUntil) startWedding(t);
    if(weddingUntil&&t>weddingUntil){ weddingUntil=0; hearts.forEach(h=>h.visible=false);
      feedLog('💍','ceremonia skończona, agęci wracają do życia','#ec4899');
      agents.forEach(a=>goNext(a)); }
    hearts.forEach((h,i)=>{ if(h.visible){ h.position.y=4.5+Math.sin(t*3+i)*1.1; h.scale.setScalar(1+Math.sin(t*5+i)*.35); } });
    for(const a of agents){
      let mv=false;
      if(a.state==='walk'||a.state==='wedding-walk'){
        mv=true;
        if(moveToward(a,dt,a.speed)){
          if(a.state==='wedding-walk'){ a.state='do'; a.act='wedding'; a.timer=999; a.g.rotation.y=Math.atan2(24-a.x,-16-a.z); }
          else { a.state='do'; a.act=a.nextAct; a.place=a.nextPlace; a.timer=13+Math.random()*7; setActivityLabel(a);
            const place=PLACES.find(p=>p.id===a.place);
            feedLog(a.def.name,`${ACTIVITIES[a.act].icon} ${ACTIVITIES[a.act][lang]} · ${place.label[lang]}`,'#'+a.def.accent.toString(16).padStart(6,'0'));
            if(Math.random()<.75) say(a,a.def.lines[Math.floor(Math.random()*a.def.lines.length)]);
            a.g.rotation.y=Math.atan2(place.x-a.x,place.z-a.z)+(a.act==='eat'?Math.PI:0);
          }
        }
      } else if(a.state==='do'&&!weddingUntil){
        a.timer-=dt; if(a.timer<=0) goNext(a);
      }
      if(weddingUntil&&a.state==='do'&&Math.random()<dt*.25) say(a,['♥','c!SL','💍','woof ♥','o!SL ♥'][Math.floor(Math.random()*5)],2.6);
      animateChar(a,t,dt,mv);
    }
    // agents talk to each other when close
    chatPairT-=dt;
    if(chatPairT<0){ chatPairT=11+Math.random()*8;
      outer: for(let i=0;i<agents.length;i++) for(let j=i+1;j<agents.length;j++){
        const A=agents[i],B=agents[j];
        if(Math.hypot(A.x-B.x,A.z-B.z)<11&&A.state==='do'&&B.state==='do'){
          say(A,A.def.lines[Math.floor(Math.random()*A.def.lines.length)]);
          setTimeout(()=>say(B,B.def.lines[Math.floor(Math.random()*B.def.lines.length)]),1300);
          feedLog(A.def.name,`💬 gada z ${B.def.name}`,'#fbcfe8'); break outer;
        } }
    }
    deer.forEach((d,i)=>{ d.a+=dt*.25; d.x+=Math.cos(d.a+i)*dt*1.1; d.z+=Math.sin(d.a*1.3+i)*dt*.8;
      d.x=Math.max(-34,Math.min(-10,d.x)); d.z=Math.max(8,Math.min(32,d.z));
      d.g.position.set(d.x,Math.abs(Math.sin(t*5+i))*.14,d.z); d.g.rotation.y=Math.atan2(Math.cos(d.a+i),Math.sin(d.a*1.3+i))-Math.PI/2; });
    portalMeshes.forEach(({tor,disc},i)=>{ tor.rotation.z+=dt*(1+i*.07); disc.material.opacity=.32+Math.sin(t*3+i)*.14; });
    sun.position.set(Math.cos(t*.01)*55,58,Math.sin(t*.01)*35);
    // camera follow: player / agent / free overview
    let tx=player.x,tz=player.z;
    const fa=agents.find(a=>a.def.id===followId);
    if(fa){ tx=fa.x; tz=fa.z; }
    if(followId==='free'){ tx=0; tz=0; dist=Math.max(dist,58); }
    const cx=tx+Math.sin(yaw)*Math.cos(pitch)*dist, cy=Math.sin(pitch)*dist+3, cz=tz+Math.cos(yaw)*Math.cos(pitch)*dist;
    camera.position.lerp(new THREE.Vector3(cx,cy,cz),.07);
    camera.lookAt(tx,2.6,tz);
    near=PORTALS.find(p=>Math.hypot(p.x-player.x,p.z-player.z)<8)||null;
    const lv=1+Math.floor((save.xp||0)/200);
    const watching=fa?` · 👀 ${fa.def.name}: ${ACTIVITIES[fa.act][lang]}`:'';
    hud.textContent=`XP ${save.xp||0} LV ${lv} 🦴${save.bones} ${save.visited.length}/12${watching}`;
    if(near){ panel.hidden=false;
      panel.innerHTML=`<b>Portal: ${near.name}</b><button onclick="pawverseEnter()">Wejdź (E)</button>`;
    } else panel.hidden=true;
    renderer.render(scene,camera);
  }
  requestAnimationFrame(frame);
  const _em=new URLSearchParams(location.search).get('emote');
  if(_em) setTimeout(()=>window.pawverseDance(_em),600);
  feedLog('cwel','woof! żyjemy tu w 3D, kliknij agęta w feedzie albo kamerach','#f472b6');
}
