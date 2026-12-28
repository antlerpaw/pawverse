// New era handcrafted per-mode rules file (rewrite batch 51, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "oil-lamp-wick-trimming-closet",
  "name": "🪔 Oil Lamp Wick Trimming Closet",
  "desc": "Trimmed wicks in the oil lamp closet burn steady while the herd rattles every chimney. Collect 15 bones while 7 deer charge past the flat wick roll.",
  "family": "oil-lamp-wick-trimming-closet",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.12,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.87,
    "chargeSpeed": 1.01,
    "telegraph": 0.9,
    "invuln": 2,
    "night": true
  },
  "rules": {
    "objective": "Collect 15 bones in the oil-lamp-wick-trimming-closet arena while 7 deer defend the meadow and the special system below keeps changing the route. Trimmed wicks in the oil lamp closet burn steady while the herd rattles every chimney. Collect 15 bones while 7 deer charge past the flat wick roll.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D oil lamp wick trimming closet: flat wick rolls, glass chimneys, brass lamps and trimming scissors. 7 bones on the field, dash cooldown 1.12 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Wick trimmed: every eight seconds a lamp flame smokes in the closet, stand in a chimney ring to trim the wick even, the flame steadies, your dash returns and the glass stops rattling.",
    "phases": [
      "wick trimmed",
      "wick trimmed",
      "herd calmed"
    ],
    "props": [
      "flat wick rolls",
      "glass chimneys",
      "brass lamps and trimming scissors"
    ]
  },
  "system": {
    "kind": "oil-lamp-wick-trimming-closet",
    "interval": 8,
    "label": "🪔 Oil Lamp Wick Trimming Closet"
  }
};
