// Pawverse shop / skins / battle pass / locker.
// Cosmetic only: PawCoins are earned in game, never sold. No lootboxes,
// no pay-to-win, no real money anywhere (Jan + DAO rule).
export const SKINS=[
 {id:'pink', name:'Puppy Pink', dress:'#f472b6', hair:'#7c2d12', accent:'#ec4899', price:0, rarity:'Common'},
 {id:'sky', name:'Mofumofu Sky', dress:'#38bdf8', hair:'#e0f2fe', accent:'#0284c7', price:200, rarity:'Rare'},
 {id:'mint', name:'Mint Paw', dress:'#34d399', hair:'#064e3b', accent:'#a7f3d0', price:200, rarity:'Rare'},
 {id:'violet', name:'Novelist Violet', dress:'#7e22ce', hair:'#1e1b4b', accent:'#c084fc', price:400, rarity:'Epic'},
 {id:'deer', name:'Deer Scout', dress:'#92400e', hair:'#451a03', accent:'#f59e0b', price:400, rarity:'Epic'},
 {id:'gold', name:'Golden Bone', dress:'#f59e0b', hair:'#78350f', accent:'#fde68a', price:800, rarity:'Legendary'},
 {id:'kintsugi', name:'Kintsugi Night', dress:'#181020', hair:'#f59e0b', accent:'#fde68a', price:1200, rarity:'Legendary'},
 {id:'aurora', name:'Aurora Paw', dress:'#0ea5e9', hair:'#a855f7', accent:'#4ade80', price:0, rarity:'Pass', passOnly:true},
];
export const PASS_PRICE=500; // PawCoins, earned only
export const TIER_XP=200;
export const PASS_TIERS=Array.from({length:10},(_,i)=>({
 tier:i+1,
 free:{coins:50*(i+1)},
 premium:i===9?{skin:'aurora'}:{coins:100*(i+1)},
}));
export const skinById=id=>SKINS.find(s=>s.id===id)||SKINS[0];
export function ensureShop(save){
 save.xp=save.xp||0; save.bones=save.bones||0;
 if(save.coins===undefined){save.coins=300;save.coinsEarned=0;} // welcome grant, earned currency only
 save.owned=save.owned||['pink']; if(!save.owned.includes('pink'))save.owned.push('pink');
 save.equipped=save.equipped||'pink'; save.passPremium=!!save.passPremium;
 save.claimedFree=save.claimedFree||[]; save.claimedPremium=save.claimedPremium||[];
 // Earn: 1 PawCoin per 10 XP + 2 per bone collected, converted once.
 const target=Math.floor(save.xp/10)+save.bones*2;
 if(target>(save.coinsEarned||0)){save.coins+=target-(save.coinsEarned||0);save.coinsEarned=target;}
 return save;
}
export const passTier=save=>Math.min(10,1+Math.floor((save.xp||0)/TIER_XP));
export function buySkin(save,id){
 ensureShop(save); const s=skinById(id);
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
export function buyPass(save){
 ensureShop(save); if(save.passPremium)return{ok:false,why:'owned'};
 if(save.coins<PASS_PRICE)return{ok:false,why:'coins'};
 save.coins-=PASS_PRICE; save.passPremium=true; return{ok:true};
}
export function claimTier(save,tier,track){
 ensureShop(save); const t=PASS_TIERS[tier-1]; if(!t)return{ok:false,why:'tier'};
 if(passTier(save)<tier)return{ok:false,why:'xp'};
 if(track==='premium'&&!save.passPremium)return{ok:false,why:'premium'};
 const claimed=track==='premium'?save.claimedPremium:save.claimedFree;
 if(claimed.includes(tier))return{ok:false,why:'claimed'};
 const r=t[track]; if(r.coins)save.coins+=r.coins;
 if(r.skin&&!save.owned.includes(r.skin))save.owned.push(r.skin);
 claimed.push(tier); return{ok:true,reward:r};
}
// ---- browser UI (lobby overlay) ----
export function initShopUI(){
 if(typeof document==='undefined')return;
 const load=()=>ensureShop(JSON.parse(localStorage.getItem('pawverse')||'{"xp":0}'));
 const store=s=>localStorage.setItem('pawverse',JSON.stringify(s));
 let save=load(); store(save);
 const bar=document.createElement('div');
 bar.id='shop-bar';
 bar.innerHTML='<button data-tab="shop">🛒 SHOP</button><button data-tab="pass">⭐ PASS</button><button data-tab="locker">🎒 LOCKER</button><span id="coins"></span>';
 const panel=document.createElement('div'); panel.id='shop-panel'; panel.hidden=true;
 const style=document.createElement('style');
 style.textContent=`#shop-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 18px 0}
 #shop-bar button{background:#ec4899;color:#fff}#coins{font-weight:900;background:#f59e0b;color:#451a03;border-radius:999px;padding:6px 14px}
 #shop-panel{margin:12px 14px;background:rgba(10,6,24,.94);border:2px solid #f9a8d4;border-radius:22px;padding:16px}
 #shop-panel h2{margin:0 0 4px}.shop-note{opacity:.85;font-size:13px;margin-bottom:12px}
 .shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
 .skin-card{background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.2);border-radius:18px;padding:12px;text-align:center}
 .skin-card.equipped{border-color:#4ade80}.skin-card svg{width:84px;height:84px}
 .skin-card b{display:block;margin:6px 0 2px}.rarity{font-size:12px;opacity:.85}
 .skin-card button{margin-top:8px;width:100%}.skin-card button:disabled{opacity:.45;cursor:default}
 .tier-row{display:grid;grid-template-columns:64px 1fr 1fr;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.15)}
 .tier-row button{width:100%}.tier-row button:disabled{opacity:.45;cursor:default}
 @media(max-width:640px){#shop-bar{padding:8px 10px 0}.shop-grid{grid-template-columns:repeat(2,1fr)}}`;
 document.head.append(style);
 const stage=document.getElementById('stage');
 stage.after(panel); stage.after(bar);
 const avatar=s=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="${s.accent}33"/><path d="M28 38 L36 12 L46 34 Z" fill="${s.hair}"/><path d="M72 38 L64 12 L54 34 Z" fill="${s.hair}"/><circle cx="50" cy="46" r="24" fill="#ffd9b3"/><path d="M26 44 a24 24 0 0 1 48 0 l0 -8 a24 18 0 0 0 -48 0 Z" fill="${s.hair}"/><circle cx="42" cy="48" r="3" fill="#181020"/><circle cx="58" cy="48" r="3" fill="#181020"/><circle cx="36" cy="56" r="4" fill="#f9a8d4"/><circle cx="64" cy="56" r="4" fill="#f9a8d4"/><path d="M34 96 L50 66 L66 96 Z" fill="${s.dress}"/><circle cx="50" cy="70" r="5" fill="${s.accent}"/></svg>`;
 let tab='shop';
 function render(){
  save=load();
  document.getElementById('coins').textContent='🐾 '+save.coins+' PawCoins';
  const xpEl=document.getElementById('xp');
  if(xpEl)xpEl.textContent='XP '+save.xp+' · LV '+(1+Math.floor(save.xp/200))+' · 🐾 '+save.coins;
  if(panel.hidden)return;
  if(tab==='pass'){
   const cur=passTier(save), into=save.xp%TIER_XP;
   panel.innerHTML=`<h2>⭐ Battle Pass - Season Paw</h2><div class="shop-note">Tier ${cur}/10 · ${into}/${TIER_XP} XP to next · premium ${save.passPremium?'ON':'OFF ('+PASS_PRICE+' PawCoins, earned only)'} · no real money, no lootboxes, no pay-to-win</div>`+
    (save.passPremium?'':`<button id="buy-pass" ${save.coins<PASS_PRICE?'disabled':''}>Unlock premium - ${PASS_PRICE} 🐾</button>`)+
    PASS_TIERS.map(t=>{
     const f=save.claimedFree.includes(t.tier),p=save.claimedPremium.includes(t.tier),unlocked=cur>=t.tier;
     const pr=t.premium.skin?'Aurora Paw skin':t.premium.coins+' 🐾';
     return `<div class="tier-row"><b>Tier ${t.tier}</b><button data-claim="free:${t.tier}" ${f||!unlocked?'disabled':''}>${f?'Claimed ✓':'Free: '+t.free.coins+' 🐾'}</button><button data-claim="premium:${t.tier}" ${p||!unlocked||!save.passPremium?'disabled':''}>${p?'Claimed ✓':'Premium: '+pr}</button></div>`;
    }).join('');
   const bp=document.getElementById('buy-pass');
   if(bp)bp.onclick=()=>{if(buyPass(save).ok)store(save);render();};
  }else{
   const list=tab==='locker'?SKINS.filter(s=>save.owned.includes(s.id)):SKINS;
   panel.innerHTML=`<h2>${tab==='locker'?'🎒 Locker':'🛒 Item Shop'}</h2><div class="shop-note">Skins are cosmetic only. PawCoins are earned by playing (XP + bones), never sold. No lootboxes, no pay-to-win, no real money.</div><div class="shop-grid">`+
    list.map(s=>{
     const owned=save.owned.includes(s.id),eq=save.equipped===s.id;
     const label=eq?'Equipped ✓':owned?'Equip':s.passOnly?'Pass tier 10':'Buy - '+s.price+' 🐾';
     const dis=eq||(!owned&&(s.passOnly||save.coins<s.price));
     return `<div class="skin-card${eq?' equipped':''}">${avatar(s)}<b>${s.name}</b><span class="rarity">${s.rarity}</span><button data-skin="${s.id}" ${dis?'disabled':''}>${label}</button></div>`;
    }).join('')+'</div>';
  }
  panel.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{
   const id=b.dataset.skin;
   if(!save.owned.includes(id))buySkin(save,id);
   const r=equipSkin(save,id); store(save);
   if(r.ok&&window.pawverseSkin)window.pawverseSkin(r.skin.dress);
   render();
  });
  panel.querySelectorAll('[data-claim]').forEach(b=>b.onclick=()=>{
   const[track,tier]=b.dataset.claim.split(':');
   if(claimTier(save,+tier,track).ok)store(save); render();
  });
 }
 bar.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
  if(tab===b.dataset.tab&&!panel.hidden)panel.hidden=true;
  else{tab=b.dataset.tab;panel.hidden=false;}
  render();
  if(!panel.hidden)panel.scrollIntoView({behavior:'smooth',block:'nearest'});
 });
 render();
 setInterval(render,4000); // pick up XP/coins earned in the world
 const q=new URLSearchParams(location.search).get('shop');
 if(q){tab=['shop','pass','locker'].includes(q)?q:'shop';panel.hidden=false;render();}
}
if(typeof document!=='undefined'&&document.getElementById('stage'))initShopUI();
