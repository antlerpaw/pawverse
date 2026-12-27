// PawRig: prawdziwy szkielet modeli Pawverse (kości + stawy, FK).
// hips > spine > chest > neck > head > earL/earR
// chest > shoulder > elbow > wrist (ręka w 3 segmentach)
// hips > hip > knee > ankle (noga w 3 segmentach)
// hips > tail1 > tail2 > tail3 (ogon segmentowy)
// Animacje: rest / idle / walk / aim / dance (pose z emotes.js).
// Użycie: PawRig.create(THREE,{kind,dress,hair,skin,accent,scale})
//   -> {group,bones,parts,materials}; PawRig.walk(bones,t,amt) itd.
(function(){
'use strict';
var BONES=['hips','spine','chest','neck','head','earL','earR',
 'shoulderL','elbowL','wristL','shoulderR','elbowR','wristR',
 'hipL','kneeL','ankleL','hipR','kneeR','ankleR','tail1','tail2','tail3'];
function create(THREE,o){
 o=o||{};
 var kind=o.kind||'puppygirl', dress=o.dress==null?0xec4899:o.dress,
     hair=o.hair==null?0x7c2d12:o.hair, skin=o.skin==null?0xffd9b3:o.skin,
     accent=o.accent==null?0xec4899:o.accent;
 var M=function(c){return new THREE.MeshStandardMaterial({color:c,roughness:.65});};
 var mats={dress:M(dress),hair:M(hair),skin:M(skin),accent:M(accent),
           dark:M(0x26324a),white:M(0xffffff),gold:M(0xffd166),brown:M(0x9a6224),pink:M(0xf9a8d4)};
 var g=new THREE.Group(), bones={}, parts={};
 function bone(name,parent,x,y,z){var b=new THREE.Group();b.name='bone:'+name;
  b.position.set(x,y,z);parent.add(b);bones[name]=b;return b;}
 function mesh(parent,geo,m,x,y,z){var o2=new THREE.Mesh(geo,m);o2.position.set(x||0,y||0,z||0);
  o2.castShadow=true;parent.add(o2);return o2;}
 function sph(parent,r,m,x,y,z,sx,sy,sz){var s=mesh(parent,new THREE.SphereGeometry(r,18,14),m,x,y,z);
  s.scale.set(sx||1,sy||1,sz||1);return s;}
 function cyl(parent,r1,r2,h,m,x,y,z){return mesh(parent,new THREE.CylinderGeometry(r1,r2,h,12),m,x,y,z);}
 function box(parent,sx,sy,sz,m,x,y,z){return mesh(parent,new THREE.BoxGeometry(sx,sy,sz),m,x,y,z);}
 // --- szkielet ---
 var hips=bone('hips',g,0,1.55,0);
 var spine=bone('spine',hips,0,.32,0);
 var chest=bone('chest',spine,0,.42,0);
 var neck=bone('neck',chest,0,.48,0);
 var head=bone('head',neck,0,.22,0);
 bone('earL',head,-.55,.42,0); bone('earR',head,.55,.42,0);
 ['L','R'].forEach(function(s){
  var side=s==='L'?-1:1;
  var sh=bone('shoulder'+s,chest,side*.68,.34,0);
  var el=bone('elbow'+s,sh,0,-.62,0);
  bone('wrist'+s,el,0,-.56,0);
  var hp=bone('hip'+s,hips,side*.32,-.08,0);
  var kn=bone('knee'+s,hp,0,-.72,0);
  bone('ankle'+s,kn,0,-.68,0);
 });
 var t1=bone('tail1',hips,0,.05,-.42); t1.rotation.x=.9;
 var t2=bone('tail2',t1,0,-.42,0); var t3=bone('tail3',t2,0,-.4,0);
 // --- meshe na kościach ---
 box(hips,.78,.5,.55,mats.dress,0,.05,0);                       // miednica
 var skirt=cyl(hips,.46,.88,.68,mats.dress,0,-.14,0); parts.dress=skirt;
 cyl(spine,.46,.55,.55,mats.dress,0,.2,0);                      // brzuch
 cyl(chest,.55,.47,.62,mats.dress,0,.18,0);                     // klatka
 parts.torso=chest.children[chest.children.length-1];
 sph(head,.68,mats.skin,0,.34,0);                               // głowa
 var hairM=sph(head,.74,mats.hair,0,.55,-.13,1,.8,1); parts.hair=hairM;
 sph(head,.085,mats.dark,-.26,.38,.62); sph(head,.085,mats.dark,.26,.38,.62);
 sph(head,.11,mats.pink,-.4,.18,.55); sph(head,.11,mats.pink,.4,.18,.55);
 ['L','R'].forEach(function(s){
  cyl(bones['shoulder'+s],.17,.14,.62,mats.skin,0,-.31,0);    // ramię
  sph(bones['shoulder'+s],.16,mats.dress,0,-.04,0);           // rękaw
  cyl(bones['elbow'+s],.13,.11,.56,mats.skin,0,-.28,0);       // przedramię
  sph(bones['wrist'+s],.17,mats.accent,0,-.1,0);              // łapa
  cyl(bones['hip'+s],.2,.16,.72,mats.skin,0,-.36,0);          // udo
  cyl(bones['knee'+s],.15,.12,.68,mats.skin,0,-.34,0);        // łydka
  sph(bones['ankle'+s],.24,mats.accent,0,-.08,.16,1,.62,1.35);// but
 });
 cyl(t1,.13,.16,.46,mats.hair,0,-.21,0);
 cyl(t2,.11,.13,.44,mats.hair,0,-.2,0);
 sph(t3,.17,mats.hair,0,-.18,0);
 if(kind==='puppygirl'||kind==='puppy'){
  // cwel = puppygirl PIES, nie kot: długie klapnięte uszy na kościach earL/R
  ['L','R'].forEach(function(s){var side=s==='L'?-1:1;
   sph(bones['ear'+s],.4,mats.brown,side*.14,-.42,0,.55,1.5,.4);
   sph(bones['ear'+s],.27,mats.pink,side*.12,-.4,.16,.4,1.2,.28);});
  sph(head,.32,mats.white,0,.12,.55,1.15,.78,.8);              // pyszczek
  sph(head,.12,mats.dark,0,.24,.84);                           // nos psa
  sph(head,.27,M(0xec4899),.3,.95,.28); sph(head,.27,M(0xec4899),.62,.95,.28); // kokarda
  var collar=mesh(neck,new THREE.TorusGeometry(.42,.1,10,24),M(0xec4899),0,.02,.05);
  collar.rotation.x=Math.PI/2.2;
  var tag=cyl(chest,.06,.06,.4,mats.gold,0,.28,.55); tag.rotation.z=Math.PI/2;
  [-.2,.2].forEach(function(x){sph(chest,.1,mats.gold,x,.35,.55);sph(chest,.1,mats.gold,x,.21,.55);});
 }
 if(kind==='deer'){
  ['L','R'].forEach(function(s){var side=s==='L'?-1:1;
   var an=cyl(bones['ear'+s],.06,.1,1.35,M(0xe8d8b0),side*.18,.55,0); an.rotation.z=side*-.5;
   var br=cyl(bones['ear'+s],.045,.065,.75,M(0xe8d8b0),side*.55,.85,0); br.rotation.z=side*-1.1;
   var ear=mesh(bones['ear'+s],new THREE.ConeGeometry(.24,.65,10),M(0xa9744f),side*.3,.05,0);
   ear.rotation.z=side*-1.2;});
  [-.28,.28].forEach(function(x){
   var gl=mesh(head,new THREE.TorusGeometry(.23,.04,8,20),mats.dark,x,.38,.64);});
  sph(head,.17,M(0x8a5638),0,.14,.6,1,.75,.7);
 }
 if(kind==='novelist'){
  cyl(head,.58,.74,.7,M(0x4c1d95),0,1.05,0);
  cyl(head,1,1,.11,M(0x4c1d95),0,.74,0);
  var book=box(bones.wristL,.85,1.15,.22,M(0x7e22ce),0,-.35,.3);
  book.rotation.set(-.5,.3,.2); parts.book=book;
  box(bones.wristL,.72,.98,.05,M(0xfff7ed),0,-.33,.43).rotation.set(-.5,.3,.2);
 }
 if(kind==='mofumofu'){
  for(var i=0;i<7;i++){var a=i/7*Math.PI*2;
   sph(head,.4,M(0xe0f2fe),Math.cos(a)*.52,.88+((i%3)*.13),Math.sin(a)*.48);}
  sph(head,.48,mats.white,0,1.25,0);
  ['L','R'].forEach(function(s){var side=s==='L'?-1:1;
   mesh(bones['ear'+s],new THREE.ConeGeometry(.22,.65,10),M(0xbae6fd),side*.1,.25,0);});
  var umb=mesh(bones.wristR,new THREE.ConeGeometry(1.45,.5,18),M(0x38bdf8),0,1.15,0);
  parts.umbrella=umb;
  cyl(bones.wristR,.05,.05,1.6,M(0x334155),0,.35,0);
 }
 if(o.scale)g.scale.setScalar(o.scale);
 // aliasy zgodności ze starym kodem (armL/legL/head/tail = kości)
 parts.bones=bones; parts.armL=bones.shoulderL; parts.armR=bones.shoulderR;
 parts.legL=bones.hipL; parts.legR=bones.hipR; parts.head=head; parts.tail=t1;
 rest(bones);
 return {group:g,bones:bones,parts:parts,materials:mats};
}
function set(b,x,y,z){if(b)b.rotation.set(x||0,y||0,z||0);}
function rest(b){
 set(b.hips);set(b.spine);set(b.chest);set(b.neck);set(b.head);
 set(b.earL,0,0,.14);set(b.earR,0,0,-.14);
 set(b.shoulderL,0,0,.28);set(b.shoulderR,0,0,-.28);
 set(b.elbowL,-.25);set(b.elbowR,-.25);set(b.wristL);set(b.wristR);
 set(b.hipL);set(b.hipR);set(b.kneeL,.06);set(b.kneeR,.06);
 set(b.ankleL,-.06);set(b.ankleR,-.06);
 set(b.tail1,.9);set(b.tail2,.25);set(b.tail3,.25);
}
// chód: biodra, kolana zginają się tylko w fazie przenoszenia, łokcie
// pracują przeciwnie, kręgosłup skręca, uszy i ogon falują.
function walk(b,t,amt){
 amt=amt==null?1:amt; var ph=t*9,s=Math.sin(ph),c=Math.cos(ph);
 set(b.hipL,s*.78*amt); set(b.hipR,-s*.78*amt);
 set(b.kneeL,(.12+Math.max(0,-c)*1.15)*amt); set(b.kneeR,(.12+Math.max(0,c)*1.15)*amt);
 set(b.ankleL,(-s*.5-Math.max(0,-c)*.4)*amt); set(b.ankleR,(s*.5-Math.max(0,c)*.4)*amt);
 set(b.shoulderL,-s*.72*amt,0,.28); set(b.shoulderR,s*.72*amt,0,-.28);
 set(b.elbowL,(-.45-Math.max(0,s)*.75)*amt); set(b.elbowR,(-.45-Math.max(0,-s)*.75)*amt);
 set(b.wristL,s*.3*amt); set(b.wristR,-s*.3*amt);
 set(b.hips,0,s*.1*amt,c*.045*amt);
 set(b.spine,0,-s*.14*amt); set(b.chest,.06*amt,-s*.2*amt);
 set(b.neck,0,s*.12*amt); set(b.head,-.04*amt,s*.08*amt,s*.05*amt);
 set(b.earL,c*.4*amt,0,.14+s*.16*amt); set(b.earR,-c*.4*amt,0,-.14+s*.16*amt);
 set(b.tail1,.9,Math.sin(ph*.9)*.5*amt); set(b.tail2,.25,Math.sin(ph*.9-.7)*.55*amt);
 set(b.tail3,.25,Math.sin(ph*.9-1.4)*.6*amt);
 return Math.abs(c)*.16*amt; // bob bioder
}
function idle(b,t,phase){
 phase=phase||0; var s=Math.sin(t*2+phase);
 rest(b);
 set(b.chest,s*.035,Math.sin(t*.7+phase)*.08);
 set(b.head,Math.sin(t*1.3+phase)*.06,Math.sin(t*.55+phase)*.22,s*.05);
 set(b.shoulderL,s*.09,0,.28+s*.04); set(b.shoulderR,-s*.09,0,-.28-s*.04);
 set(b.elbowL,-.3+s*.12); set(b.elbowR,-.3-s*.12);
 set(b.earL,s*.12,0,.14); set(b.earR,-s*.12,0,-.14);
 var wag=Math.sin(t*6+phase)*.45;
 set(b.tail1,.9,wag); set(b.tail2,.25,Math.sin(t*6+phase-.7)*.5);
 set(b.tail3,.25,Math.sin(t*6+phase-1.4)*.55);
 return s*.04;
}
function aim(b){ // prawa ręka do przodu z bronią, lewa podpiera
 set(b.shoulderR,-1.35,0,-.12); set(b.elbowR,-.18); set(b.wristR,-.1);
 set(b.shoulderL,-1.05,.5,.55); set(b.elbowL,-.85);
 set(b.chest,.05,-.28); set(b.head,0,.24);
}
// taniec: pose z emotes.js (rozszerzona o łokcie/kolana/kręgosłup/...)
function dance(b,p){
 set(b.shoulderL,p.armL.x,0,p.armL.z); set(b.shoulderR,p.armR.x,0,p.armR.z);
 set(b.elbowL,p.elbowL==null?-.4:p.elbowL); set(b.elbowR,p.elbowR==null?-.4:p.elbowR);
 set(b.wristL,p.wristL||0,0,(p.wristL||0)*.6); set(b.wristR,p.wristR||0,0,-(p.wristR||0)*.6);
 set(b.hipL,p.legL); set(b.hipR,p.legR);
 set(b.kneeL,p.kneeL==null?.2:p.kneeL); set(b.kneeR,p.kneeR==null?.2:p.kneeR);
 set(b.ankleL,p.ankleL||0); set(b.ankleR,p.ankleR||0);
 set(b.hips,0,p.hipsYaw||0,p.lean*.55);
 set(b.spine,(p.spineX||0),p.spineYaw||0,p.lean*.3);
 set(b.chest,(p.chestX||0),-(p.spineYaw||0)*.7,-p.lean*.2);
 set(b.neck,(p.head.x)*.45,0,p.head.z*.5);
 set(b.head,p.head.x*.75,0,p.head.z);
 set(b.earL,p.earL||0,0,.14+(p.earL||0)*.5); set(b.earR,p.earR||0,0,-.14-(p.earR||0)*.5);
 set(b.tail1,.9,p.tail); set(b.tail2,.25,p.tail*.85); set(b.tail3,.25,p.tail*.7);
}
var api={BONES:BONES,create:create,rest:rest,walk:walk,idle:idle,aim:aim,dance:dance};
if(typeof globalThis!=='undefined')globalThis.PawRig=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();
