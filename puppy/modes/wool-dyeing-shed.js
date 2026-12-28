// New era handcrafted per-mode rules file (rewrite batch 35, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "wool-dyeing-shed",
  "name": "🧶 Wool Dyeing Shed",
  "desc": "The herd has claimed the wool dyeing shed and the madder root vat is now a deer throne. Collect 14 bones while 7 deer charge past the lanolin soap block.",
  "family": "wool-dyeing-shed",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 14,
    "boneCount": 7,
    "dashCd": 1.3,
    "playerSpeed": 1.05,
    "deerSpeed": 1,
    "chargeEvery": 0.95,
    "chargeSpeed": 1.05,
    "telegraph": 0.95,
    "invuln": 2.2,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect 14 bones in the wool-dyeing-shed arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the wool dyeing shed and the madder root vat is now a deer throne. Collect 14 bones while 7 deer charge past the lanolin soap block.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D wool dyeing shed: madder dye vats, skeins hanging on drying poles, lanolin soap blocks and a rinsing trough by the door. 7 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Vat stir: every nine seconds the madder vat must be stirred before the colour settles uneven, stand in a vat ring to stir it and your dash returns while the herd calms. Fourteen bones, eight hearts, bones expire in eleven seconds.",
    "phases": [
      "vat simmering",
      "skeins stirred",
      "colour even"
    ],
    "props": [
      "madder vats",
      "drying skeins",
      "soap blocks",
      "rinsing trough"
    ]
  },
  "system": {
    "kind": "wool-dyeing-shed",
    "interval": 9,
    "label": "🧶 Wool Dyeing Shed"
  }
};
