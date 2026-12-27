// New era handcrafted per-mode rules file, swarm batch 36 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011344-snake-cyanotype-sun-print",
  "label": "☀️ Snake Cyanotype Sun Print",
  "family": "cyanotype",
  "desc": "Coat the paper, lay two leaves, expose in sun, wash the blue print.",
  "tempo": 1.0,
  "rules": {
    "objective": "The snake is the cyanotype printer making blue sun prints. Paper is coated with iron salts, two leaves are laid flat on it, then the sheet is exposed in sunlight so the uncovered paper turns deep blue around the pale leaf shapes. A third leaf overlaps the composition into mush, and a second exposure burns the print white.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D cyanotype map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "CYANOTYPE: COAT first, LAY two leaves, a third leaf overlaps the print. EXPOSE once only, a second exposure burns it white. WASH fixes the blue.",
    "study": "New mechanic, no variant and no reskin, swarm batch 36 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Paper coated",
      "hint": "Paper coated - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Two leaves laid",
      "hint": "Two leaves laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Exposed in sun",
      "hint": "Exposed in sun - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Print washed blue",
      "hint": "Print washed blue - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "cyanotype",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011344-snake-cyanotype-sun-print",
    "☀️ Snake Cyanotype Sun Print",
    "Coat the paper, lay two leaves, expose in sun, wash the blue print.",
    106,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
