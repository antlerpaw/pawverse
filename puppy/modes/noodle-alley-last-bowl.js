// New era handcrafted per-mode rules file (rewrite batch 22, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "noodle-alley-last-bowl",
  "name": "🍜 Noodle Alley Last Bowl",
  "desc": "Steam, lanterns and the last bowl of the night. Night, fog, collect 12 down the alley.",
  "family": "noodle-alley-last-bowl",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 0.9,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "night": true,
    "fog": [
      2761758,
      6,
      30
    ],
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the noodle-alley-last-bowl arena while 6 deer defend the meadow and the special system below keeps changing the route. Steam, lanterns and the last bowl of the night. Night, fog, collect 12 down the alley.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D noodle alley at night in steam fog: lantern strings over narrow stalls, stock pots breathing steam, stools and a last-bowl counter. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds, deer slower in the steam.",
    "special": "Last bowl of the night: every ten seconds the cook lifts the stock pot lid and steam rolls down the alley, stand in a lantern ring and your dash returns with the broth smell. Wander into the steam blind and the herd is already at the counter. Twelve bones, night fog, slow deer.",
    "phases": [
      "lanterns lit",
      "stock steaming",
      "last bowl"
    ],
    "props": [
      "lantern strings",
      "noodle stalls",
      "stock pots",
      "counter stools"
    ]
  },
  "system": {
    "kind": "noodle-alley-last-bowl",
    "interval": 10,
    "label": "🍜 Noodle Alley Last Bowl"
  }
};
