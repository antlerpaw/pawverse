// PawLang modes page 3D host: the wasm cores stay untouched, the host
// renders their 32x24 framebuffer grid as a Three.js voxel scene.
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert";

const host = readFileSync(new URL("../pawlang/index.html", import.meta.url), "utf8");

test("host renders the framebuffer as a real Three.js 3D scene", () => {
  assert.ok(host.includes('"three":"../snake/vendor/three.module.js"'),
    "three.js from the vendored copy, no CDN");
  assert.ok(host.includes('import * as THREE from "three"'));
  assert.ok(host.includes("new THREE.WebGLRenderer"), "WebGL renderer");
  assert.ok(host.includes("new THREE.PerspectiveCamera"), "perspective camera");
  assert.ok(host.includes("new THREE.InstancedMesh"), "instanced voxel cubes");
  assert.ok(host.includes("COLS*ROWS"), "one instance per 32x24 cell");
  assert.ok(host.includes("DirectionalLight") && host.includes("HemisphereLight"),
    "scene lighting");
  assert.ok(host.includes("castShadow") && host.includes("receiveShadow"),
    "shadows for depth");
  assert.ok(host.includes("ground"), "ground tiles under the voxels");
  assert.ok(host.includes("renderer.render(scene,camera)"), "renders every frame");
});

test("cell sampling reads the center pixel, background cells stay flat", () => {
  assert.ok(host.includes("const FB_W=640,FB_H=480,COLS=32,ROWS=24,CELL=20"),
    "640x480 framebuffer, 32x24 grid, 20px cells");
  assert.ok(host.includes("fb[(gy*CELL+10)*FB_W+(gx*CELL+10)]"),
    "sampleCell reads the cell center pixel");
  assert.ok(host.includes("bgColor=color&0xffffff;fb.fill(bgColor)"),
    "fb_clear tracks the background color");
  assert.ok(host.includes("color===bgColor||color===1005106||isEntity||accessory"), "background/entity cells get no voxel");
  assert.ok(host.includes("if(color===prevCell[i]&&!isEntity&&!accessory)continue"),
    "only changed cells update their instance");
  assert.ok(host.includes("voxelHeight(color)"), "non-background cells extrude");
});

test("wasm loading and controls are preserved exactly", () => {
  assert.ok(host.includes('fetch("wasm/"+name+".wasm?v=8")'), "loads committed wasm");
  assert.ok(host.includes("WebAssembly.instantiate"), "instantiates wasm");
  for (const m of ["snake", "puppygirl", "hybrid", "battle", "rocket"]) {
    assert.ok(host.includes(`data-app="${m}"`), m + " mode button");
  }
  assert.ok(host.includes("ArrowUp:1") && host.includes("Space:5") &&
    host.includes("KeyB:6") && host.includes("KeyR:7"), "key map intact");
  assert.ok(host.includes('querySelectorAll("#pad button")'), "D-pad intact");
  assert.ok(host.includes("touchstart") && host.includes("touchend"),
    "swipe intact");
  assert.ok(host.includes("hudText()"), "HUD intact");
  assert.ok(host.includes('get("mode")'), "?mode= deep link intact");
  assert.ok(host.includes("toggle2d"), "small 2D preview toggle");
});

