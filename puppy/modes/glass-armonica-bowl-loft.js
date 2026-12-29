// New era handcrafted per-mode rules file (swarm batch 56, 2026-12-29).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "glass-armonica-bowl-loft",
  "name": "🎶 Glass Armonica Bowl Loft",
  "desc": "Nested glass bowls sing under wet fingers and the herd keeps humming the wrong note. Collect 18 bones while 8 deer charge past the spinning bowl spindle.",
  "family": "glass-armonica-bowl-loft",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 18,
    "boneCount": 8,
    "dashCd": 1.08,
    "playerSpeed": 1.05,
    "deerSpeed": 0.97,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.03,
    "telegraph": 0.9,
    "invuln": 2.1,
    "night": true
  },
  "rules": {
    "objective": "Collect 18 bones in the glass armonica bowl loft while 8 deer defend the meadow and the special system below keeps changing the route. Nested glass bowls sing under wet fingers and the herd keeps humming the wrong note. Collect 18 bones while 8 deer charge past the spinning bowl spindle.",
    "win": "Collect all 18 bones before the herd takes your 8 hearts. The special system buys breaths, not endings, so spend its window on the far bones.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D glass armonica bowl loft: nested glass bowls on a spindle, water trough with chalk, treadle pedal bench. 8 bones on the field, dash cooldown 1.08 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Bowl singing: every nine seconds a glass bowl on the spindle runs dry and starts to squeak, stand in a water ring to wet your fingers and coax the pure tone back before the whole row shrieks, your dash returns and the herd settles to listen.",
    "phases": [
      "bowl singing",
      "bowl singing",
      "herd calmed"
    ],
    "props": [
      "nested glass bowls on a spindle",
      "water trough with chalk",
      "treadle pedal bench"
    ]
  },
  "system": {
    "kind": "glass-armonica-bowl-loft",
    "interval": 9,
    "label": "🎶 Glass Armonica Bowl Loft"
  }
};
