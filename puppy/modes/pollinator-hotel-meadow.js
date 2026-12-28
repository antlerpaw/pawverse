// New era handcrafted per-mode rules file (rewrite batch 46, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pollinator-hotel-meadow",
  "name": "🐝 Pollinator Hotel Meadow",
  "desc": "The pollinator hotel meadow has five stars, full occupancy and a herd in the lobby. Collect endless bones while 8 deer charge past the hollow reed bundle.",
  "family": "pollinator-hotel-meadow",
  "params": {
    "deer": 8,
    "hearts": 9,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.10,
    "playerSpeed": 1.07,
    "deerSpeed": 0.98,
    "chargeEvery": 0.83,
    "chargeSpeed": 1.04,
    "telegraph": 0.88,
    "invuln": 2.10,
    "survival": true
},
  "rules": {
  "objective": "Collect endless bones in the pollinator-hotel-meadow arena while 8 deer defend the meadow and the special system below keeps changing the route. The pollinator hotel meadow has five stars, full occupancy and a herd in the lobby. Collect endless bones while 8 deer charge past the hollow reed bundle.",
  "win": "Reach endless bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D pollinator hotel meadow: hollow reed bundles, a five star bee hotel, wildflower strips and a tiny lobby sign. 8 bones on the field, dash cooldown 1.10 seconds and deer charge telegraph 0.88 seconds.",
  "special": "Full occupancy check in: every eight seconds the hotel bell rings and the herd charges through the lobby, stand in a flower ring to hand out room keys, the guests settle, your dash returns and another deer checks in soon. Endless bones, nine hearts, five stars.",
  "phases": [
    "bell ringing",
    "keys handed out",
    "guests settled"
],
  "props": [
    "reed bundles",
    "bee hotel",
    "flower strips",
    "lobby sign"
]
},
  "system": {
    "kind": "pollinator-hotel-meadow",
    "interval": 8,
    "label": "🐝 Pollinator Hotel Meadow"
  }
};
