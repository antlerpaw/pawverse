// New era handcrafted per-mode rules file (rewrite batch 52, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "willow-basket-soaking-pit",
  "name": "🧺 Willow Basket Soaking Pit",
  "desc": "Willow rods soak in the basket pit until they bend like the herd never will. Collect 16 bones while 7 deer charge past the soaking pit cover.",
  "family": "willow-basket-soaking-pit",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.13,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.01,
    "telegraph": 0.9,
    "invuln": 2.1,
    "fog": [
      14543064,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect 16 bones in the willow-basket-soaking-pit arena while 7 deer defend the meadow and the special system below keeps changing the route. Willow rods soak in the basket pit until they bend like the herd never will. Collect 16 bones while 7 deer charge past the soaking pit cover.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D willow basket soaking pit: soaking pit covers, willow rod bundles, stone weights and pit boards. 7 bones on the field, dash cooldown 1.13 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Rod soaked: every eight seconds a willow rod stiffens in the pit, stand in a soaking ring to sink it back under the cover boards until it bends without snapping, your dash returns and the herd backs off the pit edge.",
    "phases": [
      "rod soaked",
      "rod soaked",
      "herd calmed"
    ],
    "props": [
      "soaking pit covers",
      "willow rod bundles",
      "stone weights and pit boards"
    ]
  },
  "system": {
    "kind": "willow-basket-soaking-pit",
    "interval": 8,
    "label": "🧺 Willow Basket Soaking Pit"
  }
};
