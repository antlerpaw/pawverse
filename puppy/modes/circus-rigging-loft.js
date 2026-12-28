// New era handcrafted per-mode rules file (rewrite batch 33, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "circus-rigging-loft",
  "name": "🎪 Circus Rigging Loft",
  "desc": "The herd has claimed the circus rigging loft and the trapeze ropes are now deer thrones. Ropes, pulleys and chalk dust: the loft keeps every fall rehearsed and forgiven. Collect 15 bones while 4 deer charge past the rigger.",
  "family": "circus-rigging-loft",
  "params": {
    "deer": 4,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.35,
    "playerSpeed": 1.05,
    "deerSpeed": 1,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.05,
    "telegraph": 0.85,
    "invuln": 1.9,
    "night": true
  },
  "rules": {
    "objective": "Collect 15 bones in the circus-rigging-loft arena while 4 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the circus rigging loft and the trapeze ropes are now deer thrones. Ropes, pulleys and chalk dust: the loft keeps every fall rehearsed and forgiven. Collect 15 bones while 4 deer charge past the rigger.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D circus rigging loft at night: trapeze bars on ropes, pulley blocks, chalk bowl and coiled spare rigging. 5 bones on the field, dash cooldown 1.35 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Chalk check: every eight seconds a trapeze swings empty through the loft light, stand in a rope ring to chalk the bar and your dash returns. Fifteen bones, six hearts, night rigging and every fall rehearsed.",
    "phases": [
      "trapeze swinging",
      "bar chalked",
      "loft quiet"
    ],
    "props": [
      "trapeze bars",
      "pulley blocks",
      "chalk bowl",
      "rigging coils"
    ]
  },
  "system": {
    "kind": "circus-rigging-loft",
    "interval": 8,
    "label": "🎪 Circus Rigging Loft"
  }
};
