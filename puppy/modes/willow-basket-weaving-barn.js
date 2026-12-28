// New era handcrafted per-mode rules file (rewrite batch 47, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "willow-basket-weaving-barn",
  "name": "🧺 Willow Basket Weaving Barn",
  "desc": "The willow basket barn weaves hampers big enough to hide a puppygirl, almost. Collect 13 bones while 5 deer charge past the soaking trough lid.",
  "family": "willow-basket-weaving-barn",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.24,
    "playerSpeed": 0.99,
    "deerSpeed": 0.90,
    "chargeEvery": 0.95,
    "chargeSpeed": 0.96,
    "telegraph": 1.00,
    "invuln": 2.2
},
  "rules": {
  "objective": "Collect 13 bones in the willow-basket-weaving-barn arena while 5 deer defend the meadow and the special system below keeps changing the route. The willow basket barn weaves hampers big enough to hide a puppygirl, almost. Collect 13 bones while 5 deer charge past the soaking trough lid.",
  "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D willow basket weaving barn: soaking trough, willow rod bundles, half woven hampers and a staking block. 6 bones on the field, dash cooldown 1.24 seconds and deer charge telegraph 1.00 seconds.",
  "special": "Hamper staking: every seven seconds the herd bumps the soaking trough and loose rods spring up, stand in a bundle ring to stake the base, the rods settle, your dash returns and the hamper keeps growing. Thirteen bones, seven hearts, mind the springing rods.",
  "phases": [
    "rods springing",
    "base staked",
    "hamper growing"
],
  "props": [
    "soaking trough",
    "willow bundles",
    "woven hampers",
    "staking block"
]
},
  "system": {
    "kind": "willow-basket-weaving-barn",
    "interval": 7,
    "label": "🧺 Willow Basket Weaving Barn"
  }
};
