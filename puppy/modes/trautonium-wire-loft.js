// New era handcrafted per-mode rules file (swarm batch 58, 2026-12-29).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "trautonium-wire-loft",
  "name": "🎚️ Trautonium Wire Loft",
  "desc": "A finger presses a wire over a metal plate and the herd slides with every note. Collect 18 bones while 8 deer charge past the subharmonic mixer.",
  "family": "trautonium-wire-loft",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 18,
    "boneCount": 8,
    "dashCd": 1.07,
    "playerSpeed": 1.06,
    "deerSpeed": 0.98,
    "chargeEvery": 0.87,
    "chargeSpeed": 1.03,
    "telegraph": 0.91,
    "invuln": 2.1,
    "night": true
  },
  "rules": {
    "objective": "Collect 18 bones in the trautonium wire loft while 8 deer defend the meadow and the special system below keeps changing the route. A finger presses a wire over a metal plate and the herd slides with every note. Collect 18 bones while 8 deer charge past the subharmonic mixer.",
    "win": "Collect all 18 bones before the herd takes your 8 hearts. The special system buys breaths, not endings, so spend its window on the far bones.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D trautonium wire loft: resistance wire over a metal plate, subharmonic mixer dials, neon tube glow row. 8 bones on the field, dash cooldown 1.07 seconds and deer charge telegraph 0.91 seconds.",
    "special": "Wire press: every nine seconds the wire sags and the note droops flat, stand in a neon ring to tension the wire and let the pitch climb home, your dash returns and the herd settles to listen.",
    "phases": [
      "wire press",
      "wire press",
      "herd calmed"
    ],
    "props": [
      "resistance wire over a metal plate",
      "subharmonic mixer dials",
      "neon tube glow row"
    ]
  },
  "system": {
    "kind": "trautonium-wire-loft",
    "interval": 9,
    "label": "🎚️ Trautonium Wire Loft"
  }
};
