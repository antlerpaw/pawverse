import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
import {SKINS,PASS_TIERS,PASS_PRICE,ensureShop,buySkin,equipSkin,buyPass,claimTier,passTier} from '../shop.js';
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
 assert.ok(claimTier(s,1,'free').ok);assert.equal(s.coins,50);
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
