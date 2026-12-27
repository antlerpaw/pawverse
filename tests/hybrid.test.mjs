import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('hybrid does not instant-lose on a phone',()=>{
  const e=read('modes/engine.js');
  // No absolute desktop spawn next to a phone-width right wall.
  assert.ok(!e.includes('body:[{x:300,y:300}]'));
  assert.ok(!e.includes('bone:{x:600,y:300}'));
  // Head starts centred, game waits for first input, deer wait too.
  assert.ok(e.includes('const cx=W/2,cy=H/2'));
  assert.ok(e.includes('started:false'));
  assert.ok(e.includes('if(hy.started){hy.acc+=1/60'));
  assert.ok(e.includes('if(hy.started&&!over){d.x+='));
  assert.ok(e.includes('Swipe, D-pad or WASD to start'));
  // Phone controls: swipe direction and an on-screen D-pad, tap to restart.
  assert.ok(e.includes("pad.id='dpad'"));
  assert.ok(e.includes('hySetDir(Math.sign(dx),0)'));
  assert.ok(e.includes('Tap / R = restart'));
  // Reverse input cannot fold the snake into its own tail.
  assert.ok(e.includes('x===-hy.dir.x&&y===-hy.dir.y'));
  // Hybrid is real 3D now and no longer loads the 2D engine.
  assert.ok(read('modes/hybrid.html').includes('hybrid-3d.js'));
  assert.ok(!read('modes/hybrid.html').includes('engine.js'));
});
