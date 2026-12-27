// New era handcrafted per-mode rules file (rewrite batch 30, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "dining-car-service",
  "name": "🍲 Dining Car Service",
  "desc": "Soup tureens slide with every curve of the night train dining car. Collect 13 bones, with golden bones worth 3 appearing between the tables.",
  "family": "dining-car-service",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.95,
    "chargeSpeed": 1,
    "telegraph": 0.95,
    "invuln": 2.3,
    "goldenValue": 3,
    "goldenChance": 0.3
  },
  "rules": {
    "objective": "Collect 13 bones in the dining-car-service arena while 6 deer defend the meadow and the special system below keeps changing the route. Soup tureens slide with every curve of the night train dining car. Collect 13 bones, with golden bones worth 3 appearing between the tables.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D dining car: white-clothed tables with soup tureens, brass lamps swaying over the aisle and the galley pass at the far end. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.95 seconds, golden bones worth 3 between the tables.",
    "special": "Call the course: every ten seconds the steward rings for the next course and the tureens slide, stand in a table ring to steady the service and your dash returns. Thirteen bones, seven hearts, and golden bones worth three sliding with every curve.",
    "phases": [
      "tureens sliding",
      "steward ringing",
      "course served"
],
    "props": [
      "dining tables",
      "soup tureens",
      "brass lamps",
      "galley pass"
]
  },
  "system": {
    "kind": "dining-car-service",
    "interval": 10,
    "label": "🍲 Dining Car Service"
  }
};
