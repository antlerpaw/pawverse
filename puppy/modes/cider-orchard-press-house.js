// New era handcrafted per-mode rules file (rewrite batch 48, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cider-orchard-press-house",
  "name": "🍎 Cider Orchard Press House",
  "desc": "The cider press house smells of apples and the herd has claimed the tasting bench. Collect endless bones while 8 deer charge past the apple scratter hopper.",
  "family": "cider-orchard-press-house",
  "params": {
    "deer": 8,
    "hearts": 9,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.09,
    "playerSpeed": 1.07,
    "deerSpeed": 0.98,
    "chargeEvery": 0.83,
    "chargeSpeed": 1.04,
    "telegraph": 0.88,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the cider-orchard-press-house arena while 8 deer defend the meadow and the special system below keeps changing the route. The cider press house smells of apples and the herd has claimed the tasting bench. Collect endless bones while 8 deer charge past the apple scratter hopper.",
    "win": "Endless survival: there is no bone target, survive the rising herd. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cider orchard press house: the scratter hopper, cheese cloth stacks, oak barrels and a tasting bench. 8 bones on the field, dash cooldown 1.09 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Pomace break: every seven seconds the press screw groans down and juice floods the floor while the herd slides, stand in a barrel ring to break the pomace cake, the flood drains, your dash returns and another pressing starts. Endless bones, nine hearts, mind the flood.",
    "phases": [
      "press groaning",
      "pomace broken",
      "juice draining"
    ],
    "props": [
      "scratter hopper",
      "cheese cloths",
      "oak barrels",
      "tasting bench"
    ]
  },
  "system": {
    "kind": "cider-orchard-press-house",
    "interval": 7,
    "label": "🍎 Cider Orchard Press House"
  }
};
