// New era handcrafted per-mode rules file (rewrite batch 48, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "rowing-shell-boathouse-loft",
  "name": "🚣 Rowing Shell Boathouse Loft",
  "desc": "Dawn fog fills the rowing shell boathouse loft and the herd rows in formation. Collect 16 bones while 7 deer charge past the carbon oar rack.",
  "family": "rowing-shell-boathouse-loft",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.01,
    "telegraph": 0.9,
    "invuln": 2.1,
    "fog": [
      14214378,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect 16 bones in the rowing-shell-boathouse-loft arena while 7 deer defend the meadow and the special system below keeps changing the route. Dawn fog fills the rowing shell boathouse loft and the herd rows in formation. Collect 16 bones while 7 deer charge past the carbon oar rack.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D rowing shell boathouse loft: racked shells, a carbon oar rack, fogged skylights and a coxswain megaphone bench. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.90 seconds.",
    "special": "Catch held: every eight seconds the herd rows in formation and the shell surges down the loft, stand in an oar ring to hold the catch, the shell checks, your dash returns and the fog lifts a lane. Sixteen bones, eight hearts, mind the surge.",
    "phases": [
      "formation surging",
      "catch held",
      "fog lifting"
    ],
    "props": [
      "racked shells",
      "oar rack",
      "skylights",
      "megaphone bench"
    ]
  },
  "system": {
    "kind": "rowing-shell-boathouse-loft",
    "interval": 8,
    "label": "🚣 Rowing Shell Boathouse Loft"
  }
};
