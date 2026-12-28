// New era handcrafted per-mode rules file (rewrite batch 47, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "roller-derby-skate-library",
  "name": "🛼 Roller Derby Skate Library",
  "desc": "The roller derby skate library lends eight wheels at a time and the herd still laps you. Collect 13 bones while 6 deer charge past the wheel hardness chart.",
  "family": "roller-derby-skate-library",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.08,
    "playerSpeed": 1.05,
    "deerSpeed": 0.95,
    "chargeEvery": 0.89,
    "chargeSpeed": 1.01,
    "telegraph": 0.91,
    "invuln": 2.0,
    "internEvery": 10
},
  "rules": {
  "objective": "Collect 13 bones in the roller-derby-skate-library arena while 6 deer defend the meadow and the special system below keeps changing the route. The roller derby skate library lends eight wheels at a time and the herd still laps you. Collect 13 bones while 6 deer charge past the wheel hardness chart.",
  "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D roller derby skate library: skate lending shelves, a banked practice oval, wheel hardness charts and a jammer helmet rack. 6 bones on the field, dash cooldown 1.08 seconds and deer charge telegraph 0.91 seconds.",
  "special": "Jammer pass: every six seconds the pack forms a wall on the oval and the herd charges in formation, stand in a shelf ring to call the jam off, the wall breaks, your dash returns and the library lends another pair. Thirteen bones, six hearts, mind the pack wall.",
  "phases": [
    "pack wall forming",
    "jam called off",
    "wall breaking"
],
  "props": [
    "skate shelves",
    "practice oval",
    "hardness charts",
    "helmet rack"
]
},
  "system": {
    "kind": "roller-derby-skate-library",
    "interval": 6,
    "label": "🛼 Roller Derby Skate Library"
  }
};
