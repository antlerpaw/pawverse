// New era handcrafted per-mode rules file (rewrite batch 35, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "butterfly-house-dawn",
  "name": "🦋 Butterfly House Dawn",
  "desc": "The herd has claimed the butterfly house at dawn and the chrysalis cabinet is now a deer throne. Collect 13 bones while 8 deer charge past the wing dust brush.",
  "family": "butterfly-house-dawn",
  "params": {
    "deer": 8,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.3,
    "playerSpeed": 1.1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.95,
    "chargeSpeed": 1,
    "telegraph": 1,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 13 bones in the butterfly-house-dawn arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the butterfly house at dawn and the chrysalis cabinet is now a deer throne. Collect 13 bones while 8 deer charge past the wing dust brush.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D butterfly house at dawn: glasshouse ribs, nectar flower beds, a chrysalis cabinet and feeding dishes under warm mist. 6 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 1 seconds.",
    "special": "Chrysalis check: every eight seconds a chrysalis cabinet drawer needs its dawn check, stand in a flower ring to log the emergence and your dash returns while the herd calms. Thirteen bones, seven hearts, golden bones worth 3.",
    "phases": [
      "mist rising",
      "chrysalis checked",
      "wings drying"
    ],
    "props": [
      "glasshouse ribs",
      "nectar beds",
      "chrysalis cabinet",
      "feeding dishes"
    ]
  },
  "system": {
    "kind": "butterfly-house-dawn",
    "interval": 8,
    "label": "🦋 Butterfly House Dawn"
  }
};
