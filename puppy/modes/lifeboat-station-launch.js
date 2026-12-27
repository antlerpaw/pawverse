// New era handcrafted per-mode rules file (rewrite batch 26, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "lifeboat-station-launch",
  "name": "🛟 Lifeboat Station Launch",
  "desc": "The crew has launched into sea fog and the deer have taken over the slipway. Collect 14 bones through the fog while 6 deer charge between the winches.",
  "family": "lifeboat-station-launch",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.9,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "fog": [
      10467011,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect bones in the lifeboat-station-launch arena while 6 deer defend the meadow and the special system below keeps changing the route. The crew has launched into sea fog and the deer have taken over the slipway. Collect 14 bones through the fog while 6 deer charge between the winches.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D lifeboat station in sea fog: slipway rails, empty boat cradle, winch house and signal mast. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds, charges between the winches.",
    "special": "Haul the winch: every ten seconds the fog horn sounds from the launched boat, stand in a winch ring to haul the cradle home and your dash returns. Fourteen bones through the fog, six deer on the slipway.",
    "phases": [
      "fog horn sounding",
      "cradle creaking",
      "winch hauled"
    ],
    "props": [
      "slipway rails",
      "boat cradle",
      "winch house",
      "signal mast"
    ]
  },
  "system": {
    "kind": "lifeboat-station-launch",
    "interval": 10,
    "label": "🛟 Lifeboat Station Launch"
  }
};
