// New era handcrafted per-mode rules file (rewrite batch 15, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "falconry-mews-dawn",
  "name": "🦅 Falconry Mews Dawn",
  "desc": "Hood off, jesses checked, first flight at dawn. Charge speed up, collect 13.",
  "family": "falconry-mews-dawn",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.25,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the falconry-mews-dawn arena while 6 deer defend the meadow and the special system below keeps changing the route. Hood off, jesses checked, first flight at dawn. Charge speed up, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D falconry-mews-dawn map geometry stands in the three.js meadow: mews house with hooded perches, three falcon perches with birds, training lure on a long line, dawn banner over the flying field. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Hood off, jesses checked, first flight at dawn while deer charges come a quarter faster than usual. Every eight seconds the falcon stoops: be at a perch ring when she folds her wings and the falconer returns your dash, grants brief invulnerability and the herd freezes under the shadow. Be out in the open admiring the sky and the fastest charge in the meadow explains gravity to you.",
    "phases": [
      "hood off: reach a perch ring",
      "stoop: take dash and invulnerability",
      "cast off: cross the field under the shadow"
    ],
    "props": [
      "mews house with hooded perches",
      "three falcon perches with birds",
      "training lure on a long line",
      "dawn banner over the flying field"
    ]
  },
  "system": {
    "kind": "falconry-mews-dawn",
    "interval": 8,
    "label": "🦅 Falconry Mews Dawn"
  }
};
