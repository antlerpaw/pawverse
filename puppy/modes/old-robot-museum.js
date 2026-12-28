// New era handcrafted per-mode rules file (rewrite batch 43, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
    "id": "old-robot-museum",
  "name": "🤖 Old Robot Museum",
  "desc": "Tin robots salute the herd in the old robot museum and the herd salutes back at speed. Collect 13 bones while 5 deer charge past the wind up key drawer.",
  "family": "old-robot-museum",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.15,
    "playerSpeed": 1.01,
    "deerSpeed": 0.9,
    "chargeEvery": 0.95,
    "chargeSpeed": 0.96,
    "telegraph": 1,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 13 bones in the old-robot-museum arena while 5 deer defend the meadow and the special system below keeps changing the route. Tin robots salute the herd in the old robot museum and the herd salutes back at speed. Collect 13 bones while 5 deer charge past the wind up key drawer.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D old robot museum: tin robot rows with wind up keys, a key drawer cabinet, glass display cases and a salute plinth in museum light. 6 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 1 seconds.",
    "special": "Wind up salute parade: every ten seconds the tin robots wind each other up and the herd salutes back at a charge, stand in a plinth ring to pocket the spare wind up key, the robots bow, your dash returns and the gallery goes quiet. Thirteen bones, seven hearts, and the keys keep turning.",
    "phases": [
      "robots winding",
      "key pocketed",
      "gallery quiet"
    ],
    "props": [
      "tin robot rows",
      "wind up key drawer",
      "display cases",
      "salute plinth"
    ]
  },
  "system": {
    "kind": "old-robot-museum",
    "interval": 10,
    "label": "🤖 Old Robot Museum"
  }
};
