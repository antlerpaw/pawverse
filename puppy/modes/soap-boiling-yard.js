// New era handcrafted per-mode rules file (rewrite batch 19, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "soap-boiling-yard",
  "name": "🧼 Soap Boiling Yard",
  "desc": "Lye, tallow and a yard full of slippery bars. Mirror controls, fast dash, collect 13 without skating into the herd.",
  "family": "soap-boiling-yard",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.08,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "mirror": true
  },
  "rules": {
    "objective": "Collect bones in the soap-boiling-yard arena while 6 deer defend the meadow and the special system below keeps changing the route. Lye, tallow and a yard full of slippery bars. Mirror controls, fast dash, collect 13 without skating into the herd.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D soap boiling yard with copper pans, lye barrels and slippery cut bars stands in the three.js meadow. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Soap reaches trace when lye and tallow emulsify, and the yard floor is one long skid with mirrored controls. Every ten seconds the soap boiler calls the trace: stand in a pan ring and your dash returns while the herd slides past the bars. Chase bones across the slick yard and every turn arrives late. Thirteen bones, skate carefully, never brake into a charge.",
    "phases": [
      "boil: pans at trace",
      "pour: moulds filling",
      "cut: pan rings"
    ],
    "props": [
      "copper soap pans",
      "lye and tallow barrels",
      "cut soap bars in rows",
      "mould frames"
    ]
  },
  "system": {
    "kind": "soap-boiling-yard",
    "interval": 10,
    "label": "🧼 Soap Boiling Yard"
  }
};
