// New era handcrafted per-mode rules file (rewrite batch 36, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "alpine-weather-observatory",
  "name": "🏔️ Alpine Weather Observatory",
  "desc": "Wind readings mean nothing to the herd, which has claimed the alpine weather observatory and turned the anemometer mast into a lookout. Collect 12 bones while 5 deer charge past the rime ice ladder.",
  "family": "alpine-weather-observatory",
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
    "invuln": 2.0,
    "fog": [
      13161692,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 12 bones in the alpine-weather-observatory arena while 5 deer defend the meadow and the special system below keeps changing the route. Wind readings mean nothing to the herd, which has claimed the alpine weather observatory and turned the anemometer mast into a lookout. Collect 12 bones while 5 deer charge past the rime ice ladder.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D alpine weather observatory in fog: an anemometer mast with spinning cups, a rime iced ladder, a Stevenson screen and barograph drums behind glass. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Gust log: every eight seconds a gust slams the mast and the cups scream past the reading the logbook wants, stand in a mast ring to note the peak gust and your dash returns while the herd calms in the fog. Twelve bones, six hearts.",
    "phases": [
      "gust rising",
      "peak noted",
      "logbook signed"
    ],
    "props": [
      "anemometer mast",
      "rime ice ladder",
      "Stevenson screen",
      "barograph drums"
    ]
  },
  "system": {
    "kind": "alpine-weather-observatory",
    "interval": 8,
    "label": "🏔️ Alpine Weather Observatory"
  }
};
