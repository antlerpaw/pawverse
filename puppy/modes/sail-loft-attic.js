// New era handcrafted per-mode rules file (rewrite batch 36, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sail-loft-attic",
  "name": "⚓ Sail Loft Attic",
  "desc": "The herd has claimed the sail loft attic and the canvas sail panel is now a deer throne. Collect 14 bones while 5 deer charge past the storm jib fold.",
  "family": "sail-loft-attic",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 14,
    "boneCount": 7,
    "dashCd": 1.35,
    "playerSpeed": 0.95,
    "deerSpeed": 1.0,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.05,
    "telegraph": 0.85,
    "invuln": 2.3,
    "boneLifetime": 13
  },
  "rules": {
    "objective": "Collect 14 bones in the sail-loft-attic arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the sail loft attic and the canvas sail panel is now a deer throne. Collect 14 bones while 5 deer charge past the storm jib fold.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D sail loft attic: canvas sail panels spread over the floorboards, a folded storm jib, brass grommet tins and a long seam table under the rafters. 7 bones on the field, dash cooldown 1.35 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Seam check: every nine seconds a canvas seam starts to pucker and the sailmaker wants it flattened before the stitching wanders, stand in a seam ring to press the panel flat and your dash returns while the herd calms. Fourteen bones, eight hearts, bones expire in thirteen seconds.",
    "phases": [
      "canvas spread",
      "seam pressed",
      "panel flat"
    ],
    "props": [
      "canvas panels",
      "storm jib fold",
      "grommet tins",
      "seam table"
    ]
  },
  "system": {
    "kind": "sail-loft-attic",
    "interval": 9,
    "label": "⚓ Sail Loft Attic"
  }
};
