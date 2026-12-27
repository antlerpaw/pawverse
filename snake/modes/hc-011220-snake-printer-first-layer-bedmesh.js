// New era handcrafted per-mode rules file, swarm 2026-12-27 15:29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011220-snake-printer-first-layer-bedmesh",
  "label": "🖨️ Snake Printer First Layer Bed Mesh",
  "family": "firstlayer",
  "desc": "Level four corners and set Z offset for a squished first layer.",
  "tempo": 0.96,
  "rules": {
    "objective": "A first layer fails two ways: nozzle too high and lines sit round and loose, too low and it ploughs translucent ridges. Four bed screws tilt the plane, Z offset shifts the whole plane, and the test skirt only shows truth where it prints. Level corners in a star pattern, then set offset once, because chasing offset corner by corner tilts what you just leveled. Second plate is warped in the middle and needs mesh compensation on top.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D firstlayer map geometry in the three.js scene, 4 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "Plane tilt versus global offset separation, star-pattern leveling, warped plate needs mesh, not more screw turns.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Home and heat the bed",
      "hint": "Home and heat the bed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Print the test skirt",
      "hint": "Print the test skirt - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Level corners star pattern",
      "hint": "Level corners star pattern - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Set Z offset once",
      "hint": "Set Z offset once - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Compensate the warped plate",
      "hint": "Compensate the warped plate - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "firstlayer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011220-snake-printer-first-layer-bedmesh",
    "🖨️ Snake Printer First Layer Bed Mesh",
    "Level four corners and set Z offset for a squished first layer.",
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
