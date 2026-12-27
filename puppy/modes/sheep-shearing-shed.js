// New era handcrafted per-mode rules file (rewrite batch 25, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sheep-shearing-shed",
  "name": "🐑 Sheep Shearing Shed",
  "desc": "Wool bales, handpieces buzzing, and a herd that insists it booked first. Survival with 6 deer to start, golden bones.",
  "family": "sheep-shearing-shed",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.3,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the sheep-shearing-shed arena while 6 deer defend the meadow and the special system below keeps changing the route. Wool bales, handpieces buzzing, and a herd that insists it booked first. Survival with 6 deer to start, golden bones.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D shearing shed: catching pens with swing gates, shearing board, wool press and stacked bales. 6 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds, survival with golden bones.",
    "special": "Work the board: every ten seconds the handpieces buzz and a fleece comes off whole, stand in a pen ring to throw it on the table and your dash returns. Survival, golden bones, six deer to start and more coming.",
    "phases": [
      "handpieces buzzing",
      "fleece coming off",
      "thrown on the table"
    ],
    "props": [
      "catching pens",
      "shearing board",
      "wool press",
      "wool bales"
    ]
  },
  "system": {
    "kind": "sheep-shearing-shed",
    "interval": 10,
    "label": "🐑 Sheep Shearing Shed"
  }
};
