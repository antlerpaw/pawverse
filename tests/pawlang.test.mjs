// PawLang -> WASM Pawverse modes: instantiate the committed .wasm
// builds (compiled from pawlang/*.paw by pawc-wasm) and play them.
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";
import assert from "node:assert";

async function load(name, seed = 67) {
  const log = [];
  const pixels = new Map();
  const beeps = [];
  let nowMs = 0;
  let state = seed;
  let memory = null;
  const env = {
    print_i32: (v) => log.push(String(v)),
    print_str: (ptr, len) => {
      log.push(new TextDecoder().decode(new Uint8Array(memory.buffer, ptr, len)));
    },
    fb_pixel: (x, y, color) => pixels.set(x + "," + y, color),
    fb_clear: () => pixels.clear(),
    key_poll: () => 0,
    beep: (freq, ms) => beeps.push([freq, ms]),
    timer_now_s: () => Math.floor(Date.UTC(2026, 11, 27, 11) / 1000),
    timer_ms: () => nowMs,
    rand_below: (n) => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state % n;
    },
  };
  const { instance } = await WebAssembly.instantiate(
    readFileSync(new URL(`../pawlang/wasm/${name}.wasm`, import.meta.url)), { env });
  memory = instance.exports.memory;
  return { ex: instance.exports, log, pixels, beeps, advanceMs: (ms) => { nowMs += ms; } };
}

test("pawlang sources and wasm builds exist for every mode", () => {
  for (const m of ["snake", "puppygirl", "hybrid", "battle", "rocket"]) {
    assert.ok(existsSync(new URL(`../pawlang/${m}.paw`, import.meta.url)), m + ".paw");
    assert.ok(existsSync(new URL(`../pawlang/wasm/${m}.wasm`, import.meta.url)), m + ".wasm");
  }
  const host = readFileSync(new URL("../pawlang/index.html", import.meta.url), "utf8");
  assert.ok(host.includes("WebAssembly.instantiate"), "web host instantiates wasm");
  assert.ok(host.includes("wasm/"), "host loads committed wasm builds");
});

test("hybrid waits for first input, then moves and can restart", async () => {
  const { ex, log, pixels } = await load("hybrid");
  ex.main();
  assert.ok(log[0].includes("PawLang wasm"));
  const x0 = ex.get_head_x();
  for (let t = 0; t < 90; t++) ex.frame(t, 0);
  assert.equal(ex.get_head_x(), x0, "no instant loss before first input");
  assert.equal(ex.is_alive(), 1);
  ex.frame(90, 4); // right, tick 90 steps
  assert.equal(ex.get_head_x(), x0 + 1);
  assert.equal(ex.is_started(), 1);
  assert.ok(pixels.size > 500, "hybrid drawn: " + pixels.size);
  ex.frame(91, 7); // restart
  assert.equal(ex.is_started(), 0);
  assert.equal(ex.score(), 0);
});

test("hybrid pretty layer: decor, cloud shade, eat beep from PawLang", async () => {
  const { ex, pixels, beeps, advanceMs } = await load("hybrid");
  ex.main();
  pixels.clear();
  ex.frame(0, 0);
  const colors = new Set(pixels.values());
  assert.ok(colors.has(0xff55ff), "pal16 pink decor flowers/paw prints");
  assert.ok(colors.has(1005106), "cloud shade cells drawn");
  assert.ok(colors.size >= 6, "rich palette: " + colors.size);
  // Drive right into the bone at (22,12): steps every 9 ticks.
  beeps.length = 0;
  ex.frame(0, 4);
  for (let t = 1; t <= 60; t++) { advanceMs(16); ex.frame(t, 0); }
  assert.ok(ex.score() >= 50, "bone eaten, score " + ex.score());
  assert.ok(beeps.some(([f, ms]) => f === 1319 && ms === 60),
    "apple beep from PawLang beep_event: " + JSON.stringify(beeps));
});

test("battle royale: move, shoot, build, zone shrinks", async () => {
  const { ex, pixels } = await load("battle");
  ex.main();
  assert.equal(ex.get_alive(), 20);
  const x0 = ex.get_px();
  ex.frame(1, 4);
  assert.equal(ex.get_px(), x0 + 1);
  const ammo0 = ex.get_ammo();
  ex.frame(2, 5);
  assert.equal(ex.get_ammo(), ammo0 - 1);
  const wood0 = ex.get_wood();
  ex.frame(3, 6);
  assert.equal(ex.get_wood(), wood0 - 10);
  const zone0 = ex.get_zone();
  for (let t = 10; t <= 410; t += 10) ex.frame(t, 0);
  assert.ok(ex.get_zone() < zone0, "zone shrank");
  assert.ok(pixels.size > 500, "battle drawn: " + pixels.size);
});

test("rocket paw: ball moves, boost spends, goals reset kickoff", async () => {
  const { ex, pixels } = await load("rocket");
  ex.main();
  ex.frame(1, 4); // start + move right
  const bx = ex.get_ball_x();
  for (let t = 7; t <= 70; t += 7) ex.frame(t, 0);
  assert.notEqual(ex.get_ball_x(), bx, "ball in play");
  const boost0 = ex.get_boost();
  ex.frame(71, 5);
  assert.ok(ex.get_boost() < boost0, "boost spent");
  assert.ok(pixels.size > 500, "rocket drawn: " + pixels.size);
  ex.frame(72, 6); // restart
  assert.equal(ex.get_me(), 0);
  assert.equal(ex.get_foe(), 0);
});

