// New era handcrafted per-mode rules file (rewrite batch 40, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mountain-bothy-stove-room",
  "name": "🏔️ Mountain Bothy Stove Room",
  "desc": "Peat smoke, wet socks and a herd by the stove: the mountain bothy stove room is full. Collect endless bones while 8 deer charge past the stove flue brush.",
  "family": "mountain-bothy-stove-room",
  "params": {
    "deer": 8,
    "hearts": 9,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.1,
    "playerSpeed": 1.08,
    "deerSpeed": 0.99,
    "chargeEvery": 0.82,
    "chargeSpeed": 1.05,
    "telegraph": 0.88,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the mountain-bothy-stove-room arena while 8 deer defend the meadow and the special system below keeps changing the route. Peat smoke, wet socks and a herd by the stove: the mountain bothy stove room is full. Collect endless bones while 8 deer charge past the stove flue brush.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mountain bothy stove room in peat smoke: a black iron stove with its flue through the roof, bunk platforms with rolled blankets, a drying rack of wet socks and the stove flue brush leaning by the wood pile. 8 bones on the field, dash cooldown 1.1 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Stove stoking: survival with no finish line, every ten seconds the peat fire sinks and the bothy goes cold and dark at the edges, stand in a stove ring to rake the embers and throw on another peat, the room glows again, your dash returns and the herd crowds the warmth instead of you. Endless bones, nine hearts, eight deer to start and more arrive with the weather, so warmth is the only clock that matters.",
    "phases": [
      "fire sinking",
      "peat thrown on",
      "bothy glowing"
    ],
    "props": [
      "stove flue brush",
      "iron stove",
      "bunk platforms",
      "drying rack"
    ]
  },
  "system": {
    "kind": "mountain-bothy-stove-room",
    "interval": 10,
    "label": "🏔️ Mountain Bothy Stove Room"
  }
};
