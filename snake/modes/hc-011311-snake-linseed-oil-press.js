// New era handcrafted per-mode rules file, swarm batch 31 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011311-snake-linseed-oil-press",
  "label": "🫘 Snake Linseed Oil Press",
  "family": "oilpress",
  "desc": "Crush the seed, warm the meal once or twice, press it, settle the oil clear.",
  "tempo": 1.02,
  "rules": {
    "objective": "The edge-runner stones grind linseed to meal and the snake head works the press screw. Crush at least two measures, warm the meal once or twice so the oil runs, press the cake, then let the cloudy oil settle before bottling. A third warming scorches the meal and the whole pressing is lost.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D oilpress map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "OIL PRESS: CRUSH adds a measure of meal. HEAT warms it, a third heat scorches and empties the press. PRESS only runs oil with two or more measures warmed once or twice. SETTLE banks clear oil only after a pressing, never straight off the screw.",
    "study": "New mechanic, no variant and no reskin, swarm batch 31 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Seed crushed",
      "hint": "Seed crushed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Meal warmed",
      "hint": "Meal warmed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Cake pressed",
      "hint": "Cake pressed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Oil settled",
      "hint": "Oil settled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "oilpress",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011311-snake-linseed-oil-press",
    "🫘 Snake Linseed Oil Press",
    "Crush the seed, warm the meal once or twice, press it, settle the oil clear.",
    102,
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
