// New era handcrafted per-mode rules file (rewrite batch 20, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "night-post-sorting-hall",
  "name": "📮 Night Post Sorting Hall",
  "desc": "Sort the night sacks while the herd tramples the parcel cages. Bones expire in 11s, collect 13.",
  "family": "night-post-sorting-hall",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1.06,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect bones in the night-post-sorting-hall arena while 6 deer defend the meadow and the special system below keeps changing the route. Sort the night sacks while the herd tramples the parcel cages. Bones expire in 11s, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D night sorting hall: pigeonhole wall, parcel cages, mail sacks and a long sorting table under lamps. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Sacks sort by town, then by street, and a missorted parcel rides the whole night wrong. Bones expire in eleven seconds like the last collection. Every ten seconds the night sorter calls the next town: stand in a pigeonhole ring and your dash returns while sacks thump down. Sort out of order and the cage rattles. Thirteen bones before the vans leave.",
    "phases": [
      "towns first",
      "streets second",
      "vans at dawn"
    ],
    "props": [
      "pigeonhole wall",
      "parcel cages",
      "mail sacks",
      "sorting table"
    ]
  },
  "system": {
    "kind": "night-post-sorting-hall",
    "interval": 10,
    "label": "📮 Night Post Sorting Hall"
  }
};
