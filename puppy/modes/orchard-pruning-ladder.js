// New era handcrafted per-mode rules file (rewrite batch 20, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "orchard-pruning-ladder",
  "name": "✂️ Orchard Pruning Ladder",
  "desc": "Prune the apple rows while the herd inspects every cut branch. Golden bones in the snow, collect 14.",
  "family": "orchard-pruning-ladder",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.4
  },
  "rules": {
    "objective": "Collect bones in the orchard-pruning-ladder arena while 6 deer defend the meadow and the special system below keeps changing the route. Prune the apple rows while the herd inspects every cut branch. Golden bones in the snow, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D snowy orchard rows with ladders against pruned apple trees, cut branch piles and golden bone glints in the snow. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Pruning cuts open the canopy in sequence: dead wood first, crossing branches second, fruiting spurs never. Every ten seconds the pruner calls the next cut: stand in a ladder ring and your dash returns while cuttings fall. Cut a spur ring out of order and the herd smells sap and charges. Fourteen bones, golden ones in the snow, mind the falling branches.",
    "phases": [
      "dead wood first",
      "crossing branches",
      "spurs stay"
    ],
    "props": [
      "apple rows in snow",
      "pruning ladders",
      "cut branch piles",
      "saw and secateurs crate"
    ]
  },
  "system": {
    "kind": "orchard-pruning-ladder",
    "interval": 10,
    "label": "✂️ Orchard Pruning Ladder"
  }
};
