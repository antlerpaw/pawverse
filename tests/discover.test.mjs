import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../modes/lobby.html', import.meta.url), 'utf8');

test('discover mode switcher has image tiles for all modes', () => {
  for (const id of ['br','snake','puppy','rocket','hybrid','music','brick','bedwars','skyblock','aura','pawlans','pawlang','wot'])
    assert.match(html, new RegExp(`${id}:\\{name:`));
  assert.match(html, /shelf-row/);
  assert.match(html, /BY PAWVERSE/);
  assert.match(html, /DISTRICTS/);
  assert.match(html, /tileArt\(id\)/);
  assert.match(html, /original tile art/);
  assert.match(html, /previewPan/);
});

test('change mode opens bottom sheet, options are exclusive radio groups', () => {
  assert.match(html, /change'\)\.onclick=\(\)=>setSheet\(true\)/);
  assert.match(html, /role="radiogroup"/);
  assert.ok(html.includes("o[g]=v"));
  assert.match(html, /selbtn/);
  assert.match(html, /toggleSel/);
});

test('lobby is per mode and top tabs match Fortnite layout', () => {
  for (const tab of ['PLAY','DISCOVER','SEASON','SHOP','LOCKER','PASSES','QUESTS','COMPETE','CAREER'])
    assert.match(html, new RegExp(`>${tab}<`));
  assert.match(html, /renderMode\(\)/);
  assert.match(html, /READY!/);
  assert.match(html, /pickMode\('\$\{modeId\}',1\)/);
});
