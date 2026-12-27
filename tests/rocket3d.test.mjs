import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs';
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('rocket paw shell loads the 3D module, not the 2D engine', () => {
  const h = read('modes/rocket-paw.html');
  assert.ok(h.includes('rocket-3d.js'), 'shell loads rocket-3d.js');
  assert.ok(!h.includes('engine.js'), 'old 2D canvas engine is gone from the shell');
  assert.ok(!h.includes('<canvas'), 'no 2D canvas in the shell');
  for (const id of ['id="game"', 'id="score"', 'id="joy"', 'id="knob"', 'id="btn-boost"', 'id="btn-jump"', 'id="boostfill"', 'id="banner"'])
    assert.ok(h.includes(id), id);
  assert.match(h, /WASD \/ arrows drive - Space boost - Shift jump/);
  assert.match(h, /first to 5/);
});

test('rocket paw is real Three.js 3D: renderer, camera, arena, goals', () => {
  const s = read('modes/rocket-3d.js');
  for (const k of [
    "from '../snake/vendor/three.module.js'",
    'new THREE.WebGLRenderer',
    'new THREE.PerspectiveCamera',
    'new THREE.Scene',
    'buildGoal(1', 'buildGoal(-1', "'YOUR GOAL'", "'DEER GOAL'",
    'goal detection', "onGoal('you')", "onGoal('deer')",
    'glass walls', 'floor markings', 'centre circle',
    'WIN_SCORE = 5', 'MATCH_TIME = 120', 'kickoff()', 'GOLDEN GOAL',
  ]) assert.ok(s.includes(k), k);
});

test('cars, ball physics, boost pads, jump and flip exist', () => {
  const s = read('modes/rocket-3d.js');
  for (const k of [
    "makeDriver('puppy'", "makeDriver('deer'", 'deer antlers', 'puppy ears',
    'spoiler', 'wheels.push', 'tyre.rotation.x +=', 'boost flames',
    'GRAVITY', 'floor bounce and rolling friction', 'rolling rotation',
    'boost pads', 'p.timer = 7', 'car.boost = clamp(car.boost + p.amount',
    'second press in the air flips', 'collideCarBall', 'readDeerInput',
    'chase camera behind the player car', 'window.rocketState',
    "localStorage.getItem('pawverse')", "localStorage.setItem('pawverse'",
  ]) assert.ok(s.includes(k), k);
});

test('controls: WASD, Space boost, Shift jump, joystick up is forward', () => {
  const s = read('modes/rocket-3d.js');
  for (const k of ['keys.w || keys.arrowup', 'keys.s || keys.arrowdown', 'keys.a || keys.arrowleft', 'keys.d || keys.arrowright'])
    assert.ok(s.includes(k), k);
  assert.ok(s.includes("keys[' '] || touch.boost"), 'Space boosts');
  assert.ok(s.includes("k === 'shift'"), 'Shift jumps');
  // joystick up gives a negative y, and throttle must turn that into forward
  assert.ok(s.includes('throttle = -joy.y'), 'joystick up = forward, not inverted');
  assert.ok(s.includes('steer = joy.x'), 'joystick right = steer right');
  assert.ok(s.includes("holdButton('btn-boost'") && s.includes("holdButton('btn-jump'"), 'phone BOOST and JUMP buttons wired');
});

test('no em dashes in rocket paw files', () => {
  for (const p of ['modes/rocket-paw.html', 'modes/rocket-3d.js', 'tests/rocket3d.test.mjs'])
    assert.ok(!read(p).includes('\u2014'), p);
});
