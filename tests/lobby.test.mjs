import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const h=fs.readFileSync(new URL('../modes/lobby.html',import.meta.url),'utf8');
test('lobby per mode: BR Snake Puppy Hybrid Rocket Music Brick WoT',()=>{
 for(const m of['br','snake','puppy','hybrid','rocket','music','brick','wot'])
  assert.ok(h.includes(m+':{name:'),m);
 for(const n of['BATTLE ROYALE PAW','SNAKE 3D','PUPPYGIRL VS JELENIE','HYBRID PAW','ROCKET PAW','PAW RHYTHM','PAWCRAFT / BRICK','PAW TANKS'])
  assert.ok(h.includes(n),n);
 assert.ok(h.includes("get('mode')"));assert.ok(h.includes("show('discover')")); // CHANGE MODE opens Discover tiles
 assert.ok(h.includes('pickMode'));
});
test('option groups exclusive radio, Fill toggle solo-disabled',()=>{
 assert.ok(h.includes("['build','BUILD',['Build','Zero Build']]"));
 assert.ok(h.includes("['party','PARTY',['Solo','Duos','Trios','Squads']]"));
 assert.ok(h.includes('o[g]=v')); // picking unpicks group via single value
 assert.ok(h.includes('selectorHTML'));assert.ok(h.includes('selmenu')); // Fortnite dropdown rows, not chip wall
 assert.ok(!h.includes("classList.toggle('on')});\nconst q")); // old independent toggle gone
 assert.ok(h.includes("o.fill&&!solo?'Fill':'No Fill'"));assert.ok(h.includes('aria-checked'));
 assert.ok(h.includes('S.lobby')); // persisted per mode
});
test('ready launches selected mode with options, WoT soon disabled',()=>{
 assert.ok(h.includes('m.url(opts(modeId))'));
 assert.ok(h.includes("ready.disabled=!!m.soon"));
 assert.ok(h.includes('battle-royale.html?build='));
});
