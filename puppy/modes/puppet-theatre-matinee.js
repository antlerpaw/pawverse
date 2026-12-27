// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "puppet-theatre-matinee",
  "name": "🎭 Puppet Theatre Matinee",
  "desc": "Matinee chaos, strings tangled, audience delighted. Fast charges, collect 13, dash quick.",
  "family": "puppet-theatre-matinee",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.08,
    "deerSpeed": 1,
    "chargeEvery": 0.72,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the puppet-theatre-matinee arena while 7 deer defend the meadow and the special system below keeps changing the route. Matinee chaos, strings tangled, audience delighted. Fast charges, collect 13, dash quick.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D puppet-theatre-matinee map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Matinee chaos, strings tangled, audience delighted, and the deer have front row seats they did not pay for. The little stage stands north with its red curtain, and bow rings mark the spots where a puppet puppygirl takes her applause. Be in a bow ring when the curtain bell sounds and the puppeteer returns your dash from above, strings and all. Charges come fast because the villain deer enters early, and thirteen bones is a full three-act structure."
  },
  "system": {
    "kind": "puppet-theatre-matinee",
    "interval": 8,
    "label": "🎭 Puppet Theatre Matinee"
  }
};
