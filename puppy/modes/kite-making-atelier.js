// New era handcrafted per-mode rules file (rewrite batch 37, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "kite-making-atelier",
  "name": "🪁 Kite Making Atelier",
  "desc": "The herd has tangled every bridle line in the kite making atelier and looks proud of it. Collect 16 bones while 7 deer charge past the ripstop color wall.",
  "family": "kite-making-atelier",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.05,
    "playerSpeed": 1.08,
    "deerSpeed": 0.96,
    "chargeEvery": 0.92,
    "chargeSpeed": 1.02,
    "telegraph": 0.95,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 16 bones in the kite-making-atelier arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has tangled every bridle line in the kite making atelier and looks proud of it. Collect 16 bones while 7 deer charge past the ripstop color wall.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D kite making atelier: a ripstop colour wall in rainbow bolts, carbon spars in a tall jar, a sewing table with a half finished delta kite and line winders by the window. 7 bones on the field, dash cooldown 1.05 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Bridle tune: every nine seconds the test fan kicks on and the bridle point drifts until the kite pulls hard left, stand in a table ring to slide the knot back to centre and your dash returns while the herd calms. Sixteen bones, seven hearts.",
    "phases": [
      "fan kicking on",
      "knot centred",
      "kite flying true"
    ],
    "props": [
      "ripstop colour wall",
      "carbon spar jar",
      "delta kite table",
      "line winders"
    ]
  },
  "system": {
    "kind": "kite-making-atelier",
    "interval": 9,
    "label": "🪁 Kite Making Atelier"
  }
};
