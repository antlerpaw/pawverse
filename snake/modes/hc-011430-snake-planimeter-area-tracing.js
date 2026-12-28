// New era handcrafted per-mode rules file, swarm batch 50 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011430-snake-planimeter-area-tracing",
  "label": "✨ Snake Planimeter Area Tracing",
  "family": "planimeter",
  "desc": "Anchor the pole, trace the boundary, roll the wheel, read the area.",
  "tempo": 1.06,
  "rules": {
    "objective": "A polar planimeter measures the area of any shape on a map: anchor the pole arm, walk the tracing point once around the boundary, and the measuring wheel rolls and slips in exact proportion to the enclosed area. Tracing without the anchor walks the whole instrument off the sheet, and reading the vernier mid-trace counts an open shape.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D planimeter map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "PLANIMETER: ANCHOR plants the pole, TRACE walks the boundary three times, WHEEL only counts a closed trace, AREA banks the measurement, two rounds bank 3 bonus points. Tracing unanchored resets the walk, reading an open shape resets the stage.",
    "study": "New mechanic, no variant and no reskin, swarm batch 50 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Pole anchored",
      "hint": "Pole anchored - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Boundary traced",
      "hint": "Boundary traced - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Wheel rolled",
      "hint": "Wheel rolled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Area read",
      "hint": "Area read - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "planimeter",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011430-snake-planimeter-area-tracing",
    "✨ Snake Planimeter Area Tracing",
    "Anchor the pole, trace the boundary, roll the wheel, read the area.",
    98,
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
