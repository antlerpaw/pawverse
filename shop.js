import { isRecord, readSave, writeSave } from './save.js';
// Pawverse shop / skins / battle pass / locker.
// Cosmetic only: PawCoins are earned in game, never sold. No lootboxes,
// no pay-to-win, no real money anywhere (DAO rule).
export const SKINS=[
 {id:'pink', name:'Puppy Pink', dress:'#f472b6', hair:'#7c2d12', accent:'#ec4899', price:0, rarity:'Common'},
 {id:'sky', name:'Mofumofu Sky', dress:'#38bdf8', hair:'#e0f2fe', accent:'#0284c7', price:200, rarity:'Rare'},
 {id:'mint', name:'Mint Paw', dress:'#34d399', hair:'#064e3b', accent:'#a7f3d0', price:200, rarity:'Rare'},
 {id:'violet', name:'Novelist Violet', dress:'#7e22ce', hair:'#1e1b4b', accent:'#c084fc', price:400, rarity:'Epic'},
 {id:'deer', name:'Deer Scout', dress:'#92400e', hair:'#451a03', accent:'#f59e0b', price:400, rarity:'Epic'},
 {id:'gold', name:'Golden Bone', dress:'#f59e0b', hair:'#78350f', accent:'#fde68a', price:800, rarity:'Legendary'},
 {id:'kintsugi', name:'Kintsugi Night', dress:'#181020', hair:'#f59e0b', accent:'#fde68a', price:1200, rarity:'Legendary'},
 {id:'aurora', name:'Aurora Paw', dress:'#0ea5e9', hair:'#a855f7', accent:'#4ade80', price:0, rarity:'BR Pass', passOnly:true},
 {id:'neonbeat', name:'Neon Beat', dress:'#111827', hair:'#22d3ee', accent:'#f0abfc', price:0, rarity:'Music Pass', passOnly:true},
 {id:'brickbuilder', name:'Brick Builder', dress:'#dc2626', hair:'#facc15', accent:'#2563eb', price:0, rarity:'Brick Pass', passOnly:true},
 {id:'serpent', name:'Serpent Queen', dress:'#14532d', hair:'#84cc16', accent:'#facc15', price:0, rarity:'Snake Pass', passOnly:true},
 {id:'royalpup', name:'Royal Puppy', dress:'#7c3aed', hair:'#f59e0b', accent:'#fde68a', price:0, rarity:'Puppy Pass', passOnly:true},
 {id:'turbo', name:'Turbo Paw', dress:'#ea580c', hair:'#111827', accent:'#38bdf8', price:0, rarity:'Rocket Pass', passOnly:true},
];
export const PASS_PRICE=500; // PawCoins, earned only
export const TIER_XP=200;
// Six mode passes (separate like Fortnite BR / Music / Lego passes).
// Rewards are real cosmetics per mode, not only coins.
const R=(kind,name,extra={})=>({kind,name,...extra});
export const PASSES=[
 {id:'br',icon:'🏆',name:'Battle Royale Pass',xpSource:'harvesting, loot, eliminations, top 5',skin:'aurora',
  free:[R('banner','Paw Island Banner'),R('coins','50 PawCoins',{coins:50}),R('emote','Bone Wave Emote'),R('trail','Storm Trail'),R('coins','150 PawCoins',{coins:150}),R('pickaxe','Wooden Paw Pickaxe'),R('banner','Victory Banner'),R('emote','Deer Dodge Emote'),R('trail','Aurora Trail'),R('coins','300 PawCoins',{coins:300})],
  premium:[R('skin-style','Aurora Hood'),R('glider','Paw Balloon Glider'),R('emote','Crown Pup Emote'),R('wrap','Storm Wrap'),R('coins','250 PawCoins',{coins:250}),R('pickaxe','Crystal Paw Pickaxe'),R('banner','Champion Banner'),R('trail','Champion Trail'),R('emote','Victory Howl'),R('skin','Aurora Paw skin',{skin:'aurora'})]},
 {id:'music',icon:'🎵',name:'Music Pass',xpSource:'Paw Rhythm clears, full combo, grades',skin:'neonbeat',
  free:[R('banner','Beat Banner'),R('coins','50 PawCoins',{coins:50}),R('emote','Head Bob Emote'),R('trail','Note Trail'),R('song','Paw Night Song',{song:'paw-night'}),R('skin-style','Neon Headphones'),R('banner','Combo Banner'),R('emote','Air Drum Emote'),R('trail','Rainbow Beat Trail'),R('coins','300 PawCoins',{coins:300})],
  premium:[R('skin-style','Laser Visor'),R('song','Mofumofu Rave Song',{song:'mofumofu-rave'}),R('emote','DJ Paw Emote'),R('wrap','Equalizer Wrap'),R('coins','250 PawCoins',{coins:250}),R('trail','Bass Drop Trail'),R('banner','SS Banner'),R('emote','Encore Emote'),R('song','Aurora Anthem',{song:'aurora-anthem'}),R('skin','Neon Beat skin',{skin:'neonbeat'})]},
 {id:'brick',icon:'🧱',name:'Brick Pass',xpSource:'PawCraft building, mining, crafting',skin:'brickbuilder',
  free:[R('banner','Brick Banner'),R('coins','50 PawCoins',{coins:50}),R('emote','Stack Emote'),R('trail','Brick Trail'),R('build','Paw House Blueprint'),R('skin-style','Builder Cap'),R('banner','Castle Banner'),R('emote','Hammer Time Emote'),R('build','Deer Tower Blueprint'),R('coins','300 PawCoins',{coins:300})],
  premium:[R('skin-style','Golden Hard Hat'),R('build','Kintsugi Castle Blueprint'),R('emote','Crane Lift Emote'),R('wrap','Brick Wrap'),R('coins','250 PawCoins',{coins:250}),R('trail','Stud Trail'),R('banner','Master Builder Banner'),R('build','Sky Paw Blueprint'),R('emote','Blueprint Reveal'),R('skin','Brick Builder skin',{skin:'brickbuilder'})]},
 {id:'snake',icon:'🐍',name:'Snake Pass',xpSource:'Snake modes, apples, mode clears',skin:'serpent',
  free:[R('banner','Apple Banner'),R('coins','50 PawCoins',{coins:50}),R('emote','Slither Emote'),R('trail','Scale Trail'),R('skin-style','Apple Hat'),R('banner','11226 Banner'),R('emote','Coil Emote'),R('trail','Golden Apple Trail'),R('skin-style','Serpent Scarf'),R('coins','300 PawCoins',{coins:300})],
  premium:[R('skin-style','Emerald Crown'),R('trail','Rainbow Scale Trail'),R('emote','Hypno Snake Emote'),R('wrap','Scale Wrap'),R('coins','250 PawCoins',{coins:250}),R('banner','Mode Master Banner'),R('emote','Apple Feast Emote'),R('trail','Star Serpent Trail'),R('skin-style','Serpent Wings'),R('skin','Serpent Queen skin',{skin:'serpent'})]},
 {id:'puppy',icon:'🐶',name:'Puppygirl Pass',xpSource:'Puppygirl and Hybrid bones, wins',skin:'royalpup',
  free:[R('banner','Bone Banner'),R('coins','50 PawCoins',{coins:50}),R('emote','Tail Wag Emote'),R('trail','Heart Trail'),R('skin-style','Bone Hairpin'),R('banner','Deer Park Banner'),R('emote','Puppy Spin Emote'),R('trail','Paw Print Trail'),R('skin-style','Pink Collar'),R('coins','300 PawCoins',{coins:300})],
  premium:[R('skin-style','Royal Tiara'),R('emote','Crown Howl Emote'),R('trail','Royal Heart Trail'),R('wrap','Puppy Wrap'),R('coins','250 PawCoins',{coins:250}),R('banner','Polikula Banner'),R('emote','Kiss Kiss Emote'),R('skin-style','Golden Ears'),R('trail','Aurora Paw Trail'),R('skin','Royal Puppy skin',{skin:'royalpup'})]},
 {id:'rocket',icon:'🚀',name:'Rocket Pass',xpSource:'Rocket Paw goals and wins',skin:'turbo',
  free:[R('banner','Goal Banner'),R('coins','50 PawCoins',{coins:50}),R('emote','Boost Emote'),R('trail','Boost Trail'),R('car','Paw Wheels'),R('banner','Champion Banner'),R('emote','Flip Reset Emote'),R('trail','Flame Trail'),R('car','Bone Antenna'),R('coins','300 PawCoins',{coins:300})],
  premium:[R('car','Turbo Body'),R('trail','Aurora Boost Trail'),R('emote','Goal Explosion Paw'),R('wrap','Turbo Wrap'),R('coins','250 PawCoins',{coins:250}),R('car','Golden Wheels'),R('banner','Grand Champion Banner'),R('emote','Aerial Emote'),R('trail','Star Boost Trail'),R('skin','Turbo Paw skin',{skin:'turbo'})]},
];
export function passSource(p,pl){
 if(!pl)return p.xpSource;
 return {br:'zbieranie materiałów, łupy, eliminacje i pierwsza piątka',music:'ukończone utwory w Paw Rhythm, pełne kombinacje i oceny',
  brick:'budowanie, wydobycie i wytwarzanie w PawCraft',snake:'punkty i zwycięstwa w Snake',
  puppy:'kości w Puppygirl i Hybrid, zwycięstwa',rocket:'gole i zwycięstwa w Rocket Paw'}[p.id];
}
export const passById=id=>PASSES.find(p=>p.id===id)||PASSES[0];
// Detailed pass menu like Fortnite (fandom): reward PAGES, each page unlocks by
// claiming N more rewards OR reaching a level, plus BONUS rewards page after
// claiming everything, auto-claim toggle, quest + victory reward notes.
export const PASS_PAGES=[{page:1,tiers:[1,2],claimReq:0,levelReq:1},{page:2,tiers:[3,4],claimReq:3,levelReq:3},{page:3,tiers:[5,6],claimReq:7,levelReq:5},{page:4,tiers:[7,8],claimReq:11,levelReq:7},{page:5,tiers:[9,10],claimReq:15,levelReq:9}];
export const BONUS_REWARDS={
 br:[R('style','Aurora Super Style'),R('glider','Champion Balloon Style'),R('emote','Super Howl Emote')],
 music:[R('style','Neon Super Style'),R('song','Bonus Paw Anthem',{song:'aurora-anthem'}),R('emote','Super DJ Emote')],
 brick:[R('style','Brick Super Style'),R('build','Golden Castle Blueprint'),R('emote','Super Stack Emote')],
 snake:[R('style','Serpent Super Style'),R('trail','Super Scale Trail'),R('emote','Super Coil Emote')],
 puppy:[R('style','Royal Super Style'),R('trail','Super Heart Trail'),R('emote','Super Spin Emote')],
 rocket:[R('style','Turbo Super Style'),R('car','Super Turbo Wheels'),R('emote','Super Boost Emote')]};
