// New era handcrafted per-mode rules file (rewrite batch 26, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sail-loft-canvas",
  "name": "⛵ Sail Loft Canvas",
  "desc": "Canvas bolts, tar pot, needle palms, and deer modelling the storm jib. Intern moves one every 8s, collect 14.",
  "family": "sail-loft-canvas",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.25,
    "playerSpeed": 1.09,
    "deerSpeed": 1,
    "chargeEvery": 0.76,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect bones in the sail-loft-canvas arena while 7 deer defend the meadow and the special system below keeps changing the route. Canvas bolts, tar pot, needle palms, and deer modelling the storm jib. Intern moves one every 8s, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D sail loft: canvas bolts, a spread storm jib, tar pot, needle palm bench and rope coils. 5 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.9 seconds, intern moves a bone every 8 seconds.",
    "special": "Sew the seam: every ten seconds the canvas bellies like a sail in a gust, stand in a seam ring to run the needle palm and your dash returns. The intern moves a bone every eight seconds, fourteen to collect.",
    "phases": [
      "canvas bellying",
      "seam chalked",
      "seam sewn"
    ],
    "props": [
      "canvas bolts",
      "storm jib",
      "tar pot",
      "rope coils"
    ]
  },
  "system": {
    "kind": "sail-loft-canvas",
    "interval": 10,
    "label": "⛵ Sail Loft Canvas"
  }
};
