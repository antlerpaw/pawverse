// New era handcrafted per-mode rules file (rewrite batch 27, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "fox-sanctuary-dawn",
  "name": "🦊 Fox Sanctuary Dawn",
  "desc": "The foxes watch from their dens as smaller deer patrol the dawn enclosures. Collect 11 bones with 8 hearts while 5 deer try to chase you off the paths.",
  "family": "fox-sanctuary-dawn",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 0.9,
    "chargeEvery": 1.1,
    "chargeSpeed": 0.9,
    "telegraph": 1.1,
    "invuln": 2.6,
    "goldenValue": 3,
    "goldenChance": 0,
    "deerScale": 0.9
  },
  "rules": {
    "objective": "Collect bones in the fox-sanctuary-dawn arena while 5 deer defend the meadow and the special system below keeps changing the route. The foxes watch from their dens as smaller deer patrol the dawn enclosures. Collect 11 bones with 8 hearts while 5 deer try to chase you off the paths.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D fox sanctuary at dawn: earth dens in a bank, enclosure fences, feeding bowls and a keeper path. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 1.1 seconds, small deer, eight hearts.",
    "special": "Check the dens: every ten seconds a fox barks from the bank and the bowls rattle, stand in a den ring to count the cubs and your dash returns. Eleven bones, eight hearts, five small deer on the paths.",
    "phases": [
      "fox barking",
      "bowls rattling",
      "cubs counted"
    ],
    "props": [
      "earth dens",
      "enclosure fences",
      "feeding bowls",
      "keeper path"
    ]
  },
  "system": {
    "kind": "fox-sanctuary-dawn",
    "interval": 10,
    "label": "🦊 Fox Sanctuary Dawn"
  }
};
