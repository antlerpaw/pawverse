// New era handcrafted per-mode rules file (rewrite batch 14, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "planetarium-star-show",
  "name": "🔭 Planetarium Star Show",
  "desc": "The dome goes dark and the constellations come out. Night, golden bones, collect 12 under the stars.",
  "family": "planetarium-star-show",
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
    "objective": "Collect bones in the planetarium-star-show arena while 6 deer defend the meadow and the special system below keeps changing the route. The dome goes dark and the constellations come out. Night, golden bones, collect 12 under the stars.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D planetarium-star-show map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The dome goes dark and the constellations come out one by one. Night, golden bones, twelve to collect under the stars. Be at a star ring when the show bell sounds and the astronomer returns your dash. The herd is a constellation now, it says so itself."
  },
  "system": {
    "kind": "planetarium-star-show",
    "interval": 8,
    "label": "🔭 Planetarium Star Show"
  }
};
