// New era handcrafted per-mode rules file (rewrite batch 15, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tide-mill-grind",
  "name": "🌊 Tide Mill Grind",
  "desc": "The wheel only turns while the tide runs out. Fast charges, bones everywhere, collect 15.",
  "family": "tide-mill-grind",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.8,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the tide-mill-grind arena while 6 deer defend the meadow and the special system below keeps changing the route. The wheel only turns while the tide runs out. Fast charges, bones everywhere, collect 15.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tide-mill-grind map geometry stands in the three.js meadow: great waterwheel with eight paddles, mill house with flour sacks, sluice gates over the millrace, blue millrace channel down the meadow. 7 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The tide mill only grinds while the tide runs out, and the herd charges fast on the wet stones. Seven bones are always on the field and fifteen wins. Every seven seconds the sluice bell sounds: stand in the blue millrace channel when it rings and the turning wheel returns your dash and settles the herd into grazing. Miss the channel and you are just flour dust on the wrong side of a charge.",
    "phases": [
      "ebb: work the channel for dash returns",
      "grind: sweep the seven field bones",
      "flood: dodge fast charges off the stones"
    ],
    "props": [
      "great waterwheel with eight paddles",
      "mill house with flour sacks",
      "sluice gates over the millrace",
      "blue millrace channel down the meadow"
    ]
  },
  "system": {
    "kind": "tide-mill-grind",
    "interval": 7,
    "label": "🌊 Tide Mill Grind"
  }
};
