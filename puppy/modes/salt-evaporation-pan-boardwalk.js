// New era handcrafted per-mode rules file (rewrite batch 49, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "salt-evaporation-pan-boardwalk",
  "name": "🧂 Salt Evaporation Pan Boardwalk",
  "desc": "The salt evaporation pans glitter like a second sky and the herd wants both. Collect 15 bones while 7 deer charge past the brine gate sluice.",
  "family": "salt-evaporation-pan-boardwalk",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.11,
    "playerSpeed": 1.03,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.89,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 15 bones in the salt-evaporation-pan-boardwalk arena while 7 deer defend the meadow and the special system below keeps changing the route. The salt evaporation pans glitter like a second sky and the herd wants both. Collect 15 bones while 7 deer charge past the brine gate sluice.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D salt evaporation pan boardwalk: glittering salt pans, a brine gate sluice, rake handles and salt pyramids. 7 bones on the field, dash cooldown 1.11 seconds and deer charge telegraph 0.89 seconds.",
    "special": "Crust raked: every eight seconds hooves crack the salt crust and crystals scatter, stand in a sluice ring to rake the crust, the pan glitters flat, your dash returns and the second sky mends.",
    "phases": [
      "crust cracking",
      "crust raked",
      "pan mending"
    ],
    "props": [
      "salt pans",
      "brine sluice",
      "rake handles",
      "salt pyramids"
    ]
  },
  "system": {
    "kind": "salt-evaporation-pan-boardwalk",
    "interval": 8,
    "label": "🧂 Salt Evaporation Pan Boardwalk"
  }
};
