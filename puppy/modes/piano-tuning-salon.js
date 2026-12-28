// New era handcrafted per-mode rules file (rewrite batch 34, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "piano-tuning-salon",
  "name": "🎹 Piano Tuning Salon",
  "desc": "The herd has claimed the piano tuning salon and the tuning pins are now deer thrones. One struck note at a time, the salon argues itself back into tune. Collect endless bones while 5 deer charge past the tuner.",
  "family": "piano-tuning-salon",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": Infinity,
    "boneCount": 7,
    "dashCd": 1.65,
    "playerSpeed": 1.17,
    "deerSpeed": 1.12,
    "chargeEvery": 0.94,
    "chargeSpeed": 1.17,
    "telegraph": 0.88,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the piano-tuning-salon arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the piano tuning salon and the tuning pins are now deer thrones. One struck note at a time, the salon argues itself back into tune. Collect endless bones while 5 deer charge past the tuner.",
    "win": "Survive and keep collecting before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D piano tuning salon at night: grand piano with lid up, tuning pins and forks, felt mutes and a metronome. 7 bones on the field, endless survival, dash cooldown 1.65 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Strike the fork: every eight seconds the tuning fork hums and one string answers, stand in a piano ring to turn the pin and your dash returns. Endless bones, eight hearts, and five deer charging past the tuner all night.",
    "phases": [
      "fork humming",
      "string answering",
      "pin turned"
    ],
    "props": [
      "grand piano",
      "tuning pins",
      "felt mutes",
      "metronome"
    ]
  },
  "system": {
    "kind": "piano-tuning-salon",
    "interval": 8,
    "label": "🎹 Piano Tuning Salon"
  }
};
