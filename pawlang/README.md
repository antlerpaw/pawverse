# Pawverse modes in PawLang, compiled to WebAssembly

Play: https://antlerpaw.github.io/pawverse/pawlang/ (`?mode=hybrid|battle|rocket|snake|puppygirl`)

Jan asked for Pawverse modes in PawLang, web-compiled somehow. This is
that: the mode logic is PawLang source, compiled to WebAssembly, run in
the browser. No JavaScript game logic, no transpiling PawLang to JS.

| Mode | Source | Wasm build |
|---|---|---|
| Snake core | `snake.paw` | `wasm/snake.wasm` |
| Puppygirl core | `puppygirl.paw` | `wasm/puppygirl.wasm` |
| Hybrid (puppygirl snake, bones, deer) | `hybrid.paw` | `wasm/hybrid.wasm` |
| Battle Royale Paw (20 fighters, loot, zone, build, shoot) | `battle.paw` | `wasm/battle.wasm` |
| Rocket Paw (car soccer, boost, deer AI, first to 5) | `rocket.paw` | `wasm/rocket.wasm` |

## Pipeline

```
.paw --pawc-wasm--> WAT --tools/wat2wasm.mjs--> .wasm --browser--> play
```

- `pawc-wasm` is the PawLang-to-WebAssembly compiler written in PawLang
  itself, in [antlerpaw/pawlang](https://github.com/antlerpaw/pawlang)
  (`wasm/pawc-wasm.paw`). Zero LLVM, zero Emscripten.
- `tools/wat2wasm.mjs` is the original tiny WAT assembler for the subset
  pawc-wasm emits, vendored from antlerpaw/pawlang. It exists honestly
  because PawLang strings are C strings and cannot hold NUL bytes yet,
  so direct binary emission from PawLang is not possible until a
  byte-string runtime exists.
- `index.html` is a thin host only: framebuffer, keys, swipe, D-pad,
  random, print, a beep player, two clocks, HUD text read from wasm
  exports. All rules live in the `.paw` files.
- `stdlib.paw` is the PawLang scene stdlib vendored from
  antlerpaw/pawlang (palette, shapes, tween/pulse, particles, beep
  events, seeded RNG, cloud timer). All five modes include it:
  Hybrid and Snake get meadow flowers, corner paw prints, drifting
  cloud shade, gradient bodies and pulsing pickups; Puppygirl adds
  puppy ears, deer antlers and pulsing life hearts; Battle Royale
  gets island decor, dark storm cells outside the zone, pulsing
  loot, wounded bots shading red and an hp bar; Rocket Paw gets
  painted pitch lines, a center circle, pulsing goals, boost pads
  and a fading ball trail. Particle bursts and beep events fire on
  eats, hits, pickups, goals and deaths in every mode. Design:
  pawlang `docs/PRETTY-PAWLANG.md`.
- The wasm backend has no arrays yet, so bodies, bots, loot and walls
  live in linear memory via `peek`/`poke`, stated in each source.

Rebuild (needs a pawlang checkout next to this repo, or `PAWLANG_DIR`):

```sh
cd pawlang && ./build.sh
```

Tests instantiate the committed `.wasm` builds and play them headless:

```sh
node --test tests/pawlang.test.mjs
```

## Honest limits

- These are the PawLang cores of the modes on a 32x24 grid. The full
  Snake 3D catalog (11,112 modes), Puppygirl catalog (406 modes) and
  the 3D Pawverse world still run from their existing builds; porting
  every mode to PawLang is staged work, per-mode, with parity tests.
- Hybrid and Snake wait for the first input, so a phone player
  cannot lose instantly before moving. Restart works in every mode.
- Original assets only, hand-drawn cells, zero copied game art.

AAA scene layer: games call stdlib.paw scene_entity() and the host
renders modeled puppygirl/deer/snake/car/fighter assets with
animation, ACES lighting, rim/fill lights and smoothed camera
focus. scene_arena(theme) adds a living prop ring outside the
board per mode (swaying themed trees and paw banners, pulsing
lamps with halos, flowers, mossy rocks) that never occludes play.
