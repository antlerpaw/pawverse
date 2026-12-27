import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const js=fs.readFileSync(new URL('../modes/battle-royale-3d.js',import.meta.url),'utf8');
const html=fs.readFileSync(new URL('../modes/battle-royale.html',import.meta.url),'utf8');
test('destroy UI: floating damage numbers crit shield elim mat',()=>{
  for(const k of['spawnDmgNum','.dmgnum.crit','mat mat-','shield','elim','ZNISZCZONY','screenPos','_demoDestroy'])assert.ok(js.includes(k)||html.includes(k),k);
  for(const id of['id="dmgLayer"','.dmgnum.crit','.dmgnum.shield','@keyframes dmgpop'])assert.ok(html.includes(id),id);
});
test('destroy UI: target HP bar ghost lag low hp shake',()=>{
  for(const id of['id="target"','id="tname"','id="thp"','id="tfill"','id="tghost"','.tsegs','#target.low'])assert.ok(html.includes(id),id);
  for(const k of['setTarget','renderTarget','nearestHarvest()','targetUntil'])assert.ok(js.includes(k),k);
});
test('destroy UI: hitmarker + mats fly to counter pulse',()=>{
  for(const id of['id="hitmark"','#hitmark.crit','#mats span.pulse','.flymat'])assert.ok(html.includes(id),id);
  for(const k of['showHitmark','flyMat','data-mat="wood"','data-mat="brick"','data-mat="metal"'])assert.ok(js.includes(k),k);
});
test('destroy UI wired: harvest gun build bot all show numbers',()=>{
  assert.ok(js.includes("spawnDmgNum('-'+Math.round(dmg)"),'breakable dmg');
  assert.ok(js.includes("spawnDmgNum('-'+w.dmg,hitBuild.x"),'build dmg');
  assert.ok(js.includes("spawnDmgNum('-'+dmg,best.pos.x"),'bot dmg');
  assert.ok(js.includes("demo')==='destroy'")||js.includes("_demoDestroy=new"),'demo destroy');
  assert.ok(html.includes('battle-royale-3d.js?v='),'cache bust');
});