export const claimedCount=(save,id='br')=>{ensureShop(save);const st=save.passes[passById(id).id];return st.claimedFree.length+st.claimedPremium.length};
export const pageUnlocked=(save,page,id='br')=>{const pg=PASS_PAGES[page-1];return !!pg&&(claimedCount(save,id)>=pg.claimReq||passTier(save,id)>=pg.levelReq)};
export const bonusUnlocked=(save,id='br')=>claimedCount(save,id)>=20;
export function claimBonus(save,n,id='br'){ensureShop(save);const p=passById(id),st=save.passes[p.id];st.claimedBonus=st.claimedBonus||[];
 if(p.id!==id||!Number.isInteger(n))return{ok:false,why:'bonus'};
 const r=(BONUS_REWARDS[p.id]||[])[n-1];if(!r)return{ok:false,why:'bonus'};if(!bonusUnlocked(save,p.id))return{ok:false,why:'claim-all'};
 if(st.claimedBonus.includes(n))return{ok:false,why:'claimed'};st.claimedBonus.push(n);
 const cos=p.id+':'+r.name;if(!save.cosmetics.includes(cos))save.cosmetics.push(cos);save.loadout[cosmeticKind(r.name)]=cos;return{ok:true,reward:r}}
export function setAutoClaim(save,id,on){ensureShop(save);save.passes[passById(id).id].autoClaim=!!on;return save}
export function claimAll(save,id='br'){
 ensureShop(save);
 let n=0;
 for(let t=1;t<=10;t++)for(const track of ['free','premium']){
  if(grantTier(save,t,track,id).ok)n++;
 }
 return n;
}
export function autoClaimPass(save,id='br'){
 return save.passes?.[id]?.autoClaim===true?claimAll(save,id):0;
}
export const PASS_TIERS=PASSES[0].free.map((free,i)=>({tier:i+1,free,premium:PASSES[0].premium[i]}));
export function cosmeticKind(name){const n=name.toLowerCase();
 if(n.includes('trail'))return 'trail'; if(n.includes('emote'))return 'emote';
 if(n.includes('banner'))return 'banner'; if(n.includes('wrap'))return 'wrap';
 if(n.includes('pickaxe'))return 'pickaxe'; if(n.includes('glider'))return 'glider';
 if(n.includes('song')||n.includes('anthem'))return 'song';
 if(n.includes('blueprint'))return 'build';
 if(/wheels|body|antenna/.test(n))return 'car'; return 'style';}
