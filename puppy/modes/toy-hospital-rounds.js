// New era handcrafted per-mode rules file (rewrite batch 14, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "toy-hospital-rounds",
  "name": "🧸 Toy Hospital Rounds",
  "desc": "Evening rounds past repaired bears. Night, golden bones, collect 12 quietly.",
  "family": "toy-hospital-rounds",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.35,
    "goldenValue": 3,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the toy-hospital-rounds arena while 6 deer defend the meadow and the special system below keeps changing the route. Evening rounds past repaired bears. Night, golden bones, collect 12 quietly.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D toy-hospital-rounds map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Evening rounds past repaired bears, one with a new ear, one with strong opinions. Night, golden bones, twelve to collect quietly. Be at a bed ring when the ward bell sounds and the nurse returns your dash. The herd is visiting hours and it is not on the list."
  },
  "system": {
    "kind": "toy-hospital-rounds",
    "interval": 8,
    "label": "🧸 Toy Hospital Rounds"
  }
};