test("snake and puppygirl cores run from pawlang wasm", async () => {
  const snake = await load("snake");
  snake.ex.main();
  const sx = snake.ex.get_head_x();
  snake.ex.frame(0, 0);
  assert.equal(snake.ex.get_head_x(), sx, "snake waits for first input");
  assert.equal(snake.ex.is_started(), 0);
  snake.ex.frame(8, 4); // right, tick 8 steps
  assert.equal(snake.ex.get_head_x(), sx + 1);
  assert.equal(snake.ex.is_started(), 1);
  const pup = await load("puppygirl");
  pup.ex.main();
  const px = pup.ex.get_pup_x();
  pup.ex.frame(1, 4);
  assert.equal(pup.ex.get_pup_x(), px + 1);
  assert.equal(pup.ex.get_lives(), 3);
});

test("snake pretty layer: meadow, cloud, gradient, eat beep, restart", async () => {
  const { ex, pixels, beeps, advanceMs } = await load("snake");
  ex.main();
  pixels.clear();
  ex.frame(0, 0);
  const colors = new Set(pixels.values());
  assert.ok(colors.has(1005106), "cloud shade cells drawn");
  assert.ok(colors.has(16777045), "yellow head, never green on green");
  assert.ok(colors.has(16361684), "pink body");
  assert.ok(colors.size >= 6, "rich palette: " + colors.size);
  // Drive right into the fixed apple at (20,12): steps every 8 ticks.
  beeps.length = 0;
  ex.frame(0, 4);
  for (let t = 1; t <= 40; t++) { advanceMs(16); ex.frame(t, 0); }
  assert.ok(ex.score() >= 1, "apple eaten, score " + ex.score());
  assert.ok(beeps.some(([f, ms]) => f === 1319 && ms === 60),
    "apple beep from PawLang beep_event: " + JSON.stringify(beeps));
  ex.frame(41, 7); // restart
  assert.equal(ex.score(), 0);
  assert.equal(ex.is_started(), 0);
  assert.equal(ex.get_length(), 6);
});

test("puppygirl pretty layer: ears, antlers, hearts, bone beep", async () => {
  const { ex, pixels, beeps } = await load("puppygirl");
  ex.main();
  pixels.clear();
  ex.frame(1, 0);
  const colors = new Set(pixels.values());
  assert.ok(colors.has(1005106), "cloud shade cells drawn");
  assert.ok(colors.has(12458077), "puppy ears");
  assert.ok(colors.has(16639626), "deer antlers");
  assert.ok(colors.size >= 7, "rich palette: " + colors.size);
  // Walk to the fixed bone at (16,6) from (4,12), deer is slower.
  beeps.length = 0;
  let t = 2;
  for (let i = 0; i < 12; i++) ex.frame(t++, 4);
  for (let i = 0; i < 6; i++) ex.frame(t++, 1);
  assert.ok(ex.score() >= 1, "bone eaten, score " + ex.score());
  assert.ok(beeps.some(([f, ms]) => f === 1319 && ms === 60),
    "bone beep from PawLang beep_event: " + JSON.stringify(beeps));
  ex.frame(t, 7); // restart
  assert.equal(ex.score(), 0);
  assert.equal(ex.get_lives(), 3);
});

test("battle pretty layer: storm, island decor, hp bar, shoot beep", async () => {
  const { ex, pixels, beeps, advanceMs } = await load("battle");
  ex.main();
  pixels.clear();
  ex.frame(1, 0);
  const colors = new Set(pixels.values());
  assert.ok(colors.size >= 8, "rich palette: " + colors.size);
  assert.ok(colors.has(16361684), "pink player / loot / hp bar");
  beeps.length = 0;
  advanceMs(1000);
  ex.frame(2, 5); // shoot
  assert.ok(beeps.some(([f, ms]) => f === 660 && ms === 40),
    "shoot beep from PawLang beep_event: " + JSON.stringify(beeps));
  advanceMs(1000);
  ex.frame(3, 6); // build
  assert.ok(beeps.some(([f, ms]) => f === 880 && ms === 70),
    "build beep from PawLang beep_event: " + JSON.stringify(beeps));
});

test("rocket pretty layer: pitch, pads refill boost, boost beep", async () => {
  const { ex, pixels, beeps, advanceMs } = await load("rocket");
  ex.main();
  pixels.clear();
  ex.frame(1, 0);
  const colors = new Set(pixels.values());
  assert.ok(colors.has(1005106), "cloud shade over the pitch");
  assert.ok(colors.has(16639626), "deer antlers");
  assert.ok(colors.has(16622767), "car cabin");
  assert.ok(colors.size >= 8, "rich palette: " + colors.size);
  // Drive from (6,12) onto the boost pad at (8,6).
  const boost0 = ex.get_boost();
  let t = 2;
  ex.frame(t++, 4); ex.frame(t++, 4);
  for (let i = 0; i < 6; i++) ex.frame(t++, 1);
  assert.equal(ex.get_car_x(), 8);
  assert.equal(ex.get_car_y(), 6);
  assert.ok(ex.get_boost() >= boost0 + 30,
    "pad refilled boost: " + boost0 + " -> " + ex.get_boost());
  beeps.length = 0;
  advanceMs(1000);
  ex.frame(t, 5); // boost
  assert.ok(beeps.some(([f, ms]) => f === 660 && ms === 40),
    "boost beep from PawLang beep_event: " + JSON.stringify(beeps));
});
