import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
import {SKINS,PASSES,PASS_TIERS,PASS_PRICE,ensureShop,buySkin,equipSkin,buyPass,claimTier,passTier,addModeXp,matchesLockerName,sortLockerItems,lockerSortPreference} from '../shop.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('shop: earn coins from xp+bones once, welcome grant',()=>{
 const s=ensureShop({xp:1000,bones:10});assert.equal(s.coins,300+100+20);
 ensureShop(s);assert.equal(s.coins,420); // no double conversion
 s.xp=2000;ensureShop(s);assert.equal(s.coins,520);
});
test('shop: buy+equip skin, no coins no skin, pass-only locked',()=>{
 const s=ensureShop({xp:0});assert.equal(s.coins,300);
 assert.ok(buySkin(s,'sky').ok);assert.equal(s.coins,100);
 assert.equal(buySkin(s,'gold').why,'coins');
 assert.equal(buySkin(s,'aurora').why,'pass-only');
 assert.ok(equipSkin(s,'sky').ok);assert.equal(s.skin,'#38bdf8');assert.equal(s.equipped,'sky');
 assert.equal(equipSkin(s,'gold').why,'locked');
});
test('pass: premium with earned coins, tiers claim once, aurora at 10',()=>{
 const s=ensureShop({xp:2000,bones:0}); // 300+200=500
 assert.equal(passTier(s),10);assert.equal(s.coins,PASS_PRICE);
 assert.equal(claimTier(s,1,'premium').why,'premium');
 assert.ok(buyPass(s).ok);assert.equal(s.coins,0);
 assert.ok(claimTier(s,1,'free').ok);assert.ok(s.cosmetics.includes('br:Paw Island Banner'));assert.ok(claimTier(s,2,'free').ok);assert.equal(s.coins,50);
 assert.equal(claimTier(s,1,'free').why,'claimed');
 assert.ok(claimTier(s,10,'premium').ok);assert.ok(s.owned.includes('aurora'));
 assert.ok(equipSkin(s,'aurora').ok);
 const low=ensureShop({xp:0});assert.equal(claimTier(low,5,'free').why,'xp');
 assert.equal(PASS_TIERS.length,10);assert.ok(SKINS.length>=8);
});
test('shop wired lobby+BR, cosmetic only no real money',()=>{
 assert.ok(read('index.html').includes('shop.js'));
 const shop=read('shop.js');
 for(const k of ['SHOP','PASS','LOCKER','no real money','no lootboxes','no pay-to-win','PawCoins'])assert.ok(shop.includes(k),k);
 assert.ok(!/stripe|paypal|checkout|\\$\\d|USD|PLN/i.test(shop));
 const br=read('modes/battle-royale-3d.js');
 assert.ok(br.includes("_save.skin")&&br.includes("_save.hair"));
 assert.ok(read('live3d.js').includes('parts.hair.material'));
});
test('multi-pass: 6 passes, mode xp, per-pass premium+skin rewards',()=>{
 assert.deepEqual(PASSES.map(p=>p.id),['br','music','brick','snake','puppy','rocket']);
 for(const p of PASSES){assert.equal(p.free.length,10);assert.equal(p.premium.length,10);
  assert.ok(p.premium[9].skin);assert.ok(p.free.some(r=>!r.coins));}
 const s=ensureShop({xp:0,coins:2000});
 addModeXp(s,'music',1800);assert.equal(passTier(s,'music'),10);assert.equal(passTier(s,'snake'),1);
 assert.equal(claimTier(s,10,'premium','music').why,'premium');
 assert.ok(buyPass(s,'music').ok);assert.equal(s.coins,1680);
 assert.ok(claimTier(s,10,'premium','music').ok);assert.ok(s.owned.includes('neonbeat'));
 assert.ok(equipSkin(s,'neonbeat').ok);
 assert.equal(claimTier(s,10,'premium','music').why,'claimed');
 const old=ensureShop({xp:2000,passPremium:true,claimedFree:[1]}); // migration
 assert.ok(old.passes.br.premium);assert.deepEqual(old.passes.br.claimedFree,[1]);
 assert.ok(read('modes/lobby.html').includes('Six mode passes'));
 assert.ok(read('modes/engine.js').includes('modeXp'));
});

