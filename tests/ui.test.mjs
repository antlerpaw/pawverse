import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('shared M3E design system wired home+lobby+shop',()=>{
 const css=read('ui.css');
 for(const k of ['--pv-pink','--pv-spring','backdrop-filter','prefers-reduced-motion','#shop-panel','#ready','.skin3d-card','.tier-row','@media(max-width:640px)'])
  assert.ok(css.includes(k),k);
 assert.ok(read('index.html').includes('ui.css?v=1'));
 assert.ok(read('index.html').includes('class="pv-home"'));
 assert.ok(read('modes/lobby.html').includes('../ui.css?v=1'));
 assert.ok(read('modes/lobby.html').includes('class="pv-lobby"'));
});

test('shop avatar puppygirl floppy ears collar bone, not cat',()=>{
 const s=read('shop.js');
 assert.ok(!s.includes('M28 38 L36 12'), 'cat ears gone');
 assert.ok(s.includes('C16 34 14 62'), 'floppy ear');
 assert.ok(s.includes('#ff2e88'), 'collar');
 assert.ok(s.includes('#ffd97d'), 'bone tag');
});
