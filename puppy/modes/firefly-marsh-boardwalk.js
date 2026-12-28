// New era handcrafted per-mode rules file (rewrite batch 44, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "firefly-marsh-boardwalk",
  "name": "✨ Firefly Marsh Boardwalk",
  "desc": "Fireflies light the firefly marsh boardwalk herd like tiny runway lamps. Collect 17 bones while 8 deer charge past the glow counting rail.",
  "family": "firefly-marsh-boardwalk",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 8,
    "dashCd": 1.2,
    "playerSpeed": 1.03,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.01,
    "telegraph": 0.92,
    "invuln": 2.1,
    "night": true
},
  "rules": {
  "objective": "Collect 17 bones in the firefly-marsh-boardwalk arena while 8 deer defend the meadow and the special system below keeps changing the route. Fireflies light the firefly marsh boardwalk herd like tiny runway lamps. Collect 17 bones while 8 deer charge past the glow counting rail.",
  "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D firefly marsh boardwalk: a plank boardwalk over dark marsh water, reed beds, a glow counting rail and firefly lantern posts. 8 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.92 seconds.",
  "special": "Firefly runway flash: every ten seconds the fireflies flash in sequence down the boardwalk and the herd charges the lit runway, stand in a rail ring to count the last flash, the marsh goes dark and safe, your dash returns and the reeds keep blinking. Seventeen bones, eight hearts, and the night counts with you.",
  "phases": [
    "runway flashing",
    "flash counted",
    "marsh dark"
  ],
  "props": [
    "boardwalk",
    "reed beds",
    "counting rail",
    "lantern posts"
  ]
},
  "system": {
    "kind": "firefly-marsh-boardwalk",
    "interval": 10,
    "label": "✨ Firefly Marsh Boardwalk"
  }
};
