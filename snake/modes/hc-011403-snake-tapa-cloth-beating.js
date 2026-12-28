// New era handcrafted per-mode rules file, swarm batch 46 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011403-snake-tapa-cloth-beating",
  "label": "✨ Snake Tapa Cloth Beating",
  "family": "tapacloth",
  "desc": "Strip the bark, soak it soft, beat it wide, paint the pattern.",
  "tempo": 0.98,
  "rules": {
    "objective": "Tapa cloth strips paper mulberry bark, soaks it, then beats it on a log anvil until the fibres felt into a wide sheet that takes painted pattern, and the snake head is the beater. Strip three bark lengths, soak them soft, beat the sheet wide, then paint the pattern. Beating dry bark splits it, and painting a thin sheet bleeds through.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tapacloth map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "TAPACLOTH: STRIP peels one bark length. SOAK softens one strip. BEAT needs three soaked strips or dry bark splits. PAINT banks a patterned sheet and bleeds through thin cloth.",
    "study": "New mechanic, no variant and no reskin, swarm batch 46 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bark stripped",
      "hint": "Bark stripped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Strips soaked",
      "hint": "Strips soaked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sheet beaten wide",
      "hint": "Sheet beaten wide - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pattern painted",
      "hint": "Pattern painted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tapacloth",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011403-snake-tapa-cloth-beating",
    "✨ Snake Tapa Cloth Beating",
    "Strip the bark, soak it soft, beat it wide, paint the pattern.",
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