test('all passes: claim every tier free+premium, equip every skin, songs link Paw Rhythm',()=>{
 const s=ensureShop({xp:0,coins:100000});
 for(const p of PASSES){addModeXp(s,p.id,1800);assert.equal(passTier(s,p.id),10,p.id);
  assert.ok(buyPass(s,p.id).ok,p.id);
  for(let tier=1;tier<=10;tier++){assert.ok(claimTier(s,tier,'free',p.id).ok,p.id+' free '+tier);
   assert.ok(claimTier(s,tier,'premium',p.id).ok,p.id+' premium '+tier);}
  assert.ok(s.owned.includes(p.skin),p.id);assert.ok(equipSkin(s,p.skin).ok,p.id);
  assert.equal(s.equipped,p.skin);}
 assert.equal(s.cosmetics.length,120);
 const songs=PASSES.find(p=>p.id==='music');
 assert.deepEqual([...songs.free,...songs.premium].filter(r=>r.song).map(r=>r.song),
  ['paw-night','mofumofu-rave','aurora-anthem']);
 for(const n of ['Paw Night Song','Mofumofu Rave Song','Aurora Anthem'])
  assert.ok(s.cosmetics.includes('music:'+n),n); // Paw Rhythm reads these
 assert.ok(read('shop.js').includes('../paw-rhythm/'));
});

test('detailed pass menu: pages, bonus, auto-claim like Fortnite fandom',async()=>{
 const {PASS_PAGES,BONUS_REWARDS,claimedCount,pageUnlocked,bonusUnlocked,claimBonus,setAutoClaim,autoClaimPass}=await import('../shop.js');
 assert.equal(PASS_PAGES.length,5);assert.deepEqual(PASS_PAGES.map(p=>p.tiers),[[1,2],[3,4],[5,6],[7,8],[9,10]]);
 for(const p of PASSES)assert.equal(BONUS_REWARDS[p.id].length,3,p.id);
 const s=ensureShop({xp:0,coins:2000});addModeXp(s,'br',900);buyPass(s,'br');
 assert.equal(pageUnlocked(s,1,'br'),true);assert.equal(pageUnlocked(s,5,'br'),false);
 setAutoClaim(s,'br',true);assert.ok(autoClaimPass(s,'br')>=8);assert.ok(claimedCount(s,'br')>=8);
 assert.equal(claimBonus(s,1,'br').why,'claim-all');
 addModeXp(s,'br',2000);autoClaimPass(s,'br');assert.equal(claimedCount(s,'br'),20);
 assert.equal(bonusUnlocked(s,'br'),true);assert.ok(claimBonus(s,1,'br').ok);
 assert.equal(claimBonus(s,1,'br').why,'claimed');
 const lobby=read('modes/lobby.html');
 for(const k of['PAGE ','BONUS REWARDS','AUTO-CLAIM','more rewards','to unlock page','QUEST + VICTORY REWARDS','claimBonus','toggleAutoClaim'])assert.ok(lobby.includes(k),k);
});

test('music pass deep link: ?pass=music opens Music Pass, claimed song GRAJ to Paw Rhythm',()=>{
 const lobby=read('modes/lobby.html');
 assert.ok(lobby.includes("qp.get('pass')"),'reads ?pass=');
 assert.ok(lobby.includes('m.PASSES.some(x=>x.id===pass)'),'validates pass id');
 assert.ok(lobby.includes('S.passTab=pass'),'opens requested pass');
 assert.ok(lobby.includes("show('pass')"),'shows passes panel');
 assert.ok(lobby.includes('pr.song&&pgot'),'GRAJ only for claimed songs');
 assert.ok(lobby.includes('GRAJ W PAW RHYTHM'));
 assert.ok(lobby.includes('../../paw-rhythm/?ui=select&song=${pr.song}'),'deep link ?song=');
 const music=PASSES.find(p=>p.id==='music');
 assert.deepEqual([...music.free,...music.premium].filter(r=>r.song).map(r=>r.song),
  ['paw-night','mofumofu-rave','aurora-anthem']);
});
test('songs persist in save (account progress, not link state)',()=>{
 const s=ensureShop({xp:0,coins:900});addModeXp(s,'music',900);buyPass(s,'music');
 assert.ok(claimTier(s,2,'premium','music').ok);
 assert.ok(s.songs.includes('mofumofu-rave'));
 assert.ok(claimTier(s,5,'free','music').ok);
 assert.ok(s.songs.includes('paw-night'));
 // old save with only cosmetics heals songs on ensureShop
 const old=ensureShop({xp:0,cosmetics:['music:Aurora Anthem']});
 assert.ok(old.songs.includes('aurora-anthem'));
});

