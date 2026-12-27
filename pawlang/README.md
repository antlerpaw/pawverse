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
  events, seeded RNG, cloud timer). Hybrid includes it for decor
  flowers, corner paw prints, drifting cloud shade, gradient body,
  pulsing bone, particle bursts and eat/death beeps; the other
  modes adopt it next. Design: pawlang `docs/PRETTY-PAWLANG.md`.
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
- Hybrid waits for the first input, so a phone player cannot lose
  instantly before moving.
- Original assets only, hand-drawn cells, zero copied game art.
