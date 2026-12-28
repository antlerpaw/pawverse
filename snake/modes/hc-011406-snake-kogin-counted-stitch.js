// New era handcrafted per-mode rules file, swarm batch 46 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011406-snake-kogin-counted-stitch",
  "label": "✨ Snake Kogin Counted Stitch",
  "family": "kogin",
  "desc": "Count the warp threads, stitch the diamond, turn the row, block it square.",
  "tempo": 1.06,
  "rules": {
    "objective": "Kogin counts warp threads on indigo hemp and stitches white diamonds by odd counts only, building snowflake geometry one counted row at a time, and the snake head is the needle. Count three thread groups, stitch the diamond row, turn at the edge, then block it square. Stitching uncounted threads breaks the diamond, and blocking a crooked row sets the skew in.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kogin map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "KOGIN: COUNT tallies one warp group. STITCH works one counted diamond. TURN needs three stitched diamonds or the pattern skews. BLOCK banks a square cloth and sets a crooked row in.",
    "study": "New mechanic, no variant and no reskin, swarm batch 46 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Warp counted",
      "hint": "Warp counted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Diamond stitched",
      "hint": "Diamond stitched - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Row turned",
      "hint": "Row turned - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Cloth blocked square",
      "hint": "Cloth blocked square - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "kogin",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011406-snake-kogin-counted-stitch",
    "✨ Snake Kogin Counted Stitch",
    "Count the warp threads, stitch the diamond, turn the row, block it square.",
    97,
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
