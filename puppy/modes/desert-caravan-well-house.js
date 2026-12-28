// New era handcrafted per-mode rules file (rewrite batch 40, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "desert-caravan-well-house",
  "name": "🐪 Desert Caravan Well House",
  "desc": "The herd has claimed the only shade at the desert caravan well house and charges for water. Collect 12 bones while 5 deer charge past the rope pulley wheel.",
  "family": "desert-caravan-well-house",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 0.97,
    "deerSpeed": 0.92,
    "chargeEvery": 0.92,
    "chargeSpeed": 0.98,
    "telegraph": 0.94,
    "invuln": 2.2,
    "fog": [
      14733216,
      7,
      34
    ]
  },
  "rules": {
    "objective": "Collect 12 bones in the desert-caravan-well-house arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the only shade at the desert caravan well house and charges for water. Collect 12 bones while 5 deer charge past the rope pulley wheel.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D desert caravan well house in heat haze fog: a stone well with its rope pulley wheel, clay water jars in the only shade, saddlebags and rolled carpets under a palm-thatch roof and a trough the herd guards like treasure. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.94 seconds.",
    "special": "Well drawing: fog hangs over the yard and every nine seconds the bucket chain rattles as the caravan deer draw water and charge for the trough, stand in a well ring to haul the bucket up hand over hand, the trough fills, your dash returns and the herd drinks instead of charging. Twelve bones, six hearts, and in the haze the creak of the pulley wheel is the warning you navigate by.",
    "phases": [
      "chain rattling",
      "bucket hauled",
      "trough full"
    ],
    "props": [
      "rope pulley wheel",
      "stone well",
      "clay water jars",
      "water trough"
    ]
  },
  "system": {
    "kind": "desert-caravan-well-house",
    "interval": 9,
    "label": "🐪 Desert Caravan Well House"
  }
};
