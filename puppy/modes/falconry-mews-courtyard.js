// New era handcrafted per-mode rules file (rewrite batch 44, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "falconry-mews-courtyard",
  "name": "🦅 Falconry Mews Courtyard",
  "desc": "The falcons refuse to hunt deer, so the falconry mews courtyard herd hunts you instead. Collect 12 bones while 5 deer charge past the leather glove perch.",
  "family": "falconry-mews-courtyard",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.15,
    "playerSpeed": 1.02,
    "deerSpeed": 0.92,
    "chargeEvery": 0.92,
    "chargeSpeed": 0.98,
    "telegraph": 0.94,
    "invuln": 2.1
},
  "rules": {
  "objective": "Collect 12 bones in the falconry-mews-courtyard arena while 5 deer defend the meadow and the special system below keeps changing the route. The falcons refuse to hunt deer, so the falconry mews courtyard herd hunts you instead. Collect 12 bones while 5 deer charge past the leather glove perch.",
  "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D falconry mews courtyard: a mews courtyard with falcon perches, a leather glove stand, hood pegs and a weathering lawn of block perches. 5 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.94 seconds.",
  "special": "Lure swing refusal: every nine seconds the lure swings over the courtyard and the falcons pointedly look away while the herd charges it, stand in a perch ring to pocket the lure, the falcons preen in peace, your dash returns and the courtyard is yours again. Twelve bones, six hearts, and no falcon will help you.",
  "phases": [
    "lure swinging",
    "lure pocketed",
    "falcons preening"
  ],
  "props": [
    "falcon perches",
    "glove stand",
    "hood pegs",
    "block perches"
  ]
},
  "system": {
    "kind": "falconry-mews-courtyard",
    "interval": 9,
    "label": "🦅 Falconry Mews Courtyard"
  }
};
