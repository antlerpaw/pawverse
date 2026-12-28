import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import crypto from 'node:crypto';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('lobby links every mode',()=>{const h=read('index.html');for(const l of ['snake/','puppy/','modes/hybrid.html','modes/battle-royale.html','modes/rocket-paw.html','11,376','406'])assert.ok(h.includes(l),l)});
test('original modes playable shells',()=>{for(const [m,f] of [['rocket-paw','rocket-3d.js'],['hybrid','hybrid-3d.js']]){assert.ok(read(`modes/${m}.html`).includes(f),m);assert.ok(!read(`modes/${m}.html`).includes('engine.js'),m);assert.ok(read(`modes/${f}`).includes('three.module.js'),f)}assert.ok(read('pawlang/index.html').includes('InstancedMesh'));assert.ok(read('modes/battle-royale.html').includes('battle-royale-3d.js'));const br=read('modes/battle-royale-3d.js');for(const k of ['three.module.js','VICTORY ROYALE PAW','stormR','buildWall','-joy.y','character(\'puppy\'','character(\'deer\''])assert.ok(br.includes(k),k)});
test('parity manifests match vendored trees',()=>{for(const n of ['snake','puppy']){const man=JSON.parse(read(`tools/${n}-manifest.json`));for(const [p,h] of Object.entries(man)){const data=fs.readFileSync(new URL(`../${n}/${p}`,import.meta.url));assert.equal(crypto.createHash('sha256').update(data).digest('hex'),h,p)}}});
test('metaverse world: every game is a portal district',()=>{
  const w=read('world.js'),h=read('index.html');
  for(const id of ['snake','puppy','hybrid','br','rocket','bedwars','skyblock','pawcraft','rhythm','aura','temple','pawlans','engine'])assert.ok(w.includes(`id:'${id}'`),id);
  for(const u of ['bedwars/','skyblock/','pawcraft/','paw-rhythm/','aura-monster/','templeos-paw/','pawlans/','mezyk-m4plus2-sim/'])assert.ok(w.includes(u)&&h.includes(u),u);
  for(const k of ['live3d.js','portal-panel','id="feed"','data-cam='])assert.ok(h.includes(k),k);
  for(const k of ['NPCS','cwel','debil','pedal','Osaka, zdrajczyni DAO, która ustawiła profilowe AI','trail','minimap','addXP','visited'])assert.ok(w.includes(k),k);
});
