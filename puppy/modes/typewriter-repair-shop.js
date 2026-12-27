// New era handcrafted per-mode rules file (rewrite batch 27, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "typewriter-repair-shop",
  "name": "⌨️ Typewriter Repair Shop",
  "desc": "Ribbons, springs and carriage bells cover every bench in the repair shop. Collect 12 bones with left and right controls inverted while 6 deer weave through the shelves.",
  "family": "typewriter-repair-shop",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 0.95,
    "deerSpeed": 0.95,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 1,
    "invuln": 2.4,
    "goldenValue": 3,
    "goldenChance": 0,
    "mirror": true
  },
  "rules": {
    "objective": "Collect bones in the typewriter-repair-shop arena while 6 deer defend the meadow and the special system below keeps changing the route. Ribbons, springs and carriage bells cover every bench in the repair shop. Collect 12 bones with left and right controls inverted while 6 deer weave through the shelves.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D typewriter repair shop: benches of stripped machines, ribbon spools, spring drawers and carriage bells, controls mirrored. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 1 seconds.",
    "special": "Ring the carriage: every ten seconds a carriage bell dings on the bench, stand in a bench ring to return the carriage and your dash returns. Left and right are inverted, twelve bones, six deer in the shelves.",
    "phases": [
      "bell dinging",
      "carriage stuck",
      "carriage returned"
    ],
    "props": [
      "repair benches",
      "ribbon spools",
      "spring drawers",
      "carriage bells"
    ]
  },
  "system": {
    "kind": "typewriter-repair-shop",
    "interval": 10,
    "label": "⌨️ Typewriter Repair Shop"
  }
};
