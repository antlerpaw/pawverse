// New era handcrafted per-mode rules file (rewrite batch 23, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "radio-telescope-array",
  "name": "📡 Radio Telescope Array",
  "desc": "Aim the dishes at a quiet patch of sky and keep deer off the cables. Night, golden bones, collect 14, big deer.",
  "family": "radio-telescope-array",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.38,
    "night": true,
    "deerScale": 1.15
  },
  "rules": {
    "objective": "Collect bones in the radio-telescope-array arena while 6 deer defend the meadow and the special system below keeps changing the route. Aim the dishes at a quiet patch of sky and keep deer off the cables. Night, golden bones, collect 14, big deer.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D radio telescope array at night: three white dishes on alt-az mounts, cable runs across the pad, control hut with lit windows. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds, golden bones, big deer.",
    "special": "Aim the dishes: every ten seconds the array slews to a quiet patch of sky and the correlator hums, stand in a pad ring clear of the cables and your dash returns. Fourteen bones, golden ones worth three, big deer at night.",
    "phases": [
      "dishes slewing",
      "quiet sky",
      "correlator hum"
    ],
    "props": [
      "three dishes",
      "cable runs",
      "control hut",
      "pads"
    ]
  },
  "system": {
    "kind": "radio-telescope-array",
    "interval": 10,
    "label": "📡 Radio Telescope Array"
  }
};
