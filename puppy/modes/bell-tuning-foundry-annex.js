// New era handcrafted per-mode rules file (rewrite batch 48, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bell-tuning-foundry-annex",
  "name": "🔔 Bell Tuning Foundry Annex",
  "desc": "Every bell in the tuning foundry annex rings when the herd charges, which is always. Collect 17 bones while 8 deer charge past the tuning lathe bed.",
  "family": "bell-tuning-foundry-annex",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 8,
    "dashCd": 1.14,
    "playerSpeed": 1.04,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2.1,
    "night": true
  },
  "rules": {
    "objective": "Collect 17 bones in the bell-tuning-foundry-annex arena while 8 deer defend the meadow and the special system below keeps changing the route. Every bell in the tuning foundry annex rings when the herd charges, which is always. Collect 17 bones while 8 deer charge past the tuning lathe bed.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bell tuning foundry annex: bells on the lathe bed, bronze shaving drifts, tuning forks and a night window glow. 8 bones on the field, dash cooldown 1.14 seconds and deer charge telegraph 0.90 seconds.",
    "special": "Strike damped: every eight seconds the whole annex rings at once and the herd charges on the hum, stand in a fork ring to damp the strike, the hum dies, your dash returns and the night goes quiet. Seventeen bones, eight hearts, mind the hum.",
    "phases": [
      "annex ringing",
      "strike damped",
      "hum dying"
    ],
    "props": [
      "lathe bells",
      "bronze shavings",
      "tuning forks",
      "night window"
    ]
  },
  "system": {
    "kind": "bell-tuning-foundry-annex",
    "interval": 8,
    "label": "🔔 Bell Tuning Foundry Annex"
  }
};
