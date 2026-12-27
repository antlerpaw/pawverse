// New era handcrafted per-mode rules file (rewrite batch 25, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "paper-mill-drying-loft",
  "name": "🗞️ Paper Mill Drying Loft",
  "desc": "Sheets hang like sails in the steam and the herd reads yesterday's news. Night, golden bones, collect 14.",
  "family": "paper-mill-drying-loft",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1.05,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.36,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the paper-mill-drying-loft arena while 6 deer defend the meadow and the special system below keeps changing the route. Sheets hang like sails in the steam and the herd reads yesterday's news. Night, golden bones, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D paper drying loft at night: rows of hanging sheets, rope lines with pegs, steam vents and a sizing vat. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds, night with golden bones.",
    "special": "Lift the dry sheets: every ten seconds steam sighs through the loft and a row comes dry, stand in a rope line ring to take the sheets down and your dash returns. Night, golden bones, fourteen to collect.",
    "phases": [
      "steam sighing",
      "row drying",
      "sheets lifted down"
    ],
    "props": [
      "hanging sheets",
      "rope lines",
      "steam vents",
      "sizing vat"
    ]
  },
  "system": {
    "kind": "paper-mill-drying-loft",
    "interval": 10,
    "label": "🗞️ Paper Mill Drying Loft"
  }
};
