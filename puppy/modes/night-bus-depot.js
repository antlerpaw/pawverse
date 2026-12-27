// New era handcrafted per-mode rules file (rewrite batch 28, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "night-bus-depot",
  "name": "🚌 Night Bus Depot",
  "desc": "The last buses idle under the depot lights while deer wander the bays. Survive the night with endless bones, 6 deer to start and 7 hearts.",
  "family": "night-bus-depot",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.95,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "survival": true,
    "night": true
  },
  "rules": {
    "objective": "Collect endless bones in the night-bus-depot arena while 6 deer defend the meadow and the special system below keeps changing the route. The last buses idle under the depot lights while deer wander the bays. Survive the night with endless bones, 6 deer to start and 7 hearts.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D night bus depot: idling buses in marked bays, depot light masts, timetable board and a fuel island. 6 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds, night survival.",
    "special": "Last bus check: every ten seconds a depot bell marks another departure that never leaves, stand in a bay ring to log the bus and your dash returns. Endless bones, six deer to start, seven hearts, all night.",
    "phases": [
      "bell marking",
      "bus idling",
      "bay logged"
    ],
    "props": [
      "bus bays",
      "light masts",
      "timetable board",
      "fuel island"
    ]
  },
  "system": {
    "kind": "night-bus-depot",
    "interval": 10,
    "label": "🚌 Night Bus Depot"
  }
};
