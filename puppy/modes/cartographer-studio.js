// New era handcrafted per-mode rules file (rewrite batch 35, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cartographer-studio",
  "name": "🧭 Cartographer Studio",
  "desc": "The herd has claimed the cartographer studio and the compass rose draft is now a deer throne. Collect 12 bones while 7 deer charge past the parchment roll shelf.",
  "family": "cartographer-studio",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.25,
    "playerSpeed": 1.05,
    "deerSpeed": 0.9,
    "chargeEvery": 0.9,
    "chargeSpeed": 0.95,
    "telegraph": 0.95,
    "invuln": 2.1,
    "deerScale": 0.9
  },
  "rules": {
    "objective": "Collect 12 bones in the cartographer-studio arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the cartographer studio and the compass rose draft is now a deer throne. Collect 12 bones while 7 deer charge past the parchment roll shelf.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cartographer studio: a drafting table with a compass rose, parchment roll shelves, ink pots and a globe by the window, deer shrunk small. 5 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Compass rose: every eight seconds the draft compass rose needs its next point inked, stand in a shelf ring to ink the point and your dash returns while the herd calms. Twelve bones, six hearts, deer at nine tenths scale.",
    "phases": [
      "coast drafted",
      "point inked",
      "rose complete"
    ],
    "props": [
      "drafting table",
      "compass rose",
      "parchment rolls",
      "globe"
    ]
  },
  "system": {
    "kind": "cartographer-studio",
    "interval": 8,
    "label": "🧭 Cartographer Studio"
  }
};
