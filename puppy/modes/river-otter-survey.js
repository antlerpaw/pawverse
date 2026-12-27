// New era handcrafted per-mode rules file (rewrite batch 28, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "river-otter-survey",
  "name": "🦦 River Otter Survey",
  "desc": "Survey flags line the bank where the otters slip between the reeds. Collect 14 bones, with golden bones worth 3 appearing along the river path.",
  "family": "river-otter-survey",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 0.95,
    "chargeEvery": 1,
    "chargeSpeed": 0.95,
    "telegraph": 1,
    "invuln": 2.3,
    "goldenValue": 3,
    "goldenChance": 0.3
  },
  "rules": {
    "objective": "Collect 14 bones in the river-otter-survey arena while 6 deer defend the meadow and the special system below keeps changing the route. Survey flags line the bank where the otters slip between the reeds. Collect 14 bones, with golden bones worth 3 appearing along the river path.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D river bank: reed beds, survey flag line, otter slide into the water and a willow root den. 6 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 1 seconds, golden bones worth 3.",
    "special": "Count the spraint: every ten seconds an otter slips down the slide and the survey flags flutter, stand in a flag ring to log the sign and your dash returns. Fourteen bones, golden ones worth three along the path.",
    "phases": [
      "flags fluttering",
      "otter sliding",
      "sign logged"
    ],
    "props": [
      "survey flags",
      "reed beds",
      "otter slide",
      "willow den"
    ]
  },
  "system": {
    "kind": "river-otter-survey",
    "interval": 10,
    "label": "🦦 River Otter Survey"
  }
};
