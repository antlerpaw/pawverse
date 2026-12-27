// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011128-snake-kiln-cone-order",
  "label": "🏺 Snake Kiln Cone Order",
  "family": "kilncones",
  "desc": "Touch the pyrometric cones smallest to largest as the kiln cools.",
  "tempo": 1.02,
  "rules": {
    "objective": "Four witness cones stand by the kiln, each bending at a different heat. Touch them smallest to largest while the kiln cools, then bank at the kiln mouth. Reach 12 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the kilncones layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kilncones map geometry in the three.js scene, 5 obstacles, tick 94 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 90 s.",
    "special": "Size ordering under a cooling clock: read cone height, not colour, and one wrong size cracks the firing and restarts the order.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011128-snake-kiln-cone-order",
    "🏺 Snake Kiln Cone Order",
    "Touch the pyrometric cones smallest to largest as the kiln cools.",
    94,
    5,
    16,
    1,
    1,
    0,
    90,
    12,
    0
  ]
};
