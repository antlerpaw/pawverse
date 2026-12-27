// New era handcrafted per-mode rules file (rewrite batch 13, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ceramics-glazing-dip",
  "name": "🏺 Ceramics Glazing Dip",
  "desc": "Dip, count three, lift without drips. Bones everywhere, collect 15, calm charges.",
  "family": "ceramics-glazing-dip",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1.25,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the ceramics-glazing-dip arena while 6 deer defend the meadow and the special system below keeps changing the route. Dip, count three, lift without drips. Bones everywhere, collect 15, calm charges.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ceramics-glazing-dip map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The glaze buckets line the studio bench in candy colours and every pot waits its turn. Dip, count three, lift without drips: bones everywhere, fifteen to collect, calm charges from a herd that respects wet glaze. Be at a bucket ring when the kiln bell sounds and the potter returns your dash. Glossy paws are a professional hazard."
  },
  "system": {
    "kind": "ceramics-glazing-dip",
    "interval": 8,
    "label": "🏺 Ceramics Glazing Dip"
  }
};
