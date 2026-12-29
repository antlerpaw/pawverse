import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const js=()=>read('modes/hybrid-3d.js');
const html=()=>read('modes/hybrid.html');

test('hybrid is real 3D with three.js WebGL and a perspective camera',()=>{
  const e=js();
  assert.ok(e.includes("import * as THREE from '../snake/vendor/three.module.js'"));
  assert.ok(e.includes('new THREE.WebGLRenderer'));
  assert.ok(e.includes('new THREE.PerspectiveCamera'));
  assert.ok(e.includes('new THREE.Scene'));
  // Arena floor with grid and walls, not a 2D canvas.
  assert.ok(e.includes('GridHelper'));
  assert.ok(e.includes('floorTexture'));
  assert.ok(!e.includes("getContext('2d')")||e.includes('CanvasTexture'));
  assert.ok(html().includes('<script type="module" src="hybrid-3d.js?v=joy2"></script>'));
  assert.ok(!html().includes('engine.js'));
});

test('hybrid waits for first input, no instant lose',()=>{
  const e=js();
  assert.ok(e.includes('started=false'));
  assert.ok(e.includes('if(started&&!over){'));
  assert.ok(e.includes('Swipe, D-pad or WASD to start'));
  // Head starts centred and deer start in far corners.
  assert.ok(e.includes('body.push({x:-i,z:0})'));
  assert.ok(e.includes('addDeer(-6,-6);addDeer(6,-6)'));
  // First input rebuilds the tail behind the chosen direction.
  assert.ok(e.includes('body.push({x:-x*i,z:-z*i})'));
  // Reversing into the tail is rejected once running.
  assert.ok(e.includes('if(x===-last.x&&z===-last.z)return'));
});

test('hybrid controls: D-pad, swipe, WASD and arrows, up is away',()=>{
  const e=js(),h=html();
  assert.ok(h.includes('id="dpad"'));
  assert.ok(h.includes('data-dir="0,-1"'));
  assert.ok(h.includes('data-dir="-1,0"'));
  assert.ok(h.includes('data-dir="0,1"'));
  assert.ok(h.includes('data-dir="1,0"'));
  assert.ok(e.includes("document.querySelectorAll('#dpad button')"));
  assert.ok(e.includes('setDir(Math.sign(dx),0)'));       // swipe
  assert.ok(e.includes('w:[0,-1],arrowup:[0,-1]'));       // up = away (-z)
  assert.ok(e.includes('s:[0,1],arrowdown:[0,1]'));
  assert.ok(e.includes("if(k==='r'){reset();return}"));  // R restart
  assert.ok(e.includes('if(over){reset();return}'));      // tap restart
});

test('hybrid mechanics: bone grows the snake, deer chase, deaths, HUD, XP',()=>{
  const e=js();
  assert.ok(e.includes('boneMesh'));                        // 3D bone
  assert.ok(e.includes('targetLen+=3'));                   // grow on bone
  assert.ok(e.includes('score+=50'));
  assert.ok(e.includes('deerMesh'));                       // 3D deer
  assert.ok(e.includes('antlers')||e.includes('branch'));  // antler branches
  assert.ok(e.includes('function moveDeer'));
  assert.ok(e.includes("die('DEER GOT YOU!')"));
  assert.ok(e.includes("die('WALL!')"));
  assert.ok(e.includes("die('TAIL!')"));
  assert.ok(e.includes('puppyHead'));                      // ears and bow head
  assert.ok(e.includes("awardProgress('puppy',5,{bones:1})"));
  assert.ok(e.includes('window.hybridState='));
  assert.ok(read('modes/hybrid.html').includes('id="stats"'));
});
