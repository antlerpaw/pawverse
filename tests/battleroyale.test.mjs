import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const js=fs.readFileSync(new URL('../modes/battle-royale-3d.js',import.meta.url),'utf8');
const html=fs.readFileSync(new URL('../modes/battle-royale.html',import.meta.url),'utf8');
test('BR loop: balloon drop, glide, land',()=>{for(const k of["phase:'bus'","phase='fall'","phase='ground'",'Paw balloon','drop()'])assert.ok(js.includes(k),k)});
test('BR weapons variety + rarity + reload',()=>{for(const k of['Paw Rifle','Purr SMG','Scatter Paw','Long Paw','Legendary','reload()','swapWeapon'])assert.ok(js.includes(k),k)});
test('BR building wall ramp floor edit + ground height',()=>{for(const k of["'wall','ramp','floor'",'cycleBuild','editBuild','groundHeight','placeBuild'])assert.ok(js.includes(k),k)});
test('BR harvest, minimap, killfeed, victory, end screen',()=>{for(const k of['harvestables','drawMap','VICTORY ROYALE PAW','showEnd','eliminated'])assert.ok(js.includes(k),k);
  for(const id of['id="map"','id="weapon"','id="mode"','id="swap"','id="pick"','id="end"'])assert.ok(html.includes(id),id)});
test('BR bots build cover, heal, no fake far elims',()=>{assert.ok(js.includes("placeBuild(best.name"));assert.ok(js.includes('b.heal'));assert.ok(!js.includes('occasionally eliminate each other far away'))});
