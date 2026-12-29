// New era handcrafted per-mode rules file, swarm batch 58 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011475-snake-osmometer-membrane-cell",
  "label": "✨ Snake Osmometer Membrane Cell",
  "family": "osmometer",
  "desc": "Fill the cell, stretch the membrane, watch the column, judge the pull.",
  "tempo": 1.05,
  "rules": {
    "objective": "An osmometer lets solvent cross a membrane into the stronger solution until the rising column balances the pull; a leaking seal fakes equilibrium early.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D osmometer map geometry in the three.js scene, 6 obstacles, tick 96 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.05, clock 120 s.",
    "special": "OSMOMETER: FILL x1 MEMBRANE x2 COLUMN x1 PULL x1. FILL REFUSED - AIR IN THE CELL. COLUMN CLAIMED THROUGH A LEAK. JUDGED THE LEAK, NOT THE PULL. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 58 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cell Filled No Air",
      "hint": "Cell Filled No Air - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Membrane Stretched Tight",
      "hint": "Membrane Stretched Tight - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Column Climbing Steady",
      "hint": "Column Climbing Steady - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Osmotic Pull Judged True",
      "hint": "Osmotic Pull Judged True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "osmometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011475-snake-osmometer-membrane-cell",
    "✨ Snake Osmometer Membrane Cell",
    "Fill the cell, stretch the membrane, watch the column, judge the pull.",
    96,
    6,
    2,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
