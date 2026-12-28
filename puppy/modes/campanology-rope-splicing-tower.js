// New era handcrafted per-mode rules file (rewrite batch 51, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "campanology-rope-splicing-tower",
  "name": "🔔 Campanology Rope Splicing Tower",
  "desc": "Every rope in the campanology tower rings its bell when the herd pulls the wrong sally. Collect 13 bones while 5 deer charge past the sally wool tuft.",
  "family": "campanology-rope-splicing-tower",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.21,
    "playerSpeed": 0.99,
    "deerSpeed": 0.9,
    "chargeEvery": 0.95,
    "chargeSpeed": 0.96,
    "telegraph": 1,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 13 bones in the campanology-rope-splicing-tower arena while 5 deer defend the meadow and the special system below keeps changing the route. Every rope in the campanology tower rings its bell when the herd pulls the wrong sally. Collect 13 bones while 5 deer charge past the sally wool tuft.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D campanology rope splicing tower: bell ropes, sally tufts, a splicing bench and rope coils. 6 bones on the field, dash cooldown 1.21 seconds and deer charge telegraph 1 seconds.",
    "special": "Sally spliced: every eight seconds a frayed sally slips in the ringing chamber, stand in a rope ring to splice the wool tuft true, the bell speaks clean, your dash returns and the tower settles.",
    "phases": [
      "sally spliced",
      "sally spliced",
      "herd calmed"
    ],
    "props": [
      "bell ropes",
      "sally tufts",
      "a splicing bench and rope coils"
    ]
  },
  "system": {
    "kind": "campanology-rope-splicing-tower",
    "interval": 8,
    "label": "🔔 Campanology Rope Splicing Tower"
  }
};
