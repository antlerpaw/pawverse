// Original hand-drawn-style cosmetic assets for Pawverse (no copied art).
// Every reward gets a real picture: banners are cloth flags with emblems,
// emotes are posed figures, trails are ribbons, wraps are patterned gear.
// Deterministic per name so a reward always looks the same everywhere:
// pass tiles, big preview, shop, locker and crew.
const PALETTES=[
 ['#ec4899','#7c2d12','#fde047'],['#38bdf8','#1e3a8a','#a5f3fc'],
 ['#a855f7','#2e1065','#f0abfc'],['#f59e0b','#78350f','#fef3c7'],
 ['#22c55e','#14532d','#bbf7d0'],['#ef4444','#450a0a','#fecaca'],
 ['#14b8a6','#042f2e','#99f6e4'],['#f97316','#431407','#fed7aa'],
 ['#6366f1','#1e1b4b','#c7d2fe'],['#eab308','#422006','#fef08a']];
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function emblem(name,c1,c2){
 const n=name.toLowerCase();
 if(/note|beat|song|music|combo|ss |encore|dj|bass|equalizer/.test(n))
  return `<path d="M92 118V62l34-8v52" stroke="${c2}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="80" cy="120" r="15" fill="${c2}"/><circle cx="114" cy="108" r="15" fill="${c2}"/>`;
 if(/brick|castle|house|tower|build/.test(n))
  return `<g fill="${c2}"><rect x="62" y="66" width="76" height="18"/><rect x="62" y="90" width="34" height="18"/><rect x="104" y="90" width="34" height="18"/><rect x="62" y="114" width="76" height="18"/></g>`;
 if(/storm|aurora|champion|victory|crown|royal|gold/.test(n))
  return `<path d="M58 122l-8-52 30 24 20-38 20 38 30-24-8 52Z" fill="${c2}"/><rect x="58" y="122" width="84" height="12" rx="6" fill="${c1}"/>`;
 if(/deer|antler/.test(n))
  return `<path d="M100 132V84M100 96C84 92 74 78 72 58M100 96c16-4 26-18 28-38M82 76l-14-8M118 76l14-8" stroke="${c2}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 if(/snake|serpent/.test(n))
  return `<path d="M64 124c36-34-20-30 14-58 24-20 52-4 58 14" stroke="${c2}" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="138" cy="78" r="6" fill="#111827"/>`;
 if(/rocket|turbo|boost/.test(n))
  return `<path d="M100 44c20 22 22 52 0 82-22-30-20-60 0-82Z" fill="${c2}"/><circle cx="100" cy="82" r="11" fill="${c1}"/><path d="M84 118l-14 24 22-8M116 118l14 24-22-8" fill="${c2}"/>`;
 // default: paw print
 return `<g fill="${c2}"><ellipse cx="100" cy="116" rx="27" ry="21"/><circle cx="66" cy="90" r="11"/><circle cx="88" cy="76" r="12"/><circle cx="112" cy="76" r="12"/><circle cx="134" cy="90" r="11"/></g>`;
}
function figure(c1,c2,pose){
 const arms=[[-38,-30,38,-46],[-44,6,44,-58],[-30,-52,30,-52],[-46,-18,20,20]][pose%4];
 const legs=[[-24,44,26,40],[-34,34,12,50],[-14,50,34,30],[-28,42,28,46]][pose%4];
 return `<g stroke-linecap="round"><circle cx="100" cy="52" r="17" fill="#ffd7ec"/>
 <path d="M86 40C74 30 70 52 78 66M114 40c12-10 16 12 8 26" stroke="#7c4a21" stroke-width="10" fill="none"/>
 <path d="M100 70v42" stroke="${c1}" stroke-width="17"/>
 <path d="M100 80l${arms[0]} ${arms[1]}M100 80l${arms[2]} ${arms[3]}" stroke="${c1}" stroke-width="11"/>
 <path d="M100 112l${legs[0]} ${legs[1]}M100 112l${legs[2]} ${legs[3]}" stroke="#1e293b" stroke-width="12"/>
 <circle cx="94" cy="50" r="2.6" fill="#222"/><circle cx="106" cy="50" r="2.6" fill="#222"/>
 <path d="M94 60q6 5 12 0" stroke="#9f1239" stroke-width="3" fill="none"/></g>`;
}
export function cosmeticSVG(kind,name='',opts={}){
 const h=hash(kind+name),[c1,c2,c3]=PALETTES[h%PALETTES.length];
 const uid='g'+h.toString(36);
 const bg=`<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
 <rect width="200" height="170" fill="url(#${uid})"/>
 <circle cx="168" cy="26" r="34" fill="#ffffff22"/><circle cx="24" cy="150" r="42" fill="#00000026"/>
 <path d="M0 150 Q50 128 100 146 T200 140 V170 H0Z" fill="#00000030"/>`;
 let art='';
 switch(kind){
  case 'banner': art=`<rect x="34" y="18" width="9" height="140" rx="4" fill="#5b3a1e"/><circle cx="38" cy="16" r="8" fill="${c3}"/>
   <path d="M43 26 Q100 8 162 30 V118 Q100 96 43 116Z" fill="${c2}" stroke="${c3}" stroke-width="5"/>
   <path d="M43 52 Q100 34 162 56M43 92 Q100 74 162 94" stroke="${c1}" stroke-width="9" fill="none" opacity=".75"/>
   <g transform="translate(24,-14) scale(.76)">${emblem(name,c1,c3)}</g>`;break;
  case 'emote': art=`<ellipse cx="100" cy="156" rx="52" ry="10" fill="#0006"/>${figure(c1,c3,h)}
   <path d="M36 44q8-12 16 0M148 36q8-12 16 0" stroke="${c3}" stroke-width="5" fill="none" stroke-linecap="round"/>`;break;
  case 'trail': art=`<path d="M14 138 C60 60 96 150 140 66 L186 30" stroke="${c3}" stroke-width="17" fill="none" stroke-linecap="round" opacity=".9"/>
   <path d="M14 152 C64 84 104 160 148 84" stroke="${c1}" stroke-width="10" fill="none" stroke-linecap="round"/>
   ${[0,1,2,3,4].map(i=>`<circle cx="${34+i*34}" cy="${118-(i%3)*26}" r="${5+i}" fill="#fff"/>`).join('')}${figure(c1,c3,h)}`;break;
  case 'wrap': art=`<g transform="rotate(-14 100 92)"><rect x="34" y="76" width="104" height="30" rx="12" fill="${c2}"/>
   <rect x="126" y="84" width="42" height="13" rx="6" fill="#111827"/><rect x="58" y="104" width="18" height="34" rx="7" fill="${c2}"/>
   <path d="M40 84l22 16M72 82l22 18M104 82l22 18" stroke="${c3}" stroke-width="8"/></g>
   <g transform="translate(-34,-38) scale(.62)">${emblem(name,c1,c3)}</g>`;break;
  case 'pickaxe': art=`<path d="M62 150L128 58" stroke="#8a5a2b" stroke-width="15" stroke-linecap="round"/>
   <path d="M58 62Q112 18 164 54Q116 52 96 86Q82 62 58 62Z" fill="${c3}" stroke="${c2}" stroke-width="5"/>
   <circle cx="126" cy="56" r="9" fill="${c1}"/>`;break;
  case 'glider': art=`<ellipse cx="100" cy="52" rx="52" ry="42" fill="${c1}"/><path d="M100 12v80M62 24q18 34 4 66M138 24q-18 34-4 66" stroke="${c3}" stroke-width="6" fill="none"/>
   <path d="M72 88l14 34M128 88l-14 34" stroke="#fff" stroke-width="4"/><rect x="80" y="120" width="40" height="28" rx="8" fill="#8a5a2b"/>${emblem(name,c2,c3).replaceAll('100','100')}`;break;
  case 'car': art=`<path d="M28 116q6-30 44-34l18-24h42l20 24q26 6 24 34Z" fill="${c1}"/>
   <path d="M66 82l16-18h30l16 18Z" fill="#bae6fd"/><circle cx="62" cy="120" r="17" fill="#111827"/><circle cx="62" cy="120" r="8" fill="${c3}"/>
   <circle cx="142" cy="120" r="17" fill="#111827"/><circle cx="142" cy="120" r="8" fill="${c3}"/>
   <path d="M14 96h34M8 112h30" stroke="${c3}" stroke-width="7" stroke-linecap="round"/>`;break;
  case 'build': art=`<rect x="30" y="24" width="140" height="124" rx="10" fill="#0b3b6e" stroke="${c3}" stroke-width="4"/>
   <path d="M30 56h140M30 88h140M30 120h140M66 24v124M102 24v124M138 24v124" stroke="#7dd3fc55" stroke-width="2"/>
   <path d="M58 122v-44l42-30 42 30v44M84 122v-28h32v28" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>`;break;
  case 'song': art=`<circle cx="86" cy="88" r="54" fill="#111827"/><circle cx="86" cy="88" r="38" fill="none" stroke="#ffffff33" stroke-width="3"/>
   <circle cx="86" cy="88" r="17" fill="${c1}"/><circle cx="86" cy="88" r="5" fill="#fff"/>
   <g transform="translate(52,-16) scale(.72)">${emblem('note '+name,c1,c3)}</g>`;break;
  case 'coins': art=`${[[70,112],[104,96],[82,70],[122,126]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="27" fill="#facc15" stroke="#a16207" stroke-width="6"/><text x="${x}" y="${y+9}" text-anchor="middle" font-size="27" font-weight="900" fill="#713f12">P</text>`).join('')}`;break;
  case 'skin': case 'outfit': art=`<ellipse cx="100" cy="158" rx="46" ry="9" fill="#0006"/>${figure(c1,c3,2)}
   <path d="M78 96h44l12 44H66Z" fill="${c1}"/><path d="M84 34q16-16 32 0l-6 12H90Z" fill="${c3}"/>`;break;
  case 'skin-style': case 'style': art=`${figure(c1,c3,h)}
   <path d="M72 44q28-30 56 0l4 16q-32-12-64 0Z" fill="${c3}"/>
   <path d="M74 56h52" stroke="${c1}" stroke-width="9" stroke-linecap="round"/>`;break;
  default: art=`<g transform="translate(0,2)">${emblem(name,c1,c3)}</g>`;
 }
 return `<svg viewBox="0 0 200 170" role="img" aria-label="${esc(name||kind)}" xmlns="http://www.w3.org/2000/svg">${bg}${art}</svg>`;
}
export const ASSET_KINDS=['banner','emote','trail','wrap','pickaxe','glider','car','build','song','coins','skin','skin-style'];
if(typeof window!=='undefined')window.PawAssets={cosmeticSVG,ASSET_KINDS};
