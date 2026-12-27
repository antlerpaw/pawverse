// New era handcrafted per-mode rules file (rewrite batch 16, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cableway-station-snow",
  "name": "🚠 Cableway Station Snow",
  "desc": "Cables hum over the snowfield and cabins swing past. Survival, 6 deer to start, fog.",
  "family": "cableway-station-snow",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "fog": [
      14674160,
      6,
      34
    ],
    "survival": true,
    "goldenChance": 0.3
  },
  "rules": {
    "objective": "Collect bones in the cableway-station-snow arena while 6 deer defend the meadow and the special system below keeps changing the route. Cables hum over the snowfield and cabins swing past. Survival, 6 deer to start, fog.",
    "win": "There is no win screen here: survive the snowfield, keep collecting, and let the score and the clock argue about how well the shift went. The cabin buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cableway-station-snow map geometry stands in the three.js meadow: station hall with bullwheel and ticket window, two lattice towers carrying twin cables, red and teal cabins swinging over snow, snowdrift banks and platform edge rings. 6 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Fog swallows the top station and the cable hum is the only timetable. Six deer start the shift and another joins every thirty seconds, so the snowfield never empties. Every eleven seconds a cabin swings low along the diagonal cable shadow: stand in that moving shadow lane when the bell clangs and the operator returns your dash, calms the herd and the cabin body shields you. Miss the cabin and you wait in the fog with the whole herd listening.",
    "phases": [
      "boarding: sweep bones near the platform",
      "cabin shadow: stand on the diagonal lane",
      "whiteout: spend the shield crossing the herd"
    ],
    "props": [
      "station hall with bullwheel and ticket window",
      "two lattice towers carrying twin cables",
      "red and teal cabins swinging over snow",
      "snowdrift banks and platform edge rings"
    ]
  },
  "system": {
    "kind": "cableway-station-snow",
    "interval": 11,
    "label": "🚠 Cableway Station Snow"
  }
};
