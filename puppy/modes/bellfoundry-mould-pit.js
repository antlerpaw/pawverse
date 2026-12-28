// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bellfoundry-mould-pit",
  "name": "🔔 Bellfoundry Mould Pit",
  "desc": "Loam moulds in the bellfoundry pit wait for bronze and the herd wants the first ring. Collect 15 bones while 7 deer charge past the loam mould core.",
  "family": "bellfoundry-mould-pit",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.11,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.01,
    "telegraph": 0.91,
    "invuln": 2,
    "night": true
  },
  "rules": {
    "objective": "Collect 15 bones in the bellfoundry-mould-pit arena while 7 deer defend the meadow and the special system below keeps changing the route. Loam moulds in the bellfoundry pit wait for bronze and the herd wants the first ring. Collect 15 bones while 7 deer charge past the loam mould core.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bellfoundry mould pit: loam mould cores, bronze crucible, mould pit rails. 7 bones on the field, dash cooldown 1.11 seconds and deer charge telegraph 0.91 seconds.",
    "special": "Mould vented: every eight seconds steam builds in the loam mould core as bronze nears the pour, stand in a pit ring to open the vent channels and let the mould breathe before it blows, your dash returns and the herd holds its breath.",
    "phases": [
      "mould vented",
      "mould vented",
      "herd calmed"
    ],
    "props": [
      "loam mould cores",
      "bronze crucible",
      "mould pit rails"
    ]
  },
  "system": {
    "kind": "bellfoundry-mould-pit",
    "interval": 8,
    "label": "🔔 Bellfoundry Mould Pit"
  }
};
