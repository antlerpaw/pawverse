// New era handcrafted per-mode rules file (rewrite batch 50, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "woodturning-bowl-lathe-shed",
  "name": "🪵 Woodturning Bowl Lathe Shed",
  "desc": "Shavings curl off the bowl lathe shed floor in perfect spirals, unlike the herd. Collect 17 bones while 8 deer charge past the bowl gouge handle.",
  "family": "woodturning-bowl-lathe-shed",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 8,
    "dashCd": 1.13,
    "playerSpeed": 1.04,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2.1,
    "night": true
  },
  "rules": {
    "objective": "Collect 17 bones in the woodturning-bowl-lathe-shed arena while 8 deer defend the meadow and the special system below keeps changing the route. Shavings curl off the bowl lathe shed floor in perfect spirals, unlike the herd. Collect 17 bones while 8 deer charge past the bowl gouge handle.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D woodturning bowl lathe shed: spinning bowl blanks, a toolrest, gouge handles and shaving piles. 8 bones on the field, dash cooldown 1.13 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Bowl centred: every eight seconds the blank wobbles off centre and shavings fly, stand in a toolrest ring to true the bowl, the lathe hums round, your dash returns and the spirals fall neat.",
    "phases": [
      "blank wobbling",
      "bowl centred",
      "shavings curling"
    ],
    "props": [
      "bowl blanks",
      "toolrest",
      "gouge handles",
      "shaving piles"
    ]
  },
  "system": {
    "kind": "woodturning-bowl-lathe-shed",
    "interval": 8,
    "label": "🪵 Woodturning Bowl Lathe Shed"
  }
};
