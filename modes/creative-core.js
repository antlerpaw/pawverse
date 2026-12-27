// PawCreative core: user modes + Verse-like PawLang scripting (safe whitelist).
export const KEY='pawverseCreativeV1';
export const TEMPLATES={
 'coin-run':{name:'Coin Run',icon:'🪙',color:'#f59e0b',desc:'Collect coins, reach the paw goal.',script:`# PawLang Creative (Verse-like)
when start:
  message "Collect every coin!"
  goal coins 5
when collect coin:
  score +10
when timer 60:
  message "Hurry, puppy!"
when checkpoint:
  banner "Checkpoint!"
  score +5`},
 'deer-dash':{name:'Deer Dash',icon:'🦌',color:'#16a34a',desc:'Dodge deer, grab bones, escape.',script:`when start:
  message "Dodge the deer!"
  gravity 0.55
  speed 4.2
when collect bone:
  score +25
when hit deer:
  score -15
  message "Ouch! Deer!"`},
 'bone-build':{name:'Bone Build',icon:'🦴',color:'#ec4899',desc:'Build a path with blocks and bones.',script:`when start:
  message "Build to the goal"
  goal score 50
when collect bone:
  score +20
when win:
  message "PawCreative win!"`}
};
const blank=()=>Array.from({length:8},(_,y)=>y===7?'############':'............');
export function defaultMode(template='coin-run'){
 const g=blank();g[6]='.S..C..C..G.';g[5]='....##......';g[4]='..C....C....';g[3]='......D.....';
 if(template==='deer-dash'){g[6]='.S.B.D.B.DG.';g[4]='..##....##..'}
 if(template==='bone-build'){g[6]='.S..B..B..G.';g[5]='...##..##...'}
 g[2]='.....T.H....';
 const t=TEMPLATES[template]||TEMPLATES['coin-run'];
 return {id:'',title:t.name+' by cwel',author:'cwel',template,color:t.color,icon:t.icon,desc:t.desc,grid:g,script:t.script,published:false,updated:Date.now()};
}
export const slug=s=>String(s||'mode').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,48)||'mode';
export function validateMode(m){
 const errors=[];if(!m||typeof m!=='object')return['mode missing'];
 if(!String(m.title||'').trim())errors.push('title required');
 if(!TEMPLATES[m.template])errors.push('unknown template');
 if(!Array.isArray(m.grid)||m.grid.length!==8||m.grid.some(r=>typeof r!=='string'||r.length!==12||/[^.#CBD SGTH]/.test(r.replace(/ /g,''))))errors.push('grid must be 8x12 tiles . # C B D S G T H');
 const flat=(m.grid||[]).join('');if(!flat.includes('S'))errors.push('start S required');if(!flat.includes('G'))errors.push('goal G required');
 const c=compileScript(m.script||'');errors.push(...c.errors);return errors;
}
export function compileScript(src){
 const rules=[],errors=[];let event=null;
 String(src).split(/\r?\n/).forEach((raw,i)=>{
  const line=raw.trim();if(!line||line.startsWith('#'))return;
  let m=line.match(/^when (start|win|lose|jump|checkpoint|collect coin|collect bone|collect heart|hit deer|timer \d+):$/);
  if(m){event=m[1];rules.push({event,actions:[]});return}
  if(!event){errors.push(`line ${i+1}: action before when`);return}
  m=line.match(/^(message|banner|score|goal|gravity|speed|spawn|teleport|music|time)\s+(.+)$/);
  if(!m){errors.push(`line ${i+1}: unknown PawLang action`);return}
  const[,kind,arg]=m;
  if((kind==='message'||kind==='banner')&&!/^"[^"<>]{1,80}"$/.test(arg))errors.push(`line ${i+1}: message/banner needs quoted text`);
  if(kind==='score'&&!/^[+-]\d{1,4}$/.test(arg))errors.push(`line ${i+1}: score +N or -N`);
  if(kind==='goal'&&!/^(coins|score) \d{1,4}$/.test(arg))errors.push(`line ${i+1}: goal coins N or goal score N`);
  if((kind==='gravity'||kind==='speed')&&!/^\d+(\.\d+)?$/.test(arg))errors.push(`line ${i+1}: ${kind} number`);
  if(kind==='spawn'&&!/^(coin|bone|deer|heart)$/.test(arg))errors.push(`line ${i+1}: spawn coin|bone|deer|heart`);
  if(kind==='teleport'&&arg!=='start')errors.push(`line ${i+1}: teleport start`);
  if(kind==='music'&&!/^(paw|rave|calm|off)$/.test(arg))errors.push(`line ${i+1}: music paw|rave|calm|off`);
  if(kind==='time'&&!/^\d{1,3}$/.test(arg))errors.push(`line ${i+1}: time seconds`);
  rules[rules.length-1].actions.push({kind,arg});
 });
 if(!rules.length)errors.push('script needs a when block');
 return{rules,errors};
}
export function loadModes(store=globalThis.localStorage){
 try{const a=JSON.parse(store?.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(m=>!validateMode(m).length):[]}catch{return[]}
}
export function publishMode(mode,store=globalThis.localStorage){
 const m={...mode,title:String(mode.title).trim().slice(0,60),author:String(mode.author||'creator').trim().slice(0,24)||'creator',published:true,updated:Date.now()};
 m.id=m.id||slug(m.title)+'-'+Math.random().toString(36).slice(2,7);
 const errors=validateMode(m);if(errors.length)throw new Error(errors.join('; '));
 const all=loadModes(store).filter(x=>x.id!==m.id);all.unshift(m);store?.setItem(KEY,JSON.stringify(all.slice(0,50)));return m;
}
export function encodeMode(m){return btoa(unescape(encodeURIComponent(JSON.stringify(m)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
export function decodeMode(code){const s=code.replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(escape(atob(s))))}

export const DEVICES={T:{name:'Checkpoint Device',icon:'🚩'},H:{name:'Heart Device',icon:'💖'},C:{name:'Coin Device',icon:'🪙'},D:{name:'Deer Spawner',icon:'🦌'}};
export function modeStats(m,store=globalThis.localStorage){try{return JSON.parse(store?.getItem(KEY+'Stats')||'{}')[m.id]||{plays:0,wins:0,likes:0}}catch{return{plays:0,wins:0,likes:0}}}
export function bumpStat(id,k,store=globalThis.localStorage){try{const all=JSON.parse(store?.getItem(KEY+'Stats')||'{}');all[id]=all[id]||{plays:0,wins:0,likes:0};all[id][k]++;store?.setItem(KEY+'Stats',JSON.stringify(all));return all[id]}catch{return null}}
