// PawEmotes: Fortnite-style emotes for Pawverse. Emote wheel (B / V /
// EMOTE button), the 3D model actually DANCES (arms, legs, head, tail,
// spin, bounce - procedural, original), each dance has its own music
// loop (WebAudio synth, original), party/agents nearby join in synced,
// moving / firing / jumping cancels. Locked emotes come from battle
// passes / shop (locker cosmetics), earned only, no real money.
// Usage: <script src=".../pawverse/emotes.js"></script> then
// PawEmotes.wheel(cb), PawEmotes.play(id), PawEmotes.pose(id,t),
// PawEmotes.apply3D(parts,pose), PawEmotes.css(id,t) for 2D/SVG.
(function(){
'use strict';
// pattern: pose generator key. notes: semitone loop over root. bpm.
var EMOTES=[
 {id:'tail-wag', name:'Tail Wag', icon:'🐶', rarity:'COMMON', color:'#f472b6', bpm:112, pattern:'wag', free:true, notes:[0,4,7,4,0,4,7,12]},
 {id:'bone-wave', name:'Bone Wave', icon:'🦴', rarity:'COMMON', color:'#e7e5e4', bpm:100, pattern:'wave', free:true, notes:[0,0,7,7,9,9,7,4]},
 {id:'victory-howl', name:'Victory Howl', icon:'🐺', rarity:'EPIC', color:'#a855f7', bpm:96, pattern:'howl', match:/victory howl/i, notes:[0,7,12,7,0,7,12,15]},
 {id:'aura', name:'Aura', icon:'✨', rarity:'EPIC', color:'#c084fc', bpm:88, pattern:'aura', match:/aura emote/i, shop:'aura', notes:[0,3,7,10,12,10,7,3]},
 {id:'dj-paw', name:'DJ Paw', icon:'🎧', rarity:'EPIC', color:'#22d3ee', bpm:128, pattern:'dj', match:/dj paw|head bob|air drum|encore/i, notes:[0,0,12,0,3,3,10,12]},
 {id:'puppy-spin', name:'Puppy Spin', icon:'🌀', rarity:'RARE', color:'#38bdf8', bpm:120, pattern:'spin', match:/puppy spin|slither|coil/i, notes:[0,5,7,12,7,5,0,5]},
 {id:'deer-dodge', name:'Deer Dodge', icon:'🦌', rarity:'RARE', color:'#f59e0b', bpm:132, pattern:'dodge', match:/deer dodge|boost emote|flip reset|aerial/i, notes:[0,7,0,7,5,12,5,7]},
 {id:'kiss-kiss', name:'Kiss Kiss', icon:'💋', rarity:'LEGENDARY', color:'#fb7185', bpm:104, pattern:'kiss', match:/kiss kiss|crown (pup|howl)|blueprint reveal|goal explosion/i, notes:[0,4,9,7,4,9,12,9]},
];
// Keep the authored catalog intact, but sanitize the runtime copy so damaged
// catalog entries cannot break startup, ownership checks, or wheel rendering.
var DEFAULT_EMOTES=EMOTES.filter(function(e){return e&&typeof e==='object'&&!Array.isArray(e)&&typeof e.id==='string';}).map(function(e){return Object.assign({},e,{notes:Array.isArray(e.notes)?e.notes.slice():[]});});
function cleanText(value,fallback,max){return typeof value==='string'&&value.length>0?value.slice(0,max):fallback;}
function normalizeEmotes(values){
 if(!Array.isArray(values))return DEFAULT_EMOTES.map(function(e){return Object.assign({},e,{notes:e.notes.slice()});});
 var seen=Object.create(null),out=[];
 values.slice(0,64).forEach(function(raw,i){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return;
  var base=DEFAULT_EMOTES.find(function(e){return e.id===raw.id;});
  var id=cleanText(raw.id,base&&base.id,64);
  if(!id||seen[id])return;
  // Only known authored ids are playable; duplicate ids never shadow defaults.
  if(!base)return;
  seen[id]=true;
  var notes=Array.isArray(raw.notes)?raw.notes.slice(0,16).map(function(n){return Number.isFinite(n)?Math.max(-24,Math.min(24,n)):0;}):base.notes.slice();
  if(!notes.length)notes=base.notes.slice();
  var bpm=Number.isFinite(raw.bpm)?Math.max(40,Math.min(240,raw.bpm)):base.bpm;
  out.push(Object.assign({},base,{name:cleanText(raw.name,base.name,80),icon:cleanText(raw.icon,base.icon,16),rarity:cleanText(raw.rarity,base.rarity,24),color:/^#[0-9a-f]{6}$/i.test(raw.color)?raw.color:base.color,pattern:base.pattern,bpm:bpm,notes:notes,free:raw.free===true||base.free,shop:typeof raw.shop==='string'&&raw.shop.length<=64?raw.shop:base.shop,match:base.match}));
 });
 return out.length?out:DEFAULT_EMOTES.map(function(e){return Object.assign({},e,{notes:e.notes.slice()});});
}
EMOTES=normalizeEmotes(EMOTES);
function byId(id){if(typeof id!=='string'||id.length>64)return EMOTES[0];for(var i=0;i<EMOTES.length;i++)if(EMOTES[i].id===id)return EMOTES[i];return EMOTES[0];}
function save(){try{var s=JSON.parse(localStorage.getItem('pawverse')||'{}');return s&&typeof s==='object'&&!Array.isArray(s)?s:{};}catch(e){return{};}}
function owned(e,s){
 s=s||save();
 if(!e||typeof e!=='object')return false;
 if(e.free)return true;
 if(typeof location!=='undefined'&&/[?&](cosmetics|emote)=demo/.test(location.search))return true;
 var skins=Array.isArray(s.owned)?s.owned.filter(function(x){return typeof x==='string'&&x.length<=64;}):[];
 if(e.shop&&skins.indexOf(e.shop)>=0)return true;
 var cosmetics=Array.isArray(s.cosmetics)?s.cosmetics.filter(function(x){return typeof x==='string'&&x.length<=512;}):[];
 var cos=cosmetics.join(' | ');
 return !!(e.match&&e.match.test(cos));
}
function unlocked(){var s=save();return EMOTES.map(function(e){return{id:e.id,name:e.name,icon:e.icon,rarity:e.rarity,color:e.color,owned:owned(e,s)};});}
// ---- pose: pure, t seconds since emote start. All angles radians. ----
// {bob:bodyY, spin:addedYawRate integral handled by caller via spinT,
//  lean, squash, armL:{x,z}, armR:{x,z}, legL, legR, head:{x,z}, tail}
function pose(id,t){
 t=Number.isFinite(t)?Math.max(-1000000,Math.min(1000000,t)):0;
 var e=byId(id), beat=t*e.bpm/60, ph=beat*Math.PI*2, s=Math.sin, c=Math.cos;
 var p={bob:0,spin:0,lean:0,squash:1,armL:{x:0,z:.28},armR:{x:0,z:-.28},legL:0,legR:0,head:{x:0,z:0},tail:s(ph*2)*.6,beat:beat};
 switch(e.pattern){
  case 'wag': // happy puppy: bounce, tail wag fast, paws up alternating
   p.bob=Math.abs(s(ph))*.34; p.squash=1-Math.abs(c(ph))*.08;
   p.armL={x:-2.4+s(ph)*.7,z:.7}; p.armR={x:-2.4-s(ph)*.7,z:-.7};
   p.legL=s(ph)*.5; p.legR=-s(ph)*.5; p.head.z=s(ph)*.22; p.tail=s(ph*3)*.9; break;
  case 'wave': // one paw waves, other on hip, side step
   p.bob=Math.abs(s(ph*.5))*.16; p.lean=s(ph*.5)*.14;
   p.armR={x:-2.9,z:-.5+s(ph*2)*.55}; p.armL={x:.3,z:1.15};
   p.legL=s(ph*.5)*.35; p.legR=-s(ph*.5)*.35; p.head.z=-s(ph*.5)*.16; break;
  case 'howl': // head back howl on beat 1, chest out, arms wide, slow spin
   var h=Math.max(0,s(ph*.5)); p.bob=h*.22; p.spin=t*.9;
   p.head.x=-.65*h; p.armL={x:-.6*h,z:.4+1.9*h}; p.armR={x:-.6*h,z:-.4-1.9*h};
   p.lean=-.18*h; p.legL=.18; p.legR=-.18; p.tail=s(ph)*.4; break;
  case 'aura': // floating aura: slow rise, arms orbit, full spin
   p.bob=.45+s(ph*.5)*.3; p.spin=t*1.6; p.squash=1+s(ph)*.05;
   p.armL={x:s(ph)*1.6,z:1.5+c(ph)*.6}; p.armR={x:-s(ph)*1.6,z:-1.5+c(ph)*.6};
   p.legL=.4+s(ph*.5)*.3; p.legR=.4-s(ph*.5)*.3; p.head.x=s(ph*.5)*.2; break;
  case 'dj': // head bob hard, one paw on headphone, other scratches
   p.bob=Math.abs(s(ph))*.26; p.head.x=Math.abs(s(ph))*.45; p.squash=1-Math.abs(s(ph))*.1;
   p.armL={x:-2.7,z:.95}; p.armR={x:-1.5+s(ph*2)*.8,z:-.35};
   p.legL=s(ph)*.55; p.legR=-s(ph)*.55; p.lean=s(ph)*.1; break;
  case 'spin': // puppy spin: fast twirl, arms out, hops
   p.spin=t*6.2; p.bob=Math.abs(s(ph*1.5))*.5;
   p.armL={x:s(ph*1.5)*.8,z:2.5}; p.armR={x:-s(ph*1.5)*.8,z:-2.5};
   p.legL=.5; p.legR=-.5; p.head.z=.3; p.tail=s(ph*4)*1; break;
  case 'dodge': // deer dodge: side hops, duck, antler arms
   var d=s(ph*.5); p.bob=Math.abs(c(ph*.5))*.42; p.lean=d*.34; p.squash=1-Math.abs(d)*.12;
   p.armL={x:-2.9+d*.5,z:.9}; p.armR={x:-2.9-d*.5,z:-.9};
   p.legL=d*.8; p.legR=-d*.8; p.head.z=d*.3; break;
  case 'kiss': // blow kisses: paw to mouth then throw, hearts, sway
   var k=(beat%2)/2, throwK=k<.5?k*2:(1-k)*2;
   p.bob=Math.abs(s(ph*.5))*.2; p.lean=s(ph*.5)*.12; p.spin=s(ph*.25)*.5;
   p.armR={x:-1.1-throwK*1.7,z:-.3-throwK*.9}; p.armL={x:-.8,z:1.2};
   p.head.z=s(ph*.5)*.2; p.head.x=-throwK*.25; p.legL=s(ph*.5)*.3; p.legR=-s(ph*.5)*.3; break;
 }
 // stawy rig: łokcie/kolana/kręgosłup/szyja/nadgarstki/kostki/uszy
 p.elbowL=-.35-Math.max(0,s(ph))*.95; p.elbowR=-.35-Math.max(0,-s(ph))*.95;
 if(e.pattern==='wave')p.elbowR=-.25+s(ph*2)*.65;
 if(e.pattern==='kiss')p.elbowR=-2.15+throwK*1.9;
 if(e.pattern==='dj')p.elbowR=-.5-Math.abs(s(ph*2))*1.1;
 p.wristL=s(ph*2)*.7; p.wristR=-s(ph*2)*.7;
 p.kneeL=.15+Math.max(0,-c(ph))*1.05; p.kneeR=.15+Math.max(0,c(ph))*1.05;
 if(e.pattern==='dodge'){p.kneeL=.3+Math.abs(d)*.9;p.kneeR=.3+Math.abs(d)*.9;}
 p.ankleL=-p.legL*.55; p.ankleR=-p.legR*.55;
 p.spineYaw=s(ph)*.28; p.hipsYaw=-s(ph)*.16;
 p.spineX=p.lean*.4+Math.abs(s(ph))*.12; p.chestX=-p.spineX*.6;
 p.earL=c(ph)*.55; p.earR=-c(ph)*.55;
 return p;
}
// apply to a 3D character parts bag {armL,armR,legL,legR,head,tail}
// returns {bob,spin,squash} for the group transform (caller owns baseY/yaw)
function apply3D(parts,p){
 p=p&&typeof p==='object'?p:pose(EMOTES[0].id,0);
 if(!parts)return p;
 if(parts.bones&&typeof PawRig!=='undefined'){PawRig.dance(parts.bones,p);return p;}
 if(parts.armL){parts.armL.rotation.x=p.armL.x;parts.armL.rotation.z=p.armL.z;}
 if(parts.armR){parts.armR.rotation.x=p.armR.x;parts.armR.rotation.z=p.armR.z;}
 if(parts.legL)parts.legL.rotation.x=p.legL;
 if(parts.legR)parts.legR.rotation.x=p.legR;
 if(parts.head){parts.head.rotation.x=p.head.x;parts.head.rotation.z=p.head.z;}
 if(parts.tail)parts.tail.rotation.z=p.tail;
 return p;
}
// CSS transform for 2D/SVG podium models (lobby)
function css(id,t,scale){
 scale=Number.isFinite(scale)?Math.max(0,Math.min(10,scale)):1;
 var p=pose(id,t), k=scale||1;
 var rot=(p.lean*55+p.head.z*20+(id==='puppy-spin'||id==='aura'?Math.sin(p.spin)*30:0));
 return 'translate('+(p.lean*36*k).toFixed(1)+'px,'+(-p.bob*72*k).toFixed(1)+'px) rotate('+rot.toFixed(1)+'deg) scale(1.14,'+(p.squash*1.14).toFixed(3)+')';
}
// ---- music: original synth loop per emote ----
var AC=null,musicTimer=null,musicId=null;
function noteFreq(root,semi){return root*Math.pow(2,semi/12);}
function playMusic(id){
 stopMusic();
 if(typeof window==='undefined')return;
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();}catch(e){return;}
 if(AC.state==='suspended')AC.resume();
 var e=byId(id),root=261.63,step=0,beatMs=60000/e.bpm/2;musicId=id;
 var tick=function(){
  if(musicId!==id)return;
  var semi=e.notes[step%e.notes.length],bar=Math.floor(step/8)%2;
  var o=AC.createOscillator(),g=AC.createGain();
  o.type=bar?'triangle':'square';o.frequency.value=noteFreq(root,semi);
  g.gain.setValueAtTime(.055,AC.currentTime);
  g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+beatMs/1000*.92);
  o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+beatMs/1000);
  if(step%2===0){var b=AC.createOscillator(),bg=AC.createGain(); // kick-ish bass
   b.type='sine';b.frequency.setValueAtTime(130,AC.currentTime);
   b.frequency.exponentialRampToValueAtTime(55,AC.currentTime+.14);
   bg.gain.setValueAtTime(.14,AC.currentTime);
   bg.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.16);
   b.connect(bg).connect(AC.destination);b.start();b.stop(AC.currentTime+.17);}
  step++;
 };
 tick();musicTimer=setInterval(tick,beatMs);
}
function stopMusic(){musicId=null;if(musicTimer){clearInterval(musicTimer);musicTimer=null;}}
// ---- state ----
var current=null; // {id,start}
function play(id,opts){
 opts=opts||{};
 var e=byId(id);
 if(!owned(e)&&!opts.force)return{ok:false,why:'locked',emote:e};
 current={id:e.id,start:(typeof performance!=='undefined'?performance.now():Date.now())/1000};
 if(opts.music!==false)playMusic(e.id);
 if(typeof document!=='undefined'){
  document.body&&document.body.setAttribute('data-paw-emote',e.id);
  hearts(e);
 }
 return{ok:true,emote:e};
}
function stop(){current=null;stopMusic();
 if(typeof document!=='undefined'&&document.body)document.body.removeAttribute('data-paw-emote');}
function active(){return current?{id:current.id,t:((typeof performance!=='undefined'?performance.now():Date.now())/1000)-current.start}:null;}
function hearts(e){ // floating notes/hearts burst, Fortnite-style feedback
 if(!document.body)return;
 var box=document.getElementById('paw-emote-fx');
 if(!box){box=document.createElement('div');box.id='paw-emote-fx';
  box.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden';
  document.body.appendChild(box);}
 for(var i=0;i<14;i++){var s=document.createElement('span');
  s.textContent=['♪','♥','★',e.icon][i%4];
  s.style.cssText='position:absolute;left:'+(38+Math.random()*24)+'%;bottom:22%;font-size:'+(20+Math.random()*22)+'px;color:'+e.color+';text-shadow:0 2px 8px #0009;transition:all 1.6s ease-out;opacity:1';
  box.appendChild(s);
  (function(el){requestAnimationFrame(function(){el.style.bottom=(55+Math.random()*30)+'%';
   el.style.left=(30+Math.random()*40)+'%';el.style.opacity='0';el.style.transform='rotate('+(Math.random()*70-35)+'deg)';});
   setTimeout(function(){el.remove();},1700);})(s);}
}
// ---- wheel UI ----
var wheelEl=null,wheelCb=null;
function wheel(cb){
 if(typeof document==='undefined')return;
 wheelCb=cb||null;
 closeWheel();
 var list=unlocked();
 wheelEl=document.createElement('div');wheelEl.id='paw-emote-wheel';
 wheelEl.setAttribute('role','dialog');wheelEl.setAttribute('aria-label','Emote wheel');
 wheelEl.style.cssText='position:fixed;inset:0;z-index:10000;display:grid;place-items:center;background:rgba(8,4,20,.55);backdrop-filter:blur(3px)';
 var R=Math.min(innerWidth,innerHeight)*.34;
 var html='<div style="position:relative;width:'+(R*2+96)+'px;height:'+(R*2+96)+'px;max-width:94vw;max-height:94vw">';
 html+='<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:#fff;font:1000 20px system-ui;text-shadow:0 2px 10px #000">💃 EMOTES<div style="font-size:12px;opacity:.85">B / tap outside = close · move = cancel</div></div>';
 list.forEach(function(e,i){
  var a=i/list.length*Math.PI*2-Math.PI/2,x=Math.cos(a)*R,y=Math.sin(a)*R;
  html+='<button data-emote="'+e.id+'" '+(e.owned?'':'data-locked="1"')+' aria-label="'+e.name+(e.owned?'':' locked')+'" style="position:absolute;left:calc(50% + '+x+'px);top:calc(50% + '+y+'px);transform:translate(-50%,-50%);width:86px;height:86px;border-radius:50%;border:3px solid '+e.color+';background:'+(e.owned?'rgba(16,8,36,.92)':'rgba(30,30,40,.92)')+';color:#fff;cursor:pointer;font:800 11px system-ui;box-shadow:0 8px 24px #000a;'+(e.owned?'':'opacity:.55;filter:grayscale(.7)')+'">'
   +'<span style="font-size:30px;display:block">'+(e.owned?e.icon:'🔒')+'</span>'+e.name+'<span style="display:block;font-size:8px;color:'+e.color+'">'+e.rarity+'</span></button>';
 });
 html+='</div>';
 wheelEl.innerHTML=html;
 wheelEl.addEventListener('pointerdown',function(ev){
  var b=ev.target.closest&&ev.target.closest('[data-emote]');
  if(!b){closeWheel();return;}
  var id=b.getAttribute('data-emote');
  if(b.hasAttribute('data-locked')){b.animate([{transform:'translate(-50%,-50%) translateX(-4px)'},{transform:'translate(-50%,-50%) translateX(4px)'}],{duration:160,iterations:2});return;}
  closeWheel();
  var r=play(id);
  if(wheelCb)wheelCb(id,r);
 });
 document.body.appendChild(wheelEl);
 return wheelEl;
}
function closeWheel(){if(wheelEl){wheelEl.remove();wheelEl=null;}}
function wheelOpen(){return !!wheelEl;}
var api={EMOTES:EMOTES,byId:byId,owned:owned,unlocked:unlocked,pose:pose,apply3D:apply3D,
 css:css,play:play,stop:stop,active:active,wheel:wheel,closeWheel:closeWheel,wheelOpen:wheelOpen,
 playMusic:playMusic,stopMusic:stopMusic};
if(typeof globalThis!=='undefined')globalThis.PawEmotes=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();
