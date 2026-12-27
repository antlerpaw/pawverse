// New era handcrafted per-mode rules file (rewrite batch 25, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pottery-kiln-yard",
  "name": "🏺 Pottery Kiln Yard",
  "desc": "Mind the glaze buckets and the cooling kiln while deer inspect every cracked pot. Bones expire in 11s, collect 13.",
  "family": "pottery-kiln-yard",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.35,
    "playerSpeed": 1.07,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.4,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect bones in the pottery-kiln-yard arena while 6 deer defend the meadow and the special system below keeps changing the route. Mind the glaze buckets and the cooling kiln while deer inspect every cracked pot. Bones expire in 11s, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pottery kiln yard: brick bottle kiln, glaze buckets in a row, ware boards of green pots and a clay pug mill. 5 bones on the field, dash cooldown 1.35 seconds and deer charge telegraph 0.9 seconds, bones expire in 11 seconds.",
    "special": "Check the cones: every ten seconds the kiln ticks as it cools and a spy hole glows, stand in a ware board ring to read the cones and your dash returns. Bones expire fast, thirteen before the pots crack.",
    "phases": [
      "kiln ticking",
      "spy hole glowing",
      "cones read"
    ],
    "props": [
      "bottle kiln",
      "glaze buckets",
      "ware boards",
      "pug mill"
    ]
  },
  "system": {
    "kind": "pottery-kiln-yard",
    "interval": 10,
    "label": "🏺 Pottery Kiln Yard"
  }
};
