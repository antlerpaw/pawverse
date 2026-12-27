// New era handcrafted per-mode rules file (rewrite batch 31, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "salt-pan-sunrise-harvest",
  "name": "🧂 Sunrise Salt Pan Harvest",
  "desc": "The herd has claimed the salt pan harvest and the white crust field is now a deer throne. Collect 12 bones while 7 deer charge past the pink pool.",
  "family": "salt-pan-sunrise-harvest",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.25,
    "playerSpeed": 1.05,
    "deerSpeed": 0.9,
    "chargeEvery": 0.9,
    "chargeSpeed": 0.95,
    "telegraph": 0.95,
    "invuln": 2.1,
    "goldenValue": 3,
    "goldenChance": 0,
    "deerScale": 0.9
  },
  "rules": {
    "objective": "Collect 12 bones in the salt-pan-sunrise-harvest arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the salt pan harvest and the white crust field is now a deer throne. Collect 12 bones while 7 deer charge past the pink pool.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D salt pans at sunrise: white crust fields, pink brine pools, a salt rake and small deer at scale 0.9. 5 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Rake the crust: every ten seconds the brine shimmers pink and the rake rests, stand in a pool ring to log the harvest and your dash returns. Twelve bones, six hearts, and white crust crackling under a pink sunrise.",
    "phases": [
      "brine shimmering",
      "crust crackling",
      "harvest logged"
    ],
    "props": [
      "salt crust",
      "pink pools",
      "salt rake",
      "crust piles"
    ]
  },
  "system": {
    "kind": "salt-pan-sunrise-harvest",
    "interval": 10,
    "label": "🧂 Sunrise Salt Pan Harvest"
  }
};
