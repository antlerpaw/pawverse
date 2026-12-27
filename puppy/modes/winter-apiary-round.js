// New era handcrafted per-mode rules file (rewrite batch 31, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "winter-apiary-round",
  "name": "🐝 Winter Apiary Round",
  "desc": "The herd has claimed the winter apiary and the snowy hive roof is now a deer throne. Collect 17 bones while 6 deer charge past the cluster hum.",
  "family": "winter-apiary-round",
  "params": {
    "deer": 6,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1.0,
    "deerSpeed": 1.0,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2.0,
    "goldenValue": 3,
    "goldenChance": 0,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect 17 bones in the winter-apiary-round arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the winter apiary and the snowy hive roof is now a deer throne. Collect 17 bones while 6 deer charge past the cluster hum.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D winter apiary: snow-capped hive boxes in a row, a stethoscope on the cluster wall, fondant slabs and the intern moving a bone every 8 seconds. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Listen to the cluster: every ten seconds the hum rises through the hive wall, stand in a hive ring to log the cluster and your dash returns. Seventeen bones, eight hearts, and the intern teleporting a bone every eight seconds.",
    "phases": [
      "cluster humming",
      "snow settling",
      "round logged"
    ],
    "props": [
      "hive boxes",
      "snow caps",
      "fondant slabs",
      "stethoscope"
    ]
  },
  "system": {
    "kind": "winter-apiary-round",
    "interval": 10,
    "label": "🐝 Winter Apiary Round"
  }
};
