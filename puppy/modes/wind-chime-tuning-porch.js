// New era handcrafted per-mode rules file (rewrite batch 51, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "wind-chime-tuning-porch",
  "name": "🎐 Wind Chime Tuning Porch",
  "desc": "Every wind chime on the tuning porch answers the herd in a different key. Collect 15 bones while 7 deer charge past the tuned tube set.",
  "family": "wind-chime-tuning-porch",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.1,
    "playerSpeed": 1.03,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.89,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 15 bones in the wind-chime-tuning-porch arena while 7 deer defend the meadow and the special system below keeps changing the route. Every wind chime on the tuning porch answers the herd in a different key. Collect 15 bones while 7 deer charge past the tuned tube set.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D wind chime tuning porch: tuned tube sets, porch beams, striker discs and cord spools. 7 bones on the field, dash cooldown 1.1 seconds and deer charge telegraph 0.89 seconds.",
    "special": "Chime tuned: every eight seconds a tube drifts flat on the porch, stand in a striker ring to file the tube to pitch, the chord rings true, your dash returns and the herd listens.",
    "phases": [
      "chime tuned",
      "chime tuned",
      "herd calmed"
    ],
    "props": [
      "tuned tube sets",
      "porch beams",
      "striker discs and cord spools"
    ]
  },
  "system": {
    "kind": "wind-chime-tuning-porch",
    "interval": 8,
    "label": "🎐 Wind Chime Tuning Porch"
  }
};
