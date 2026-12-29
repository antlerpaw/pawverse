import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

// Convention (2026-12-27): joystick up = forward away from camera,
// down = toward camera, left/right match screen, camera-relative.
test('BR right vector is screen right, not inverted', () => {
  const s = read('modes/battle-royale-3d.js');
  assert.ok(s.includes('right=V3(-forward.z,0,forward.x)'));
  assert.ok(s.includes('-joy.y')); // up = forward
  // yaw=PI: forward (0,-1) into screen, right must be +x
  const f = { x: Math.sin(Math.PI), z: Math.cos(Math.PI) };
  assert.ok(-f.z > 0.99 && Math.abs(f.x) < 0.01);
});
test('lobby/rocket/hybrid axes + cache-bust versions', () => {
  assert.ok(read('live3d.js').includes('mz=-joyVec.y'));
  assert.ok(read('index.html').includes('live3d.js?v=10'));
  assert.ok(read('index.html').includes('live3d.js?v=11'));
  const r = read('modes/rocket-3d.js');
  assert.ok(r.includes('throttle = -joy.y') && r.includes('steer = joy.x'));
  assert.ok(read('modes/rocket-paw.html').includes('rocket-3d.js?v=joy2'));
  assert.ok(read('modes/battle-royale.html').includes('battle-royale-3d.js?v=weapontypes1'));
  assert.ok(read('modes/hybrid.html').includes('hybrid-3d.js?v=joy2'));
  const h = read('modes/hybrid.html');
  assert.ok(h.includes('data-dir="0,-1"') && h.includes('data-dir="1,0"'));
});
test('snake/puppy/pawlang touch axes', () => {
  const mc = read('snake/mobile-controls.js');
  assert.ok(mc.includes('z: Math.sign(dy)')); // swipe up dy<0 -> z=-1 away
  const pj = read('puppy/index.html');
  assert.ok(pj.includes('+ stickVec.y')); // stick up dy<0 -> z negative, camera at +z
  assert.ok(pj.includes('+ stickVec.x'));
  const pl = read('pawlang/index.html');
  assert.ok(pl.includes('data-key="1"') && pl.includes('pendingKey=dy>0?2:1'));
});
