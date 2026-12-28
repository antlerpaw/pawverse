// New era handcrafted per-mode rules file (rewrite batch 50, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "viola-da-gamba-string-bench",
  "name": "🎻 Viola da Gamba String Bench",
  "desc": "Gut strings on the viola da gamba bench hum whenever antlers brush the bridge blanks. Collect 12 bones while 5 deer charge past the gut string coil.",
  "family": "viola-da-gamba-string-bench",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.12,
    "playerSpeed": 1.02,
    "deerSpeed": 0.92,
    "chargeEvery": 0.92,
    "chargeSpeed": 0.98,
    "telegraph": 0.94,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 12 bones in the viola-da-gamba-string-bench arena while 5 deer defend the meadow and the special system below keeps changing the route. Gut strings on the viola da gamba bench hum whenever antlers brush the bridge blanks. Collect 12 bones while 5 deer charge past the gut string coil.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D viola da gamba string bench: fretted necks, bridge blanks, gut string coils and a carved scroll. 5 bones on the field, dash cooldown 1.12 seconds and deer charge telegraph 0.94 seconds.",
    "special": "String tuned: every eight seconds gut strings hum flat whenever antlers brush the bridge, stand in a bridge ring to tune the string true, the gamba sings low, your dash returns and the bench settles.",
    "phases": [
      "gut humming",
      "string tuned",
      "gamba singing"
    ],
    "props": [
      "fretted necks",
      "bridge blanks",
      "gut string coils",
      "carved scroll"
    ]
  },
  "system": {
    "kind": "viola-da-gamba-string-bench",
    "interval": 8,
    "label": "🎻 Viola da Gamba String Bench"
  }
};
