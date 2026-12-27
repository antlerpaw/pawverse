// New era handcrafted per-mode rules file, swarm 2026-12-27 21:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011275-snake-pewter-mould-two-pour",
  "label": "🍽️ Snake Pewter Mould Two Pour",
  "family": "pewtermould",
  "desc": "Close the mould, pour twice, cool, then open on a bright plate.",
  "tempo": 1.0,
  "rules": {
    "objective": "A pewterer clamps the two mould halves, pours molten pewter in two ladles so the plate fills without a cold shut, lets it cool and opens the mould. One ladle leaves a thin rim, opening hot warps the plate, and the deer keep polishing the touchmarks.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pewtermould map geometry in the three.js scene, 5 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "CLOSE, POUR twice, COOL, OPEN: the second ladle must follow the first before cooling, opening before the cool warps the plate and resets the mould. Round two casts more plates.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Mould halves clamped",
      "hint": "Mould halves clamped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "First ladle poured",
      "hint": "First ladle poured - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Second ladle fills",
      "hint": "Second ladle fills - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Cooling in the mould",
      "hint": "Cooling in the mould - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Plate bright and true",
      "hint": "Plate bright and true - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pewtermould",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011275-snake-pewter-mould-two-pour",
    "🍽️ Snake Pewter Mould Two Pour",
    "Close the mould, pour twice, cool, then open on a bright plate.",
    110,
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
