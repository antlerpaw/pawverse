// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "compass-needle-magnetising-shed",
  "name": "🧲 Compass Needle Magnetising Shed",
  "desc": "Magnetised needles in the shed all point at the herd, which is honestly useful. Collect endless bones while 8 deer charge past the lodestone rubbing block.",
  "family": "compass-needle-magnetising-shed",
  "params": {
    "deer": 8,
    "hearts": 9,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.06,
    "playerSpeed": 1.07,
    "deerSpeed": 0.98,
    "chargeEvery": 0.84,
    "chargeSpeed": 1.04,
    "telegraph": 0.89,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the compass-needle-magnetising-shed arena while 8 deer defend the meadow and the special system below keeps changing the route. Magnetised needles in the shed all point at the herd, which is honestly useful. Collect endless bones while 8 deer charge past the lodestone rubbing block.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D compass needle magnetising shed: lodestone rubbing blocks, needle card trays, brass compass bowls. 8 bones on the field, dash cooldown 1.06 seconds and deer charge telegraph 0.89 seconds.",
    "special": "Needle stroked: every eight seconds a compass needle in the shed loses its magnetism and wanders, stand in a lodestone ring to stroke it true north again before the whole tray follows the herd, your dash returns and the needles settle.",
    "phases": [
      "needle stroked",
      "needle stroked",
      "herd calmed"
    ],
    "props": [
      "lodestone rubbing blocks",
      "needle card trays",
      "brass compass bowls"
    ]
  },
  "system": {
    "kind": "compass-needle-magnetising-shed",
    "interval": 8,
    "label": "🧲 Compass Needle Magnetising Shed"
  }
};
