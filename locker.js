// PawLocker: shared battle-pass cosmetics for EVERY Pawverse mode and every
// antlerpaw game (same origin antlerpaw.github.io => shared localStorage).
// Cosmetic only, earned only, no real money. Design rule: every game supports
// battle-pass rewards + a customization system if it has cosmetics.
// Usage: <script src=".../pawverse/locker.js" data-game="rocket"></script>
// 3D modes read PawLocker.colors() / PawLocker.loadout() and apply in scene.
(function(){
'use strict';
var SKIN_COLORS={pink:['#f472b6','#7c2d12','#ec4899'],sky:['#38bdf8','#e0f2fe','#0284c7'],
 mint:['#34d399','#064e3b','#a7f3d0'],violet:['#7e22ce','#1e1b4b','#c084fc'],
 deer:['#92400e','#451a03','#f59e0b'],gold:['#f59e0b','#78350f','#fde68a'],
 kintsugi:['#181020','#f59e0b','#fde68a'],aurora:['#0ea5e9','#a855f7','#4ade80'],
 neonbeat:['#111827','#22d3ee','#f0abfc'],brickbuilder:['#dc2626','#facc15','#2563eb'],
 serpent:['#14532d','#84cc16','#facc15'],royalpup:['#7c3aed','#f59e0b','#fde68a'],
 turbo:['#ea580c','#111827','#38bdf8']};
var KIND_RULES=[[/trail/i,'trail'],[/emote/i,'emote'],[/banner/i,'banner'],[/wrap/i,'wrap'],
 [/pickaxe/i,'pickaxe'],[/glider/i,'glider'],[/song|anthem/i,'song'],[/blueprint/i,'build'],
 [/wheels|body|antenna/i,'car'],[/hat|cap|collar|tiara|ears|hairpin|scarf|wings|hood|visor|headphones/i,'style']];
var PALETTE=['#ec4899','#38bdf8','#4ade80','#f59e0b','#a855f7','#facc15','#22d3ee','#fb7185'];
function kindOf(name){for(var i=0;i<KIND_RULES.length;i++)if(KIND_RULES[i][0].test(name))return KIND_RULES[i][1];return 'style';}
function colorOf(name){var h=0;for(var i=0;i<name.length;i++)h=(h*31+name.charCodeAt(i))>>>0;return PALETTE[h%PALETTE.length];}
function parseCos(c){var i=c.indexOf(':');var name=i<0?c:c.slice(i+1);return{id:c,pass:i<0?'':c.slice(0,i),name:name,kind:kindOf(name),color:colorOf(name)};}
function load(){
 var s={};try{s=JSON.parse(localStorage.getItem('pawverse')||'{}');}catch(e){}
 if(!s||typeof s!=='object'||Array.isArray(s))s={};
 s.cosmetics=Array.isArray(s.cosmetics)?Array.from(new Set(s.cosmetics.filter(c=>typeof c==='string'&&/^(br|music|brick|snake|puppy|rocket):.+$/.test(c)))):[];
 if(!s.loadout||typeof s.loadout!=='object'||Array.isArray(s.loadout))s.loadout={};
 Object.keys(s.loadout).forEach(k=>{if(typeof s.loadout[k]!=='string')delete s.loadout[k]});
 s.equipped=typeof s.equipped==='string'&&Object.prototype.hasOwnProperty.call(SKIN_COLORS,s.equipped)?s.equipped:'pink';
 s.owned=Array.isArray(s.owned)?Array.from(new Set(s.owned.filter(function(id){return typeof id==='string'&&Object.prototype.hasOwnProperty.call(SKIN_COLORS,id)}))):[];
 if(s.owned.indexOf('pink')<0)s.owned.push('pink');
 if(s.owned.indexOf(s.equipped)<0)s.equipped='pink';
 // default loadout: latest owned cosmetic per kind (claim auto-equips too)
 s.cosmetics.map(parseCos).forEach(function(c){if(!s.loadout[c.kind])s.loadout[c.kind]=c.id;});
 return s;
}
function store(s){try{localStorage.setItem('pawverse',JSON.stringify(s));}catch(e){}}
function equip(cosId){if(typeof cosId!=='string')return{ok:false,why:'locked'};var s=load(),c=parseCos(cosId);
 if(s.cosmetics.indexOf(cosId)<0)return{ok:false,why:'locked'};
 s.loadout[c.kind]=cosId;store(s);applyCSS();renderBadge();return{ok:true,kind:c.kind};}
function loadout(){var s=load(),out={};
 Object.keys(s.loadout).forEach(function(k){out[k]=parseCos(s.loadout[k]);});return out;}
function colors(){var s=load(),sk=SKIN_COLORS[s.equipped]||SKIN_COLORS.pink,lo=loadout();
 return{dress:s.skin||sk[0],hair:s.hair||sk[1],accent:s.accent||sk[2],
  trail:lo.trail?lo.trail.color:sk[2],wrap:lo.wrap?lo.wrap.color:sk[0],
  banner:lo.banner?lo.banner.color:sk[2],car:lo.car?lo.car.color:sk[0]};}
function applyCSS(){if(typeof document==='undefined')return;var c=colors(),r=document.documentElement.style;
 r.setProperty('--paw-dress',c.dress);r.setProperty('--paw-hair',c.hair);
 r.setProperty('--paw-accent',c.accent);r.setProperty('--paw-trail',c.trail);
 r.setProperty('--paw-banner',c.banner);document.body&&document.body.setAttribute('data-paw-skin',load().equipped);}
var badgeEl=null,gameName='pawverse';
function renderBadge(){if(!badgeEl)return;var s=load(),lo=loadout(),c=colors();
 var bits=[s.equipped];['trail','emote','banner','wrap','pickaxe','car','build','song','style','glider']
  .forEach(function(k){if(lo[k])bits.push(lo[k].name);});
 badgeEl.title='🎒 '+bits.join(' · ');
 badgeEl.innerHTML='<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:'+c.dress+
  ';border:2px solid '+c.accent+';vertical-align:-2px"></span> 🎒 '+s.equipped+
  ' <button id="paw-emote" aria-label="EMOTE" title="EMOTE" style="background:'+c.accent+';color:#fff;border:0;border-radius:50%;width:28px;height:28px;padding:0;font-size:14px;line-height:1;vertical-align:-8px;cursor:pointer">💃</button>';
 var b=badgeEl.querySelector('#paw-emote');
 if(b)b.onclick=function(){var e=lo.emote?lo.emote.name:'Tail Wag Emote';
  badgeEl.setAttribute('data-emote',e);
  if(window.PawEmotes){PawEmotes.wheel(function(id){if(window.pawverseDance)pawverseDance(id);});return;}
  b.title='💃 '+e;setTimeout(renderBadge,1600);};
}
function badge(game){if(typeof document==='undefined')return;gameName=game||gameName;
 if(document.getElementById('paw-locker-badge')){badgeEl=document.getElementById('paw-locker-badge');renderBadge();return;}
 badgeEl=document.createElement('div');badgeEl.id='paw-locker-badge';
 badgeEl.setAttribute('data-game',gameName);
 badgeEl.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;max-width:92vw;overflow:hidden;'+
  'white-space:nowrap;text-overflow:ellipsis;background:rgba(10,6,24,.88);color:#fff;border:2px solid var(--paw-accent,#ec4899);'+
  'border-radius:999px;padding:3px 8px;font:700 11px system-ui,sans-serif';
 document.body.appendChild(badgeEl);applyCSS();renderBadge();}
function demoSeed(){ // explicit test fixture only
 var s=load();s.equipped='aurora';s.owned=['pink','aurora'];
 s.cosmetics=['br:Aurora Trail','br:Victory Howl Emote','br:Champion Banner','br:Storm Wrap',
  'br:Crystal Paw Pickaxe','br:Paw Balloon Glider','music:Aurora Anthem','brick:Kintsugi Castle Blueprint',
  'rocket:Turbo Body','puppy:Royal Tiara'];
 s.loadout={};s.cosmetics.map(parseCos).forEach(function(c){s.loadout[c.kind]=c.id;});
 store(s);return s;}
var api={load:load,store:store,equip:equip,loadout:loadout,colors:colors,parseCos:parseCos,
 kindOf:kindOf,applyCSS:applyCSS,badge:badge,demoSeed:demoSeed,SKIN_COLORS:SKIN_COLORS};
if(typeof globalThis!=='undefined')globalThis.PawLocker=api;
if(typeof document!=='undefined'){
 var cur=document.currentScript;
 var game=(cur&&cur.getAttribute('data-game'))||'pawverse';

 var start=function(){applyCSS();if(!(cur&&cur.hasAttribute('data-no-badge')))badge(game);};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
}
})();
