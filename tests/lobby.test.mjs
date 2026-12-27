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

test('bottom sheet: swipe down reveals image tiles, tap switches mode',()=>{
 assert.ok(h.includes('id="modesheet"'));assert.ok(h.includes('SWIPE DOWN / TAP OBRAZEK'));
 assert.ok(h.includes('sheetpeek'));assert.ok(h.includes('sheet-grid'));
 assert.ok(h.includes('tapSheetMode'));assert.ok(h.includes('data-sheet-mode'));
 assert.ok(h.includes('dy>64')); // swipe down on lobby scene opens sheet
 assert.ok(h.includes("setSheet(Math.abs(dy)>42)")); // drag handle either way opens
 assert.ok(h.includes('aria-expanded'));assert.ok(h.includes("get('sheet')"));
 for(const id of['br','snake','puppy','rocket','hybrid','music','brick','pawlans','wot'])
  assert.ok(h.includes("'"+id+"'"),id);
});

test('tap tile image opens Island Details, only WYBIERZ selects (Fortnite Fandom)',()=>{
 assert.ok(h.includes('id="islanddetails"'));assert.ok(h.includes('SZCZEGÓŁY WYSPY'));
 assert.ok(h.includes('window.openDetails'));assert.ok(h.includes('window.selectDetails'));
 assert.ok(h.includes("window.tapSheetMode=id=>openDetails(id)")); // tap != instant switch
 assert.ok(h.includes('onclick="openDetails(\'${id}\')"')); // Discover tiles too
 assert.ok(h.includes('WYBIERZ ✓'));assert.ok(h.includes('Kod wyspy'));assert.ok(h.includes('POLECA'));
 assert.ok(h.includes('PODGLĄD'));assert.ok(h.includes("get('details')")); // deep link ?details=br
 assert.ok(h.includes('detailsId')); // options target previewed mode
});
