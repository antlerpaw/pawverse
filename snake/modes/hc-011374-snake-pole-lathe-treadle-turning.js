// New era handcrafted per-mode rules file, swarm batch 41 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011374-snake-pole-lathe-treadle-turning",
  "label": "✨ Snake Pole Lathe Treadle Turning",
  "family": "polelathe",
  "desc": "Treadle the pole, cut on the forward stroke, caliper, part it off.",
  "tempo": 1.02,
  "rules": {
    "objective": "A spring pole bends over the lathe and the snake head is the gouge. Treadle three strokes so the cord spins the blank toward you, cut only on the forward stroke while the wood turns into the edge, caliper the diameter true, then part the finished piece off. Cutting on the return stroke tears the grain backwards, and parting before the caliper leaves a club, not a leg.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D polelathe map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "POLELATHE: TREADLE wraps one cord stroke. GOUGE cuts one treadled blank. CALIPER needs three cuts or the blank stays a club. PART banks a calipered piece and snaps an unmeasured one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 41 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Pole treadled",
      "hint": "Pole treadled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Blank gouged",
      "hint": "Blank gouged - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Diameter calipered",
      "hint": "Diameter calipered - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Piece parted",
      "hint": "Piece parted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "polelathe",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011374-snake-pole-lathe-treadle-turning",
    "✨ Snake Pole Lathe Treadle Turning",
    "Treadle the pole, cut on the forward stroke, caliper, part it off.",
    99,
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
