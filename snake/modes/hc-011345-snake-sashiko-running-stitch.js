// New era handcrafted per-mode rules file, swarm batch 36 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011345-snake-sashiko-running-stitch",
  "label": "🪡 Snake Sashiko Running Stitch",
  "family": "sashiko",
  "desc": "Mark the grid, stitch three even rows, hem the mended cloth.",
  "tempo": 0.96,
  "rules": {
    "objective": "The snake is the sashiko mender strengthening cloth with rows of running stitch. The grid is marked in chalk first, then three even rows of white thread are stitched through the layers, then the cloth is hemmed. A fourth row puckers the cloth, stitching an unmarked grid wanders crooked, and re-marking over finished rows smudges them away.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sashiko map geometry in the three.js scene, 6 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "SASHIKO: MARK the grid first. STITCH three rows, a fourth row puckers the cloth. Re-marking smudges finished rows. HEM only closes three even rows.",
    "study": "New mechanic, no variant and no reskin, swarm batch 36 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Grid marked in chalk",
      "hint": "Grid marked in chalk - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Three rows stitched",
      "hint": "Three rows stitched - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Rows kept even",
      "hint": "Rows kept even - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Cloth hemmed",
      "hint": "Cloth hemmed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "sashiko",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011345-snake-sashiko-running-stitch",
    "🪡 Snake Sashiko Running Stitch",
    "Mark the grid, stitch three even rows, hem the mended cloth.",
    112,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
