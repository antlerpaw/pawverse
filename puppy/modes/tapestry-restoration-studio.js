// New era handcrafted per-mode rules file (rewrite batch 36, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tapestry-restoration-studio",
  "name": "🧵 Tapestry Restoration Studio",
  "desc": "The herd found the tapestry restoration studio and is sitting on three centuries of wool. Collect 13 bones while 5 deer charge past the warp thread cabinet, carefully, please.",
  "family": "tapestry-restoration-studio",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.15,
    "playerSpeed": 1.0,
    "deerSpeed": 0.88,
    "chargeEvery": 0.9,
    "chargeSpeed": 0.92,
    "telegraph": 0.9,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 13 bones in the tapestry-restoration-studio arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd found the tapestry restoration studio and is sitting on three centuries of wool. Collect 13 bones while 5 deer charge past the warp thread cabinet, carefully, please.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tapestry restoration studio: a centuries old tapestry stretched on a restoration frame, a warp thread cabinet in graded colours, magnifier lamps and cotton gloves folded by the sink. 5 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Weft pass: every eleven seconds the conservator finishes a row and the loose weft end must be tucked before the pattern drifts, stand in a frame ring to pass the needle through and your dash returns while the herd calms, carefully, please. Thirteen bones, six hearts.",
    "phases": [
      "row woven",
      "weft tucked",
      "pattern true"
    ],
    "props": [
      "restoration frame",
      "warp thread cabinet",
      "magnifier lamps",
      "cotton gloves"
    ]
  },
  "system": {
    "kind": "tapestry-restoration-studio",
    "interval": 11,
    "label": "🧵 Tapestry Restoration Studio"
  }
};