test('shop repairs malformed balances, duplicate and unknown identifiers, and caps overflow',()=>{
 const s=ensureShop({xp:NaN,bones:-4,coins:Infinity,coinsEarned:-1,owned:['pink','pink','ghost'],
  cosmetics:['br:Aurora Trail','br:Aurora Trail','unknown:Thing'],songs:['paw-night','paw-night','other'],
  modeXp:{br:NaN,music:-9,alien:4}});
 assert.equal(s.xp,0);assert.equal(s.bones,0);assert.equal(s.coins,0);
 assert.deepEqual(s.owned,['pink']);assert.deepEqual(s.cosmetics,['br:Aurora Trail']);
 assert.deepEqual(s.songs,['paw-night']);assert.equal(s.modeXp.br,0);assert.equal(s.modeXp.music,0);
 addModeXp(s,'br',Number.MAX_SAFE_INTEGER);assert.equal(s.xp,Number.MAX_SAFE_INTEGER);
 assert.equal(s.modeXp.br,Number.MAX_SAFE_INTEGER);addModeXp(s,'br',1);
 assert.equal(s.xp,Number.MAX_SAFE_INTEGER);assert.equal(s.modeXp.br,Number.MAX_SAFE_INTEGER);
});

test('shop rejects unknown skin/pass and invalid tier identifiers without mutations',()=>{
 const s=ensureShop({xp:0,coins:5000});
 assert.equal(buySkin(s,'ghost').why,'skin');assert.equal(buyPass(s,'alien').why,'pass');
 assert.equal(claimTier(s,1,'free','alien').why,'tier');
 assert.equal(claimTier(s,NaN,'free').why,'tier');assert.equal(s.coins,5000);
});


test('locker name search ignores case, diacritics and surrounding whitespace',()=>{
 for(const [name,query] of [['Zażółć Gęślą',' ZAZOLC '],['Étoile Trail','etoile'],['Cafe\u0301','CAFÉ'],['Aurora Trail','  ']])
  assert.equal(matchesLockerName(name,query),true,`${name}: ${query}`);
 assert.equal(matchesLockerName('Aurora Trail','banner'),false);
 const ui=read('shop.js');
 assert.ok(ui.includes('id="locker-search"'));
 assert.ok(ui.includes("search.addEventListener('input',filter)"));
 assert.ok(ui.includes('[data-locker-name], [data-cos]'));
 assert.ok(ui.includes('Brak pasujących przedmiotów.'));
});


test('locker sorting uses names or newest known acquisition with deterministic legacy fallback',()=>{
 const items=[{id:'a',name:'Zebra'},{id:'b',name:'Apple'},{id:'c',name:'Berry'},{id:'d',name:'Apricot'}];
 const dates={a:'2027-01-01T00:00:00.000Z',c:'2027-01-02T00:00:00.000Z',d:'invalid'};
 const sort=mode=>sortLockerItems(items,mode,dates,x=>x.id,x=>x.name).map(x=>x.id);
 assert.deepEqual(sort('name'),['b','d','c','a']);
 assert.deepEqual(sort('date'),['c','a','b','d']);
 assert.deepEqual(items.map(x=>x.id),['a','b','c','d']);
 assert.equal(lockerSortPreference('date'),'date');assert.equal(lockerSortPreference('invalid'),'name');
});
