// New era handcrafted per-mode rules file (rewrite batch 35, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sunflower-oil-mill",
  "name": "🌻 Sunflower Oil Mill",
  "desc": "The herd has claimed the sunflower oil mill and the seed hopper chute is now a deer throne. Collect 16 bones while 5 deer charge past the stone mill wheel.",
  "family": "sunflower-oil-mill",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 6,
    "dashCd": 1.4,
    "playerSpeed": 0.95,
    "deerSpeed": 0.95,
    "chargeEvery": 1.05,
    "chargeSpeed": 1,
    "telegraph": 0.85,
    "invuln": 2.4,
    "mirror": true
  },
  "rules": {
    "objective": "Collect 16 bones in the sunflower-oil-mill arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the sunflower oil mill and the seed hopper chute is now a deer throne. Collect 16 bones while 5 deer charge past the stone mill wheel.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D sunflower oil mill: a stone mill wheel, seed hopper chute, sacks of seed, oil barrels and a press beam, all mirrored in your controls. 6 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Hopper feed: every nine seconds the seed hopper chute rattles empty, stand in a sack ring to feed the chute and your dash returns while the herd calms. Sixteen bones, seven hearts, mirrored controls in the mill.",
    "phases": [
      "wheel turning",
      "hopper fed",
      "oil running"
    ],
    "props": [
      "stone mill wheel",
      "seed hopper",
      "seed sacks",
      "oil barrels"
    ]
  },
  "system": {
    "kind": "sunflower-oil-mill",
    "interval": 9,
    "label": "🌻 Sunflower Oil Mill"
  }
};
