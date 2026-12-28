// New era handcrafted per-mode rules file (rewrite batch 41, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cranberry-bog-pump-house",
  "name": "🫐 Cranberry Bog Pump House",
  "desc": "The cranberry bog pump house herd floods the dike on purpose, then charges across it. Collect 14 bones while 6 deer charge past the flood gate wheel.",
  "family": "cranberry-bog-pump-house",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 0.98,
    "deerSpeed": 0.93,
    "chargeEvery": 0.89,
    "chargeSpeed": 0.99,
    "telegraph": 0.92,
    "invuln": 2,
    "fog": [
      13154504,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect 14 bones in the cranberry-bog-pump-house arena while 6 deer defend the meadow and the special system below keeps changing the route. The cranberry bog pump house herd floods the dike on purpose, then charges across it. Collect 14 bones while 6 deer charge past the flood gate wheel.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cranberry bog pump house in dike fog: a corrugated pump shed with its flood gate wheel, board dikes between red cranberry beds, a discharge pipe over the ditch and floating berry booms. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Flood gate surge: fog sits on the bog and every nine seconds the pump surges and the herd opens the flood gate to float the harvest and charge across the dike, stand in a dike ring to ease the gate wheel shut, the water settles, your dash returns and the berries drift back to their beds. Fourteen bones, seven hearts, and in the fog the pump note dropping tells you the crossing is yours.",
    "phases": [
      "pump surging",
      "gate eased",
      "bog settled"
    ],
    "props": [
      "flood gate wheel",
      "pump shed",
      "board dikes",
      "cranberry beds"
    ]
  },
  "system": {
    "kind": "cranberry-bog-pump-house",
    "interval": 9,
    "label": "🫐 Cranberry Bog Pump House"
  }
};
