// New era handcrafted per-mode rules file (rewrite batch 44, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sourdough-starter-library",
  "name": "🍞 Sourdough Starter Library",
  "desc": "The oldest starter in the sourdough starter library has adopted the herd. Collect endless bones while 8 deer charge past the starter jar shelf.",
  "family": "sourdough-starter-library",
  "params": {
    "deer": 8,
    "hearts": 9,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.1,
    "playerSpeed": 1.07,
    "deerSpeed": 0.98,
    "chargeEvery": 0.83,
    "chargeSpeed": 1.04,
    "telegraph": 0.88,
    "invuln": 2.1,
    "survival": true
},
  "rules": {
  "objective": "Collect endless bones in the sourdough-starter-library arena while 8 deer defend the meadow and the special system below keeps changing the route. The oldest starter in the sourdough starter library has adopted the herd. Collect endless bones while 8 deer charge past the starter jar shelf.",
  "win": "Survive the endless herd and keep collecting bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D sourdough starter library: shelves of named starter jars, a flour dusted reading table, a proofing basket stack and a feeding rota board. 8 bones on the field, dash cooldown 1.1 seconds and deer charge telegraph 0.88 seconds.",
  "special": "Starter feeding bell: every eight seconds the oldest starter bubbles over its jar and the adopted herd charges to be fed, stand in a shelf ring to stir the mother jar down, the bubbles settle to a slow sigh, your dash returns and the library smells of warm flour. Endless bones, nine hearts, survival adds a deer every thirty seconds and the starter approves.",
  "phases": [
    "starter bubbling",
    "mother stirred",
    "library sighing"
  ],
  "props": [
    "starter shelves",
    "reading table",
    "proofing baskets",
    "rota board"
  ]
},
  "system": {
    "kind": "sourdough-starter-library",
    "interval": 8,
    "label": "🍞 Sourdough Starter Library"
  }
};
