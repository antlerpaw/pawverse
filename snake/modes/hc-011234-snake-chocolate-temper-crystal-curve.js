// New era handcrafted per-mode rules file, swarm 2026-12-27 18:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011234-snake-chocolate-temper-crystal-curve",
  "label": "🍫 Snake Chocolate Temper Crystal Curve",
  "family": "chocolatetemper",
  "desc": "Melt, cool, seed, rewarm: form V or bloom.",
  "tempo": 1.0,
  "rules": {
    "objective": "Cocoa butter sets in six crystal forms and only form V gives snap and shine: melt out every crystal, cool to grow seeds, then rewarm just enough to melt the unstable forms while keeping form V alive. Overshoot the rewarm and the seeds die, undershoot and thick unstable chocolate blooms grey. The second batch is milk chocolate with a narrower, cooler window.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D chocolatetemper map geometry in the three.js scene, 4 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Crystal curve: melt, cool, seed and rewarm inside a two-degree window or the bar blooms.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 18:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Melt out all crystals",
      "hint": "Melt out all crystals - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Cool to grow seeds",
      "hint": "Cool to grow seeds - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Seed with form V",
      "hint": "Seed with form V - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Rewarm to working point",
      "hint": "Rewarm to working point - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Mould and snap test",
      "hint": "Mould and snap test - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "chocolatetemper",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011234-snake-chocolate-temper-crystal-curve",
    "🍫 Snake Chocolate Temper Crystal Curve",
    "Melt, cool, seed, rewarm: form V or bloom.",
    106,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
