// New era handcrafted per-mode rules file, swarm batch 47 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011411-snake-steam-bent-ash-hoop",
  "label": "✨ Snake Steam-Bent Ash Hoop",
  "family": "steambend",
  "desc": "Soak the ash, steam it supple, bend the hoop, set it dry.",
  "tempo": 0.96,
  "rules": {
    "objective": "Steam bending softens green ash until it folds round a form without snapping a fibre, then drying locks the curve, and the snake head is the bending strap. Soak three ash staves, steam them supple, bend the hoop, then set it dry. Steaming dry ash scorches it, and setting an unbent stave springs it straight.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D steambend map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "STEAMBEND: SOAK wets one ash stave. STEAM softens one stave through. BEND needs three steamed staves or the fibres snap. SET banks a true hoop and springs an unbent stave straight.",
    "study": "New mechanic, no variant and no reskin, swarm batch 47 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ash soaked",
      "hint": "Ash soaked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Staves steamed supple",
      "hint": "Staves steamed supple - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Hoop bent",
      "hint": "Hoop bent - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Curve set dry",
      "hint": "Curve set dry - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "steambend",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011411-snake-steam-bent-ash-hoop",
    "✨ Snake Steam-Bent Ash Hoop",
    "Soak the ash, steam it supple, bend the hoop, set it dry.",
    104,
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
