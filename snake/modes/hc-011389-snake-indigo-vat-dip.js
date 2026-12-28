// New era handcrafted per-mode rules file, swarm batch 44 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011389-snake-indigo-vat-dip",
  "label": "✨ Snake Indigo Vat Dip",
  "family": "indigovat",
  "desc": "Scour the cloth, dip it green, let air turn it blue, rinse it clear.",
  "tempo": 1.0,
  "rules": {
    "objective": "Indigo only dissolves in a reduced alkaline vat, so cloth comes out yellow green and turns blue as air oxidises it, and the snake head is the dyer. Scour three cloth lengths clean, dip each into the vat without splashing air in, hang it to oxidise blue, then rinse the loose pigment clear. Dipping unscoured cloth dyes grease, not fibre, and rinsing before oxidation washes the colour back out.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D indigovat map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "INDIGO VAT: SCOUR cleans one cloth length. DIP lowers one length into the reduced vat. OXIDISE needs three dipped lengths or the blue never forms. RINSE banks fast blue and strips green cloth pale.",
    "study": "New mechanic, no variant and no reskin, swarm batch 44 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cloth scoured",
      "hint": "Cloth scoured - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Length dipped",
      "hint": "Length dipped - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Blue oxidised",
      "hint": "Blue oxidised - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Rinse clear",
      "hint": "Rinse clear - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "indigovat",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011389-snake-indigo-vat-dip",
    "✨ Snake Indigo Vat Dip",
    "Scour the cloth, dip it green, let air turn it blue, rinse it clear.",
    100,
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
