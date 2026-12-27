// New era handcrafted per-mode rules file (rewrite batch 32, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cider-press-orchard",
  "name": "🍎 Cider Press Orchard",
  "desc": "The herd has claimed the cider press orchard and the crushed apple pomace is now a deer throne. Collect 15 bones while 6 deer charge past the orchard ladder.",
  "family": "cider-press-orchard",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 0.9,
    "chargeEvery": 1.05,
    "chargeSpeed": 0.95,
    "telegraph": 0.9,
    "invuln": 2.4,
    "internEvery": 7
  },
  "rules": {
    "objective": "Collect 15 bones in the cider-press-orchard arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the cider press orchard and the crushed apple pomace is now a deer throne. Collect 15 bones while 6 deer charge past the orchard ladder.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cider press orchard: screw press with pomace cloths, apple crates, orchard ladders against the trees and barrels under the spout. 5 bones on the field, the intern moves a bone every 7 seconds, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "First pressing: every nine seconds the press screw creaks a quarter turn, stand in a crate ring to stack pomace and your dash returns. Fifteen bones, six hearts, and the intern keeps moving your bones while the juice runs.",
    "phases": [
      "screw creaking",
      "pomace stacked",
      "juice running"
    ],
    "props": [
      "screw press",
      "apple crates",
      "orchard ladders",
      "cider barrels"
    ]
  },
  "system": {
    "kind": "cider-press-orchard",
    "interval": 9,
    "label": "🍎 Cider Press Orchard"
  }
};
