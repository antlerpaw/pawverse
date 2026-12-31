import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
// load locker.js in a fake browser-less env
const store={};
globalThis.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v};
eval(read('locker.js'));
const L=globalThis.PawLocker;
test('locker kind inference for every pass reward type',()=>{
 for(const [n,k] of [['Aurora Trail','trail'],['Victory Howl','style'],['Bone Wave Emote','emote'],
  ['Champion Banner','banner'],['Storm Wrap','wrap'],['Crystal Paw Pickaxe','pickaxe'],
  ['Paw Balloon Glider','glider'],['Aurora Anthem','song'],['Paw Night Song','song'],
  ['Kintsugi Castle Blueprint','build'],['Turbo Body','car'],['Paw Wheels','car'],['Royal Tiara','style']])
  assert.equal(L.kindOf(n),k,n);});
test('demo seed loadout + equip locked/owned + colors',()=>{
 L.demoSeed();const lo=L.loadout();
 for(const k of['trail','emote','banner','wrap','pickaxe','glider','song','build','car','style'])assert.ok(lo[k],k);
 assert.equal(L.equip('br:Nope Trail').ok,false);
 assert.equal(L.equip('br:Aurora Trail').ok,true);
 const c=L.colors();assert.equal(c.dress,'#0ea5e9');assert.ok(c.trail.startsWith('#'));});
test('every Pawverse surface loads locker badge',()=>{
 for(const p of['index.html','modes/lobby.html','modes/battle-royale.html','modes/rocket-paw.html',
  'modes/hybrid.html','snake/index.html','puppy/index.html','pawlang/index.html'])
  assert.ok(read(p).includes('locker.js'),p);});
test('3D modes apply locker cosmetics in scene',()=>{
 assert.ok(read('modes/rocket-3d.js').includes('PawLocker.colors()'));
 assert.ok(read('modes/rocket-3d.js').includes('_lc.car'));
 assert.ok(read('modes/hybrid-3d.js').includes('_lc.trail'));
 const br=read('modes/battle-royale-3d.js');
 assert.ok(br.includes('_load.wrap')&&br.includes('_load.pickaxe')&&br.includes('_load.glider'));});
test('shop claim auto-equips + locker slots UI',async()=>{
 const shop=await import('../shop.js');
 const s={xp:2000,coins:5000};shop.ensureShop(s);
 assert.equal(shop.claimTier(s,4,'free','br').ok,true); // Storm Trail
 assert.equal(s.loadout.trail,'br:Storm Trail');
 assert.equal(shop.cosmeticKind('Turbo Body'),'car');
 assert.ok(read('shop.js').includes('Loadout slots'));
 assert.ok(read('shop.js').includes('data-cos'));});
test('locker skin colors stay in sync with shop SKINS',async()=>{
 const shop=await import('../shop.js');
 for(const s of shop.SKINS)assert.deepEqual(L.SKIN_COLORS[s.id],[s.dress,s.hair,s.accent],s.id);});
test('locker drops malformed ids, deduplicates cosmetics, and rejects non-string equip ids',()=>{
 store.pawverse=JSON.stringify({equipped:'ghost',owned:['ghost','pink','pink'],
  cosmetics:['br:Aurora Trail','br:Aurora Trail','alien:Unknown',null],
  loadout:{trail:'alien:Unknown',emote:NaN}});
 const s=L.load();assert.equal(s.equipped,'pink');assert.deepEqual(s.owned,['pink']);
 assert.deepEqual(s.cosmetics,['br:Aurora Trail']);assert.equal(L.equip(null).why,'locked');
 assert.equal(L.equip('alien:Unknown').why,'locked');
});