// The sampling contract against the real cores: run each wasm, take the
// framebuffer it drew, sample cell centers like the host does, and check
// a sane number of non-background cells would become voxels.
async function sampledVoxels(name) {
  const fb = new Uint32Array(640 * 480);
  let bg = 0, memory = null, state = 67, nowMs = 0;
  const beeps = [];
  const env = {
    print_i32: () => {},
    print_str: () => {},
    fb_pixel: (x, y, c) => { if (x >= 0 && x < 640 && y >= 0 && y < 480) fb[y * 640 + x] = c & 0xffffff; },
    fb_clear: (c) => { bg = c & 0xffffff; fb.fill(bg); },
    key_poll: () => 0,
    beep: (freq, ms) => beeps.push([freq, ms]),
    timer_now_s: () => Math.floor(Date.UTC(2026, 11, 27, 11) / 1000),
    timer_ms: () => nowMs,
    rand_below: (n) => { state = (state * 1103515245 + 12345) % 2147483648; return state % n; },
  };
  const { instance } = await WebAssembly.instantiate(
    readFileSync(new URL(`../pawlang/wasm/${name}.wasm`, import.meta.url)), { env });
  memory = instance.exports.memory;
  const ex = instance.exports;
  ex.main();
  ex.frame(0, 4); // a first move so waiting cores start
  for (let t = 1; t <= 30; t++) ex.frame(t, 0);
  let voxels = 0;
  const colors = new Set();
  for (let gy = 0; gy < 24; gy++) for (let gx = 0; gx < 32; gx++) {
    const c = fb[(gy * 20 + 10) * 640 + (gx * 20 + 10)];
    if (c !== bg) { voxels++; colors.add(c); }
  }
  return { voxels, colors: colors.size, bg };
}

test("every PawLang core yields a non-empty voxel scene via center sampling", async () => {
  for (const m of ["snake", "puppygirl", "hybrid", "battle", "rocket"]) {
    const { voxels, colors } = await sampledVoxels(m);
    assert.ok(voxels >= 3, `${m}: ${voxels} voxel cells`);
    assert.ok(voxels < 220, `${m}: ground paint stays flat, board not filled (${voxels}/768)`);
    assert.ok(colors >= 2, `${m}: ${colors} distinct voxel colors`);
  }
});

test("AAA scene layer: PawLang emits modeled entities, host builds assets", async () => {
  for (const s of ["scene_entity","puppyModel","deerModel","snakeHeadModel","carModel",
    "treeModel","lampModel","bannerModel","flowerModel","rockModel","THEME_CANOPY",
    "ACESFilmicToneMapping","syncEntities","ENTITY_POOL"])
    assert.ok(host.includes(s), s);
  const stdlib = readFileSync(new URL("../pawlang/stdlib.paw", import.meta.url), "utf8");
  for (const s of ["scene_begin","scene_entity","scene_focus","scene_light","scene_shake","juice_squash","scene_prop","scene_arena"])
    assert.ok(stdlib.includes(s), "stdlib " + s);
  const want = {snake:[1,2,3,18,21,22],puppygirl:[4,5,6,18,21],hybrid:[1,2,5,6,18,22],battle:[7,8,10,19,22],rocket:[11,12,13,21,23]};
  for (const [name,kinds] of Object.entries(want)) {
    const env={print_i32:()=>{},print_str:()=>{},fb_pixel:()=>{},fb_clear:()=>{},
      key_poll:()=>0,beep:()=>{},timer_now_s:()=>0,timer_ms:()=>0,rand_below:n=>67%n};
    const {instance}=await WebAssembly.instantiate(
      readFileSync(new URL(`../pawlang/wasm/${name}.wasm`,import.meta.url)),{env});
    instance.exports.main();
    for(let t=0;t<40;t++)instance.exports.frame(t,t===0?4:0);
    const dv=new DataView(instance.exports.memory.buffer);
    assert.equal(dv.getInt32(44000,true),1347175505,name+" scene magic");
    const n=dv.getInt32(44004,true);assert.ok(n>=3,name+" entities "+n);
    const got=new Set();for(let i=0;i<n;i++)got.add(dv.getInt32(44032+i*20,true));
    for(const k of kinds)assert.ok(got.has(k),`${name} kind ${k} in ${[...got]}`);
    let props=0;for(let i=0;i<n;i++){const b=44032+i*20;
      if(dv.getInt32(b,true)>=18){props++;
        const gx=dv.getInt32(b+4,true),gy=dv.getInt32(b+8,true);
        assert.ok(gx<0||gx>=32||gy<0||gy>=24,name+" prop outside board "+gx+","+gy);}}
    assert.ok(props>=20,name+" arena props "+props);
  }
});
