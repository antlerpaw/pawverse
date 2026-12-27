// New era handcrafted per-mode rules file (rewrite batch 30, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "winter-observatory-dome",
  "name": "🔭 Winter Observatory Dome",
  "desc": "The herd has claimed the winter observatory dome and the frozen shutter is now a deer throne. Collect 12 bones while 5 deer charge past the meteor logbook.",
  "family": "winter-observatory-dome",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 0.95,
    "deerSpeed": 0.9,
    "chargeEvery": 0.85,
    "chargeSpeed": 0.95,
    "telegraph": 0.85,
    "invuln": 2,
    "goldenValue": 3,
    "goldenChance": 0,
    "fog": [10336456, 6, 32]
  },
  "rules": {
    "objective": "Collect 12 bones in the winter-observatory-dome arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the winter observatory dome and the frozen shutter is now a deer throne. Collect 12 bones while 5 deer charge past the meteor logbook.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D observatory dome: the great dome with its frozen shutter slit, telescope tube on the equatorial mount and the meteor logbook desk in the cold. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.85 seconds, fog rolling through the slit.",
    "special": "Log the meteor: every ten seconds a meteor streaks the shutter slit and the dome drive groans, stand in a desk ring to enter it in the logbook and your dash returns. Twelve bones, six hearts, and five deer charging past the frozen throne.",
    "phases": [
      "dome groaning",
      "meteor streaking",
      "logbook entered"
],
    "props": [
      "observatory dome",
      "telescope tube",
      "frozen shutter",
      "logbook desk"
]
  },
  "system": {
    "kind": "winter-observatory-dome",
    "interval": 10,
    "label": "🔭 Winter Observatory Dome"
  }
};
