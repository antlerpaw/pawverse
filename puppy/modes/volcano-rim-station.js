// New era handcrafted per-mode rules file (rewrite batch 29, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "volcano-rim-station",
  "name": "🌋 Volcano Rim Station",
  "desc": "Sulphur steam hides the path between the rim gauges and the crater station. Collect 15 bones in the dark while 7 deer charge along the ash track.",
  "family": "volcano-rim-station",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 6,
    "dashCd": 1.3,
    "playerSpeed": 1.05,
    "deerSpeed": 1.0,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.05,
    "telegraph": 0.85,
    "invuln": 2.0,
    "goldenValue": 3,
    "goldenChance": 0,
    "night": true
  },
  "rules": {
    "objective": "Collect 15 bones in the volcano-rim-station arena while 7 deer defend the meadow and the special system below keeps changing the route. Sulphur steam hides the path between the rim gauges and the crater station. Collect 15 bones in the dark while 7 deer charge along the ash track.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D volcano rim: sulphur steam vents, rim gauge posts, the crater station hut and an ash track in the dark. 6 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.85 seconds, night.",
    "special": "Read the rim gauge: every ten seconds a steam vent sighs and the gauge needle jumps, stand in a gauge ring to log the crater and your dash returns. Fifteen bones in the dark, seven deer on the ash track.",
    "phases": [
      "vent sighing",
      "needle jumping",
      "crater logged"
    ],
    "props": [
      "steam vents",
      "gauge posts",
      "station hut",
      "ash track"
    ]
  },
  "system": {
    "kind": "volcano-rim-station",
    "interval": 10,
    "label": "🌋 Volcano Rim Station"
  }
};
