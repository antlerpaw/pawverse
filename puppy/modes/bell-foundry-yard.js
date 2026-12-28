// New era handcrafted per-mode rules file (rewrite batch 35, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bell-foundry-yard",
  "name": "🔔 Bell Foundry Yard",
  "desc": "The herd has claimed the bell foundry yard and the clay bell mould is now a deer throne. Collect 17 bones while 6 deer charge past the inscription chisel.",
  "family": "bell-foundry-yard",
  "params": {
    "deer": 6,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect 17 bones in the bell-foundry-yard arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the bell foundry yard and the clay bell mould is now a deer throne. Collect 17 bones while 6 deer charge past the inscription chisel.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bell foundry yard: a clay bell mould in a casting pit, bronze ingots, an inscription chisel bench and finished bells on timber frames. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Mould vent: every eleven seconds the casting mould vents steam and must be checked, stand in a pit ring to check the vent and your dash returns while the herd calms. Seventeen bones, eight hearts, the intern teleports a bone.",
    "phases": [
      "mould buried",
      "vent checked",
      "bell cooling"
    ],
    "props": [
      "clay bell mould",
      "casting pit",
      "bronze ingots",
      "timber bell frames"
    ]
  },
  "system": {
    "kind": "bell-foundry-yard",
    "interval": 11,
    "label": "🔔 Bell Foundry Yard"
  }
};
