// New era handcrafted per-mode rules file (rewrite batch 52, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "shakuhachi-flute-bore-workshop",
  "name": "🪈 Shakuhachi Flute Bore Workshop",
  "desc": "One breath through a shakuhachi in the bore workshop silences even the herd for a second. Collect 16 bones while 8 deer charge past the madake bamboo culm.",
  "family": "shakuhachi-flute-bore-workshop",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.08,
    "playerSpeed": 1.06,
    "deerSpeed": 0.97,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.03,
    "telegraph": 0.88,
    "invuln": 2.0
  },
  "rules": {
    "objective": "Collect 16 bones in the shakuhachi-flute-bore-workshop arena while 8 deer defend the meadow and the special system below keeps changing the route. One breath through a shakuhachi in the bore workshop silences even the herd for a second. Collect 16 bones while 8 deer charge past the madake bamboo culm.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D shakuhachi flute bore workshop: madake bamboo culms, bore reamers, utaguchi inlay blanks. 7 bones on the field, dash cooldown 1.08 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Bore voiced: every eight seconds a shakuhachi bore drifts sharp on the bench, stand in a breath ring to ream the bore and voice the utaguchi edge until the note settles, your dash returns and the herd listens.",
    "phases": [
      "bore voiced",
      "bore voiced",
      "herd calmed"
    ],
    "props": [
      "madake bamboo culms",
      "bore reamers",
      "utaguchi inlay blanks"
    ]
  },
  "system": {
    "kind": "shakuhachi-flute-bore-workshop",
    "interval": 8,
    "label": "🪈 Shakuhachi Flute Bore Workshop"
  }
};
