// New era handcrafted per-mode rules file, swarm batch 39 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011364-snake-scagliola-marble-column",
  "label": "✨ Snake Scagliola Marble Column",
  "family": "scagliola",
  "desc": "Mix the plaster, vein the column, hone it smooth, wax the shine.",
  "tempo": 0.96,
  "rules": {
    "objective": "Plaster, pigment and glue size wait and the snake head is the trowel. Mix three coloured batches, vein them through the column blank like marble, hone the surface smooth, and wax it to a shine. Veining one batch only gives flat colour, and waxing unhoned plaster seals the grit in.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D scagliola map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "SCAGLIOLA: MIX makes one coloured batch, VEIN marbled one batch into the blank. HONE needs three veined batches or it smears flat colour. WAX banks a honed column and seals grit into an unhoned one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 39 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Batches mixed",
      "hint": "Batches mixed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Column veined",
      "hint": "Column veined - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Honed smooth",
      "hint": "Honed smooth - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Wax shine",
      "hint": "Wax shine - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "scagliola",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011364-snake-scagliola-marble-column",
    "✨ Snake Scagliola Marble Column",
    "Mix the plaster, vein the column, hone it smooth, wax the shine.",
    96,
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
