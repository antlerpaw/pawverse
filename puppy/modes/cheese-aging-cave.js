// New era handcrafted per-mode rules file (rewrite batch 37, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cheese-aging-cave",
  "name": "🧀 Cheese Aging Cave",
  "desc": "Every wheel in the cheese aging cave now has a deer assigned to it, and they take this seriously. Collect 15 bones while 6 deer charge past the spruce shelf row.",
  "family": "cheese-aging-cave",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 6,
    "dashCd": 1.3,
    "playerSpeed": 0.98,
    "deerSpeed": 0.94,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.92,
    "invuln": 2.3
  },
  "rules": {
    "objective": "Collect 15 bones in the cheese-aging-cave arena while 6 deer defend the meadow and the special system below keeps changing the route. Every wheel in the cheese aging cave now has a deer assigned to it, and they take this seriously. Collect 15 bones while 6 deer charge past the spruce shelf row.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cheese aging cave: spruce shelves stacked with clothbound wheels, a brine tank in the corner, rind brushes and a hygrometer on the stone wall. 6 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Wheel turn: every ten seconds the oldest wheel is due its weekly turn and the rind will stick to the spruce if it waits, stand in a shelf ring to flip it over and your dash returns while the herd calms. Fifteen bones, seven hearts.",
    "phases": [
      "wheel due",
      "rind brushed",
      "shelf settled"
    ],
    "props": [
      "spruce shelves",
      "cheese wheels",
      "brine tank",
      "rind brushes"
    ]
  },
  "system": {
    "kind": "cheese-aging-cave",
    "interval": 10,
    "label": "🧀 Cheese Aging Cave"
  }
};
