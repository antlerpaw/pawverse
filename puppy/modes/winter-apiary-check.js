// New era handcrafted per-mode rules file (rewrite batch 19, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "winter-apiary-check",
  "name": "🐝 Winter Apiary Check",
  "desc": "Lift each hive lid for one breath and close it before the cold gets in. Bones everywhere, collect 15, gentle herd.",
  "family": "winter-apiary-check",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the winter-apiary-check arena while 5 deer defend the meadow and the special system below keeps changing the route. Lift each hive lid for one breath and close it before the cold gets in. Bones everywhere, collect 15, gentle herd.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D winter apiary with snow capped hives, entrance blocks and a smoker stands in the three.js meadow. 7 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A winter cluster keeps itself warm by shivering, and every lifted lid dumps that heat, so the check is one breath per hive: heft, listen, close. Every ten seconds the beekeeper hefts a hive: stand in a hive ring and your dash returns while the gentle herd dozes between the stands. Bones are everywhere, seven on the field. Fifteen bones, cold paws, warm bees.",
    "phases": [
      "heft: hive weight check",
      "listen: cluster hum",
      "close: hive rings"
    ],
    "props": [
      "snow capped hive rows",
      "entrance blocks",
      "bee smoker",
      "hive stands and straps"
    ]
  },
  "system": {
    "kind": "winter-apiary-check",
    "interval": 10,
    "label": "🐝 Winter Apiary Check"
  }
};