export const skinById=id=>SKINS.find(s=>s.id===id)||SKINS[0];
const count = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;
const addCount = (a, b) => Math.min(Number.MAX_SAFE_INTEGER, count(a) + count(b));
const knownSkin = id => typeof id === 'string' && SKINS.some(s => s.id === id);
function claims(values, max = 10) {
 return Array.isArray(values) ? [...new Set(values.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= max))] : [];
}
export function ensureShop(save){
 if(!isRecord(save)) save={};
 save.xp=count(save.xp);
 save.bones=count(save.bones);
 save.coins=save.coins===undefined ? 300 : count(save.coins);
 save.coinsEarned=count(save.coinsEarned);
 for(const key of ['owned','cosmetics','songs','visited','questClaimed']){
  save[key]=Array.isArray(save[key]) ? [...new Set(save[key].filter(x=>typeof x==='string'))] : [];
 }
 save.owned=save.owned.filter(knownSkin);
 save.cosmetics=save.cosmetics.filter(x=>/^(br|music|brick|snake|puppy|rocket):.+$/.test(x));
 save.songs=save.songs.filter(x=>['paw-night','mofumofu-rave','aurora-anthem'].includes(x));
 if(!save.owned.includes('pink'))save.owned.push('pink');
 if(!save.owned.includes(save.equipped))save.equipped='pink';
 for(const key of ['modeXp','loadout','passes','stats','lobby']){
  if(!isRecord(save[key]))save[key]={};
 }
 for(const [key,value] of Object.entries(save.loadout))if(typeof value!=='string')delete save.loadout[key];
 for(const [key,xp] of Object.entries(save.modeXp))save.modeXp[key]=count(xp);
 // Legacy BR used total XP. Credit only the part not already assigned to another pass, once.
 if(!Object.hasOwn(save.modeXp,'br')){
  const assigned=Object.values(save.modeXp).reduce((sum,xp)=>sum+xp,0);
  save.modeXp.br=Math.max(0,save.xp-assigned);
 }
 // Unlocked songs are account progress, never link state: derive them
 // from claimed Music Pass cosmetics so old saves heal themselves.
 save.songs=save.songs||[];
 for(const [cos,song] of [['music:Paw Night Song','paw-night'],['music:Mofumofu Rave Song','mofumofu-rave'],['music:Aurora Anthem','aurora-anthem']])
  if(save.cosmetics.includes(cos)&&!save.songs.includes(song))save.songs.push(song);
 for(const {id} of PASSES){
  if(!isRecord(save.passes[id]))save.passes[id]={};
  const st=save.passes[id];
  st.premium=st.premium===true;
  st.autoClaim=st.autoClaim===true;
  st.claimedFree=claims(st.claimedFree);
  st.claimedPremium=claims(st.claimedPremium);
  st.claimedBonus=claims(st.claimedBonus,3);
 }
 const br=save.passes.br;
 br.premium ||= save.passPremium===true;
 for(const key of ['claimedFree','claimedPremium']){
  br[key]=claims([...br[key],...claims(save[key])]);
  save[key]=br[key];
 }
 save.passPremium=br.premium;
 if(!PASSES.some(p=>p.id===save.passTab))save.passTab='br';
 // Earn: 1 PawCoin per 10 XP + 2 per bone collected, converted once.
 const target=Math.min(Number.MAX_SAFE_INTEGER,Math.floor(save.xp/10)+save.bones*2);
 if(target>(save.coinsEarned||0)){save.coins=addCount(save.coins,target-save.coinsEarned);save.coinsEarned=target;}
 return save;
}
export const passXp=(save,id='br')=>ensureShop(save).modeXp[passById(id).id]||0;
export const passTier=(save,id='br')=>Math.min(10,1+Math.floor(passXp(save,id)/TIER_XP));
export function addModeXp(save,id,n){
 if(!PASSES.some(p=>p.id===id)||!count(n))return save;
 ensureShop(save);
 save.xp=addCount(save.xp,n);
 save.modeXp[id]=addCount(save.modeXp[id]||0,n);
 ensureShop(save);
 autoClaimPass(save,id);
 return save;
}
export function loadProgress(){
 const save=ensureShop(readSave());
 for(const {id} of PASSES)if(save.passes[id].autoClaim)autoClaimPass(save,id);
 return save;
}
export function awardProgress(id,xp,{bones=0,stats={}}={}){
 const save=loadProgress();
 save.bones+=count(bones);
 for(const [key,value] of Object.entries(stats))save.stats[key]=count(save.stats[key])+count(value);
 if(id==='world')save.xp+=count(xp);
 else addModeXp(save,id,xp);
 writeSave(ensureShop(save));
 return save;
}
export function buySkin(save,id){
 ensureShop(save); const s=skinById(id);
 if(s.id!==id)return{ok:false,why:'skin'};
 if(save.owned.includes(id))return{ok:false,why:'owned'};
 if(s.passOnly)return{ok:false,why:'pass-only'};
 if(save.coins<s.price)return{ok:false,why:'coins'};
 save.coins-=s.price; save.owned.push(id); return{ok:true};
}
export function equipSkin(save,id){
 ensureShop(save); if(!save.owned.includes(id))return{ok:false,why:'locked'};
 const s=skinById(id); save.equipped=id; save.skin=s.dress; save.hair=s.hair; save.accent=s.accent;
 return{ok:true,skin:s};
}
export function buyPass(save,id='br'){
 if(!PASSES.some(p=>p.id===id))return{ok:false,why:'pass'};
 ensureShop(save); const st=save.passes[id];
 if(st.premium)return{ok:false,why:'owned'};
 if(save.coins<PASS_PRICE)return{ok:false,why:'coins'};
 save.coins-=PASS_PRICE; st.premium=true; if(id==='br')save.passPremium=true; autoClaimPass(save,id); return{ok:true};
}
export function claimTier(save,tier,track,id='br'){
 ensureShop(save);
 return grantTier(save,tier,track,id);
}
function grantTier(save,tier,track,id){
 const p=passById(id),st=save.passes[p.id];
 if(p.id!==id||!Number.isInteger(tier)||!['free','premium'].includes(track))return{ok:false,why:'tier'};
 const r=(track==='premium'?p.premium:p.free)[tier-1]; if(!r)return{ok:false,why:'tier'};
 if((save.modeXp[p.id]||0)<(tier-1)*TIER_XP)return{ok:false,why:'xp'};
 if(track==='premium'&&!st.premium)return{ok:false,why:'premium'};
 const claimed=track==='premium'?st.claimedPremium:st.claimedFree;
 if(claimed.includes(tier))return{ok:false,why:'claimed'};
 if(r.coins)save.coins=addCount(save.coins,r.coins);
 if(r.skin&&!save.owned.includes(r.skin))save.owned.push(r.skin);
 const cos=p.id+':'+r.name; if(!save.cosmetics.includes(cos))save.cosmetics.push(cos);
 if(r.song&&!save.songs.includes(r.song))save.songs.push(r.song);
 if(!r.coins&&!r.skin)save.loadout[cosmeticKind(r.name)]=cos;
 claimed.push(tier);
 if(p.id==='br'){save.claimedFree=st.claimedFree;save.claimedPremium=st.claimedPremium;}
 return{ok:true,reward:r};
}
// Match displayed names regardless of case, accents, or surrounding whitespace.
export function matchesLockerName(name, query){
 const normalize=value=>value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ł/g,'l').trim();
 return normalize(name).includes(normalize(query));
}
// Unknown acquisition dates sort after dated items, with a stable name fallback.
export function sortLockerItems(items, mode, dates, id, name){
 const byName=(a,b)=>name(a).localeCompare(name(b), undefined, {sensitivity:'base'}) || id(a).localeCompare(id(b));
 return [...items].sort((a,b)=>{
  if(mode==='date'){
   const time=x=>{const n=Date.parse(dates?.[id(x)]);return Number.isFinite(n)?n:0};
   return time(b)-time(a)||byName(a,b);
  }
  return byName(a,b);
 });
}
export function lockerSortPreference(value){return value==='date'?'date':'name'}
// ---- browser UI (lobby overlay) ----
export function initShopUI(){
 if(typeof document==='undefined')return;
 const load=loadProgress, store=writeSave;
 const tr=(en,pl)=>document.documentElement.lang==='pl'?pl:en;
 let save=load(); store(save);
 const bar=document.createElement('div');
 bar.id='shop-bar';
 bar.innerHTML='<button data-tab="shop">🛒 SHOP</button><button data-tab="pass">⭐ PASS</button><button data-tab="locker">🎒 LOCKER</button><span id="coins"></span>';
 const panel=document.createElement('div'); panel.id='shop-panel'; panel.hidden=true;
 const style=document.createElement('style');
 style.textContent=`#shop-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 18px 0}
 #shop-bar button{background:#ec4899;color:#fff}#coins{font-weight:900;background:#f59e0b;color:#451a03;border-radius:999px;padding:6px 14px}
 #shop-panel{margin:12px 14px;background:rgba(10,6,24,.94);border:2px solid #f9a8d4;border-radius:22px;padding:16px}
 #shop-panel [hidden]{display:none}#locker-search{max-width:100%;margin:0 0 12px}
 #shop-panel h2{margin:0 0 4px}.shop-note{opacity:.85;font-size:13px;margin-bottom:12px}
 .shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
 .skin-card{background:linear-gradient(165deg,var(--rc,#334155),rgba(255,255,255,.08) 72%);border:2px solid rgba(255,255,255,.25);border-radius:18px;padding:12px;text-align:center;transform-style:preserve-3d;transition:transform .25s}.skin-card:hover{transform:perspective(600px) rotateY(-9deg) rotateX(4deg) translateY(-4px)}.skin-card svg{filter:drop-shadow(0 14px 12px #0008)}
 .skin-card.equipped{border-color:#4ade80}.skin-card svg{width:84px;height:84px}
 .skin-card b{display:block;margin:6px 0 2px}.rarity{font-size:12px;opacity:.85}
 .skin-card button{margin-top:8px;width:100%}.skin-card button:disabled{opacity:.45;cursor:default}
 .pass-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.pass-tabs button{background:rgba(255,255,255,.14);color:#fff}.pass-tabs button.on{background:#f59e0b;color:#451a03}
 .tier-row{display:grid;grid-template-columns:64px 1fr 1fr;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.15)}
 .tier-row button{width:100%}.tier-row button:disabled{opacity:.45;cursor:default}
 @media(max-width:640px){#shop-bar{padding:8px 10px 0}.shop-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 #shop-panel{overflow-wrap:anywhere;margin:10px 8px}
 #shop-panel .tier-row{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
 .tier-row>b{grid-column:1/-1}
 #shop-panel button{min-width:0;max-width:100%;overflow-wrap:anywhere;min-height:44px;padding:8px}
 .skin-card{min-width:0;padding:7px}
 #shop-bar button{padding:8px}
 }`;
 document.head.append(style);
 const stage=document.getElementById('stage');
 stage.after(panel); stage.after(bar);
 const avatar=s=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="${s.accent}33"/><path d="M30 30 C16 34 14 62 22 74 C30 84 38 66 36 46 C35 38 33 32 30 30Z" fill="${s.hair}"/><path d="M70 30 C84 34 86 62 78 74 C70 84 62 66 64 46 C65 38 67 32 70 30Z" fill="${s.hair}"/><circle cx="50" cy="46" r="24" fill="#ffd9b3"/><path d="M26 44 a24 24 0 0 1 48 0 l0 -8 a24 18 0 0 0 -48 0 Z" fill="${s.hair}"/><circle cx="42" cy="48" r="3" fill="#181020"/><circle cx="58" cy="48" r="3" fill="#181020"/><circle cx="36" cy="56" r="4" fill="#f9a8d4"/><circle cx="64" cy="56" r="4" fill="#f9a8d4"/><path d="M34 96 L50 66 L66 96 Z" fill="${s.dress}"/><path d="M36 64 Q50 72 64 64" stroke="#ff2e88" stroke-width="5" fill="none"/><g fill="#ffd97d"><circle cx="45" cy="70" r="3"/><circle cx="45" cy="75" r="3"/><circle cx="55" cy="70" r="3"/><circle cx="55" cy="75" r="3"/><rect x="45" y="70" width="10" height="5" rx="2.5"/></g></svg>`;
 let tab='shop',passId='br',lockerQuery='';
 const lockerSlots=s=>{const kinds=['trail','emote','banner','wrap','pickaxe','glider','car','build','song','style'];
  return `<h2 style="margin-top:18px">🎒 ${tr('Loadout slots','Wyposażenie')}</h2><div class="shop-note">${tr('Claiming a cosmetic equips it automatically.','Odebrany dodatek zostaje automatycznie założony.')}</div>`+
  kinds.map(k=>{const owned=sortLockerItems(s.cosmetics.filter(c=>cosmeticKind(c.split(':').slice(1).join(':'))===k),lockerSortPreference(s.lockerSort),s.lockerDates,c=>'cosmetics:'+c,c=>c.split(':').slice(1).join(':'));
   return '<div class="tier-row locker-slot"><b>'+k+'</b><span>'+(s.loadout[k]?s.loadout[k].split(':').slice(1).join(':'):tr('- empty -','- pusto -'))+'</span><span>'+
   owned.map(c=>'<button data-cos="'+c+'" '+(s.loadout[k]===c?'disabled':'')+'>'+c.split(':').slice(1).join(':')+'</button>').join(' ')+'</span></div>';}).join('');};
 function render(){
  save=load();
  bar.querySelector('[data-tab=shop]').textContent=tr('SHOP','SKLEP');
  bar.querySelector('[data-tab=pass]').textContent=tr('PASS','KARNETY');
  bar.querySelector('[data-tab=locker]').textContent=tr('LOCKER','SZAFKA');
  document.getElementById('coins').textContent='🐾 '+save.coins+' PawCoins';
  const xpEl=document.getElementById('xp');
  if(xpEl)xpEl.textContent='XP '+save.xp+' · LV '+(1+Math.floor(save.xp/200))+' · 🐾 '+save.coins;
  if(panel.hidden)return;
  if(tab==='pass'){
   const p=passById(passId),st=save.passes[p.id],cur=passTier(save,p.id),into=passXp(save,p.id)%TIER_XP;
   panel.innerHTML=`<h2>⭐ ${tr('Passes','Karnety')}</h2><div class="pass-tabs">`+PASSES.map(x=>`<button data-pass="${x.id}" class="${x.id===p.id?'on':''}">${x.icon} ${x.name}</button>`).join('')+`</div>`+
    `<div class="shop-note">${p.icon} <b>${p.name}</b> · ${tr('Tier','Poziom')} ${cur}/10 · ${cur===10?tr('Max level','Maksymalny poziom'):(TIER_XP-into)+tr(' XP to next tier',' XP do awansu')} · XP: ${passSource(p,document.documentElement.lang==='pl')} · Premium ${st.premium?tr('active','aktywny'):tr('locked','zablokowany')}</div>`+
    (st.premium?'':`<button id="buy-pass" ${save.coins<PASS_PRICE?'disabled':''}>${tr('Unlock','Odblokuj')} Premium - ${PASS_PRICE} 🐾</button>`)+
    p.free.map((fr,i)=>{const tier=i+1,pr=p.premium[i];
     const f=st.claimedFree.includes(tier),pm=st.claimedPremium.includes(tier),unlocked=cur>=tier;
     return `<div class="tier-row"><b>${tr('Tier','Poziom')} ${tier}</b><button data-claim="free:${tier}" ${f||!unlocked?'disabled':''}>${f?tr('Claimed ✓','Odebrano ✓'):tr('Free: ','Za darmo: ')+fr.name}</button><button data-claim="premium:${tier}" ${pm||!unlocked||!st.premium?'disabled':''}>${pm?tr('Claimed ✓','Odebrano ✓'):'Premium: '+pr.name}</button></div>`;
    }).join('')+
    (save.cosmetics.length?`<div class="shop-note">${tr('Pass rewards','Nagrody z karnetów')}: ${save.cosmetics.join(' · ')}</div>`:'')+
    (p.id==='music'?`<div class="shop-note">🎵 ${tr('Play claimed songs in','Odebrane utwory znajdziesz w')} <a href="../paw-rhythm/" style="color:#f9a8d4">Paw Rhythm</a>.</div>`:'');
   const bp=document.getElementById('buy-pass');
   if(bp)bp.onclick=()=>{save=load();if(buyPass(save,p.id).ok)store(save);render();};
   panel.querySelectorAll('[data-pass]').forEach(b=>b.onclick=()=>{passId=b.dataset.pass;render();});
  }else{
   const list=tab==='locker'?sortLockerItems(SKINS.filter(s=>save.owned.includes(s.id)),lockerSortPreference(save.lockerSort),save.lockerDates,s=>'owned:'+s.id,s=>s.name):SKINS;
   const rc=r=>r.includes('Legendary')?'#b45309':r.includes('Epic')?'#7e22ce':r.includes('Rare')?'#0369a1':r.includes('Pass')?'#be185d':'#475569';
   const card=s=>{const owned=save.owned.includes(s.id),eq=save.equipped===s.id;const label=eq?tr('Equipped ✓','Założono ✓'):owned?tr('Equip','Załóż'):s.passOnly?s.rarity+tr(' tier 10',' poz. 10'):tr('Buy - ','Kup - ')+s.price+' 🐾';const dis=eq||(!owned&&(s.passOnly||save.coins<s.price));return `<div class="skin-card${eq?' equipped':''}" data-locker-name="${s.name}" style="--rc:${rc(s.rarity)}">${avatar(s)}<b>${s.name}</b><span class="rarity">${s.rarity.toUpperCase()}</span><button data-skin="${s.id}" ${dis?'disabled':''}>${label}</button></div>`};
   panel.innerHTML=`<h2>${tab==='locker'?tr('🎒 Locker','🎒 Szafka'):tr('🛒 Item Shop','🛒 Sklep')}</h2><div class="shop-note">${tr('Cosmetic only. Earn PawCoins from XP and bones, no lootboxes, no pay-to-win, no real money.','Stroje zmieniają tylko wygląd. PawCoins zdobywasz za XP i kości. Nie ma płatności ani losowych skrzynek.')}</div>${tab==='locker'?`<label for="locker-sort">${tr('Sort by','Sortuj według')}</label> <select id="locker-sort"><option value="name">${tr('Name','Nazwa')}</option><option value="date">${tr('Newest acquired','Ostatnio zdobyte')}</option></select> <label for="locker-search">${tr('Search by name','Szukaj po nazwie')}</label> <input id="locker-search" type="search" autocomplete="off"><p id="locker-search-empty" class="shop-note" role="status" hidden>${tr('No matching items.','Brak pasujących przedmiotów.')}</p>`:''}<div class="shop-grid">`+
    (tab==='locker'?list.map(card).join(''):'')+'</div>'+
    (tab==='locker'?lockerSlots(save):'')+(tab==='shop'?`<h3>⭐ ${tr('FEATURED','POLECANE')}</h3><div class="shop-grid">${list.slice(5,7).map(card).join('')}</div><h3>${tr('DAILY','DZISIAJ')}</h3><div class="shop-grid">${list.filter((_,i)=>![5,6].includes(i)).map(card).join('')}</div>`:'');
  }
  if(tab==='locker'){
   const search=panel.querySelector('#locker-search'), empty=panel.querySelector('#locker-search-empty');
   const sort=panel.querySelector('#locker-sort'); sort.value=lockerSortPreference(save.lockerSort);
   sort.onchange=()=>{save=load();save.lockerSort=lockerSortPreference(sort.value);store(save);render()};
   const filter=()=>{
    lockerQuery=search.value;
    let count=0;
    panel.querySelectorAll('[data-locker-name], [data-cos]').forEach(el=>{
     const name=el.hasAttribute('data-cos')?el.dataset.cos.split(':').slice(1).join(':'):el.dataset.lockerName;
     const match=matchesLockerName(name,lockerQuery);
     el.hidden=!match;
     if(match)count++;
    });
    panel.querySelectorAll('.locker-slot').forEach(row=>{
     row.hidden=!!lockerQuery.trim()&&!Array.from(row.querySelectorAll('[data-cos]')).some(el=>!el.hidden);
    });
    empty.hidden=count>0;
   };
   search.value=lockerQuery; search.addEventListener('input',filter); filter();
  }
  panel.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{
   save=load();
   const id=b.dataset.skin;
   if(!save.owned.includes(id))buySkin(save,id);
   const r=equipSkin(save,id); store(save);
   if(r.ok&&window.pawverseSkin)window.pawverseSkin(r.skin.dress);
   render();
  });
  panel.querySelectorAll('[data-cos]').forEach(b=>b.onclick=()=>{
   save=load();
   const c=b.dataset.cos; save.loadout[cosmeticKind(c.split(':').slice(1).join(':'))]=c; store(save);
   if(window.PawLocker)PawLocker.badge('lobby'); render();
  });
  panel.querySelectorAll('[data-claim]').forEach(b=>b.onclick=()=>{
   save=load();
   const[track,tier]=b.dataset.claim.split(':');
   if(claimTier(save,+tier,track,passId).ok)store(save); render();
  });
 }
 bar.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
  if(tab===b.dataset.tab&&!panel.hidden)panel.hidden=true;
  else{tab=b.dataset.tab;panel.hidden=false;}
  render();
  if(!panel.hidden)panel.scrollIntoView({behavior:'smooth',block:'nearest'});
 });
 render();
 document.addEventListener('paw-language',render);
 addEventListener('storage',e=>{if(e.key==='pawverse')render()});
 addEventListener('pageshow',e=>{if(e.persisted)render()});
 document.addEventListener('paw-world-progress',render);
 const params=new URLSearchParams(location.search),q=params.get('shop');
 if(params.get('pass'))passId=passById(params.get('pass')).id;
 if(q){tab=['shop','pass','locker'].includes(q)?q:'shop';panel.hidden=false;render();bar.scrollIntoView({block:'start'});}
}
