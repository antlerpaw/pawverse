import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import crypto from 'node:crypto';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('lobby links every mode',()=>{const h=read('index.html');for(const l of ['snake/','puppy/','modes/hybrid.html','modes/battle-royale.html','modes/rocket-paw.html','11,112','406'])assert.ok(h.includes(l),l)});
test('original modes playable shells',()=>{for(const m of ['battle-royale','rocket-paw','hybrid'])assert.ok(read(`modes/${m}.html`).includes('engine.js'));const e=read('modes/engine.js');for(const k of ['stepBR','stepRP','stepHY','VICTORY ROYALE','ROCKET PAW','HYBRID'])assert.ok(e.includes(k),k)});
test('parity manifests match vendored trees',()=>{for(const n of ['snake','puppy']){const man=JSON.parse(read(`tools/${n}-manifest.json`));for(const [p,h] of Object.entries(man)){const data=fs.readFileSync(new URL(`../${n}/${p}`,import.meta.url));assert.equal(crypto.createHash('sha256').update(data).digest('hex'),h,p)}}});
test('metaverse world: every game is a portal district',()=>{
  const w=read('world.js'),h=read('index.html');
  for(const id of ['snake','puppy','hybrid','br','rocket','bedwars','skyblock','pawcraft','rhythm','aura','temple','engine'])assert.ok(w.includes(`id:'${id}'`),id);
  for(const u of ['bedwars/','skyblock/','pawcraft/','paw-rhythm/','aura-monster/','templeos-paw/','mezyk-m4plus2-sim/'])assert.ok(w.includes(u)&&h.includes(u),u);
  for(const k of ['id="world"','world.js','portal-panel','pawverseLang','pawverseSkin'])assert.ok(h.includes(k),k);
  for(const k of ['NPCS','cwel','debil','pedal','osaka','trail','minimap','addXP','visited'])assert.ok(w.includes(k),k);
});
