import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
import {cosmeticSVG,ASSET_KINDS} from '../assets.js';
import {PASSES,BONUS_REWARDS} from '../shop.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('assets: every pass reward has a real original SVG picture',()=>{
 for(const p of PASSES)for(const r of [...p.free,...p.premium,...BONUS_REWARDS[p.id]]){
  const svg=cosmeticSVG(r.kind,r.name);
  assert.match(svg,/^<svg viewBox="0 0 200 170"/,r.name);
  assert.ok(svg.length>400,r.name+' too small');
  assert.ok(!svg.includes('undefined'),r.name);
 }
});
test('assets: banners are cloth flags, kinds differ, deterministic',()=>{
 const b=cosmeticSVG('banner','Paw Island Banner');
 assert.match(b,/Q100 8 162 30/); // waving cloth
 assert.notEqual(b,cosmeticSVG('emote','Paw Island Banner'));
 assert.equal(b,cosmeticSVG('banner','Paw Island Banner'));
 assert.notEqual(b,cosmeticSVG('banner','Victory Banner'));
 for(const k of ASSET_KINDS)assert.ok(cosmeticSVG(k,'Test '+k).includes('<svg'),k);
});
test('lobby: pass preview panel, tap tiles, assets in shop/locker/crew',()=>{
 const h=read('modes/lobby.html');
 assert.match(h,/pass-preview/);assert.match(h,/previewPass/);
 assert.match(h,/tap to preview/);assert.match(h,/PawAssets/);
 assert.match(h,/art\(r\.kind,r\.name\)/);
 assert.match(h,/CLAIM REWARD|EQUIP IN LOCKER/);
});
