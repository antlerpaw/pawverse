// New era handcrafted per-mode rules file (rewrite batch 52, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "reed-organ-tuning-room",
  "name": "🎹 Reed Organ Tuning Room",
  "desc": "Every brass reed in the tuning room wheezes when antlers pump the bellows. Collect 12 bones while 5 deer charge past the brass reed tongue.",
  "family": "reed-organ-tuning-room",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.11,
    "playerSpeed": 1.02,
    "deerSpeed": 0.92,
    "chargeEvery": 0.93,
    "chargeSpeed": 0.98,
    "telegraph": 0.95,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 12 bones in the reed-organ-tuning-room arena while 5 deer defend the meadow and the special system below keeps changing the route. Every brass reed in the tuning room wheezes when antlers pump the bellows. Collect 12 bones while 5 deer charge past the brass reed tongue.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D reed organ tuning room: brass reed tongues, bellows pedals, stop knob rows. 5 bones on the field, dash cooldown 1.11 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Reed tuned: every eight seconds a brass reed tongue sags flat in the tuning room, stand in a bellows ring to pump air and file the tongue back to pitch until the chord wheezes true, your dash returns and the herd hums.",
    "phases": [
      "reed tuned",
      "reed tuned",
      "herd calmed"
    ],
    "props": [
      "brass reed tongues",
      "bellows pedals",
      "stop knob rows"
    ]
  },
  "system": {
    "kind": "reed-organ-tuning-room",
    "interval": 8,
    "label": "🎹 Reed Organ Tuning Room"
  }
};
