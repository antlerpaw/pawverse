// New era handcrafted per-mode rules file (rewrite batch 36, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pickle-fermentation-cellar",
  "name": "🥒 Pickle Fermentation Cellar",
  "desc": "The herd has claimed the pickle fermentation cellar and the brine barrel row is now a deer throne. Collect 15 bones while 6 deer charge past the oak lid stone.",
  "family": "pickle-fermentation-cellar",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1.0,
    "deerSpeed": 0.9,
    "chargeEvery": 1.05,
    "chargeSpeed": 0.95,
    "telegraph": 0.9,
    "invuln": 2.4,
    "internEvery": 7
  },
  "rules": {
    "objective": "Collect 15 bones in the pickle-fermentation-cellar arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the pickle fermentation cellar and the brine barrel row is now a deer throne. Collect 15 bones while 6 deer charge past the oak lid stone.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pickle fermentation cellar: a row of brine barrels with oak lids weighted by stones, dill bundles hanging from the beams and a crock shelf along the damp wall. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Brine skim: every eight seconds the top barrel foams over and the brine needs skimming before the batch turns, stand in a barrel ring to skim it clean and your dash returns while the herd calms and the intern keeps teleporting bones. Fifteen bones, six hearts.",
    "phases": [
      "brine foaming",
      "surface skimmed",
      "batch quiet"
    ],
    "props": [
      "brine barrels",
      "oak lid stones",
      "dill bundles",
      "crock shelf"
    ]
  },
  "system": {
    "kind": "pickle-fermentation-cellar",
    "interval": 8,
    "label": "🥒 Pickle Fermentation Cellar"
  }
};
