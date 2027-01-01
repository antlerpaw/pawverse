import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
await import('../icons.js');
const PawIcons = globalThis.PawIcons;
const lobby = fs.readFileSync(new URL('../modes/lobby.html', import.meta.url), 'utf8');

test('icon set covers tabs, modes and cards, all original svg', () => {
  for (const n of ['search','play','discover','library','browse','season','shop','locker','pass','crew','quests','compete','career','create','account','friends','coin','emote','island','snake','puppy','rocket','hybrid','music','brick','pawlans','bed','skyblock','aura','tanks','pawlang'])
    assert.ok(PawIcons.has(n), n);
  const svg = PawIcons.svg('shop', 22);
  assert.match(svg, /^<svg class="pawicon" viewBox="0 0 24 24" width="22"/);
  assert.ok(!svg.includes('emoji'));
  assert.match(PawIcons.modeIcon('br'), /pawicon/);
  assert.match(PawIcons.svg('nope'), /pawicon/, 'fallback paw');
});

test('lobby uses drawn icons, not emoji text wall', () => {
  assert.match(lobby, /icons\.js\?v=1/);
  assert.match(lobby, /TABICON/);
  assert.match(lobby, /PawIcons\.modeIcon\(a\.dataset\.mode\)/);
  assert.match(lobby, /#tabs button \.tablabel\{display:none\}/, 'portrait icon-only tabs');
  for (const e of ['🔍','👥','💃 EMOTE','🪙 ']) assert.ok(!lobby.includes(e), 'no ' + e);
});

test('icons normalize null, non-string, and oversized inputs safely', () => {
  for (const value of [null, {}, [], 'x'.repeat(10000)]) {
    assert.doesNotThrow(() => PawIcons.svg(value, value));
    assert.doesNotThrow(() => PawIcons.modeIcon(value));
    assert.equal(PawIcons.has(value), false);
  }
  assert.match(PawIcons.svg(null, null), /width="22" height="22"/);
  assert.match(PawIcons.svg('paw', Infinity), /width="22" height="22"/);
  assert.match(PawIcons.svg('paw', 1e100), /width="256" height="256"/);
  assert.match(PawIcons.svg('x'.repeat(10000), 22), /<svg/);
});
