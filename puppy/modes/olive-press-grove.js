// New era handcrafted per-mode rules file (rewrite batch 33, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "olive-press-grove",
  "name": "🫒 Olive Press Grove",
  "desc": "The herd has claimed the olive press grove and the olive crates are now deer thrones. The press groans, the grove answers, and green oil runs like slow sunlight. Collect 13 bones while 7 deer charge past the miller.",
  "family": "olive-press-grove",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 13,
    "boneCount": 7,
    "dashCd": 1.25,
    "playerSpeed": 1.01,
    "deerSpeed": 0.96,
    "chargeEvery": 0.94,
    "chargeSpeed": 1.01,
    "telegraph": 0.94,
    "invuln": 2.1,
    "fog": [
      10336456,
      6,
      33
    ]
  },
  "rules": {
    "objective": "Collect 13 bones in the olive-press-grove arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the olive press grove and the olive crates are now deer thrones. The press groans, the grove answers, and green oil runs like slow sunlight. Collect 13 bones while 7 deer charge past the miller.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D olive press grove: stone press wheel in its trough, olive crates, oil jars under the spout and gnarled trees in fog. 7 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.94 seconds.",
    "special": "First oil: every nine seconds the press wheel groans round and green oil threads from the spout, stand in a crate ring to stack the pomace and your dash returns. Thirteen bones, eight hearts, fog over the grove rows.",
    "phases": [
      "wheel groaning",
      "pomace stacked",
      "oil running"
    ],
    "props": [
      "press wheel",
      "olive crates",
      "oil jars",
      "grove trees"
    ]
  },
  "system": {
    "kind": "olive-press-grove",
    "interval": 9,
    "label": "🫒 Olive Press Grove"
  }
};
