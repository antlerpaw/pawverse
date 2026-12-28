// New era handcrafted per-mode rules file (rewrite batch 36, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "roller-rink-maintenance-bay",
  "name": "🛼 Roller Rink Maintenance Bay",
  "desc": "The herd has claimed the roller rink maintenance bay and the skate wheel bin is now a deer throne. Collect endless bones while 8 deer charge past the rental skate wall.",
  "family": "roller-rink-maintenance-bay",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": Infinity,
    "boneCount": 7,
    "dashCd": 1.25,
    "playerSpeed": 1.1,
    "deerSpeed": 1.0,
    "chargeEvery": 0.9,
    "chargeSpeed": 1.05,
    "telegraph": 1.0,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the roller-rink-maintenance-bay arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the roller rink maintenance bay and the skate wheel bin is now a deer throne. Collect endless bones while 8 deer charge past the rental skate wall.",
    "win": "Survive and keep collecting before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D roller rink maintenance bay: a rental skate wall in rainbow rows, bins of spare wheels and toe stops, a bearing press and a disco ball crate by the door. 7 bones on the field, endless survival, dash cooldown 1.25 seconds and deer charge telegraph 1.0 seconds.",
    "special": "Wheel swap: every ten seconds a rental skate comes back with a flat spotted wheel that thumps across the bay, stand in a bench ring to swap it for a fresh one and your dash returns while the herd calms. Endless bones, eight hearts, and another deer joins every thirty seconds.",
    "phases": [
      "wheel thumping",
      "axle swapped",
      "skate rolling"
    ],
    "props": [
      "rental skate wall",
      "wheel bins",
      "bearing press",
      "disco ball crate"
    ]
  },
  "system": {
    "kind": "roller-rink-maintenance-bay",
    "interval": 10,
    "label": "🛼 Roller Rink Maintenance Bay"
  }
};
