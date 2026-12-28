// New era handcrafted per-mode rules file, swarm batch 40 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011367-snake-plique-a-jour-windows",
  "label": "✨ Snake Plique a Jour Windows",
  "family": "pliqueajour",
  "desc": "Saw the frame, back it with mica, fill the cells, free the light.",
  "tempo": 0.98,
  "rules": {
    "objective": "A gold frame with no back waits and the snake head is the brush. Saw three open cells, back them with mica so the wet enamel has something to hold, fill each cell thin, fire, then peel the mica so light passes through the glass like a tiny window. Filling without backing drops straight through, and peeling before firing tears the cells.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pliqueajour map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "PLIQUE A JOUR: SAW opens one cell, BACK lays one mica sheet. FILL needs three backed cells or enamel falls through the frame. PEEL banks a fired window and tears an unfired one open.",
    "study": "New mechanic, no variant and no reskin, swarm batch 40 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cells sawn",
      "hint": "Cells sawn - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Mica backed",
      "hint": "Mica backed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Cells filled",
      "hint": "Cells filled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Light freed",
      "hint": "Light freed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pliqueajour",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011367-snake-plique-a-jour-windows",
    "✨ Snake Plique a Jour Windows",
    "Saw the frame, back it with mica, fill the cells, free the light.",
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
