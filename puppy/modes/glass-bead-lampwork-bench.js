// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "glass-bead-lampwork-bench",
  "name": "🔮 Glass Bead Lampwork Bench",
  "desc": "Molten glass beads glow on mandrels while the herd presses noses to the flame guard. Collect 17 bones while 8 deer charge past the mandrel rod set.",
  "family": "glass-bead-lampwork-bench",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 8,
    "dashCd": 1.11,
    "playerSpeed": 1.04,
    "deerSpeed": 0.96,
    "chargeEvery": 0.87,
    "chargeSpeed": 1.02,
    "telegraph": 0.91,
    "invuln": 2.1,
    "night": true
  },
  "rules": {
    "objective": "Collect 17 bones in the glass-bead-lampwork-bench arena while 8 deer defend the meadow and the special system below keeps changing the route. Molten glass beads glow on mandrels while the herd presses noses to the flame guard. Collect 17 bones while 8 deer charge past the mandrel rod set.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D glass bead lampwork bench: mandrel rod sets, lampwork torches, annealing kiln shelf. 8 bones on the field, dash cooldown 1.11 seconds and deer charge telegraph 0.91 seconds.",
    "special": "Bead annealed: every eight seconds a lampwork bead cools too fast on its mandrel, stand in a kiln ring to tuck it into the annealing shelf before thermal shock cracks the glass, your dash returns and the herd backs off the flame guard.",
    "phases": [
      "bead annealed",
      "bead annealed",
      "herd calmed"
    ],
    "props": [
      "mandrel rod sets",
      "lampwork torches",
      "annealing kiln shelf"
    ]
  },
  "system": {
    "kind": "glass-bead-lampwork-bench",
    "interval": 8,
    "label": "🔮 Glass Bead Lampwork Bench"
  }
};
