// New era handcrafted per-mode rules file, swarm batch 46 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011404-snake-katazome-stencil-paste",
  "label": "✨ Snake Katazome Stencil Paste",
  "family": "katazome",
  "desc": "Carve the stencil, spread the paste, dye the cloth, rinse the resist away.",
  "tempo": 1.02,
  "rules": {
    "objective": "Katazome carves a pattern into a persimmon-tannin paper stencil, spreads rice paste through it as a resist, dyes the cloth around the paste, then rinses the paste away to leave the motif pale, and the snake head is the paste spatula. Carve three stencil repeats, spread the paste, dye the cloth, then rinse the resist away. Dyeing over thin paste floods the motif, and rinsing before the dye sets washes the colour out.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D katazome map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "KATAZOME: CARVE cuts one stencil repeat. PASTE spreads one resist motif. DYE needs three pasted motifs or colour floods the pattern. RINSE banks a pale motif and washes unset dye out.",
    "study": "New mechanic, no variant and no reskin, swarm batch 46 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Stencil carved",
      "hint": "Stencil carved - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Paste spread",
      "hint": "Paste spread - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Cloth dyed",
      "hint": "Cloth dyed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Resist rinsed away",
      "hint": "Resist rinsed away - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "katazome",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011404-snake-katazome-stencil-paste",
    "✨ Snake Katazome Stencil Paste",
    "Carve the stencil, spread the paste, dye the cloth, rinse the resist away.",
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
