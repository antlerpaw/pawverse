// New era handcrafted per-mode rules file (rewrite batch 37, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-sculpture-freezer-hall",
  "name": "🧊 Ice Sculpture Freezer Hall",
  "desc": "Someone carved a deer in the ice sculpture freezer hall and the herd refuses to leave its twin. Collect 16 bones while 7 deer charge past the crystal clear block row.",
  "family": "ice-sculpture-freezer-hall",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.35,
    "playerSpeed": 0.96,
    "deerSpeed": 0.92,
    "chargeEvery": 0.84,
    "chargeSpeed": 0.98,
    "telegraph": 0.86,
    "invuln": 2.4
  },
  "rules": {
    "objective": "Collect 16 bones in the ice-sculpture-freezer-hall arena while 7 deer defend the meadow and the special system below keeps changing the route. Someone carved a deer in the ice sculpture freezer hall and the herd refuses to leave its twin. Collect 16 bones while 7 deer charge past the crystal clear block row.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ice sculpture freezer hall: a crystal clear block row under blue lamps, the carved ice deer on its plinth, chainsaws and chisels on the bench and frost feathers on every pipe. 7 bones on the field, dash cooldown 1.35 seconds and deer charge telegraph 0.86 seconds.",
    "special": "Polish pass: every eleven seconds frost blooms over the carved deer and the detail vanishes under white feathers, stand in a plinth ring to torch polish the surface clear again and your dash returns while the herd calms. Sixteen bones, eight hearts.",
    "phases": [
      "frost blooming",
      "surface polished",
      "deer shining"
    ],
    "props": [
      "ice block row",
      "carved ice deer",
      "chisel bench",
      "frosted pipes"
    ]
  },
  "system": {
    "kind": "ice-sculpture-freezer-hall",
    "interval": 11,
    "label": "🧊 Ice Sculpture Freezer Hall"
  }
};
