// New era handcrafted per-mode rules file (rewrite batch 29, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "kelp-farm-harvest",
  "name": "🌿 Kelp Farm Harvest",
  "desc": "Long kelp lines sway under the harvest boat as gulls argue overhead. Collect 14 bones through the sea mist before they expire after 11 seconds.",
  "family": "kelp-farm-harvest",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 1.05,
    "deerSpeed": 0.95,
    "chargeEvery": 0.9,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2.0,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 11,
    "fog": [
      10797748,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 14 bones in the kelp-farm-harvest arena while 6 deer defend the meadow and the special system below keeps changing the route. Long kelp lines sway under the harvest boat as gulls argue overhead. Collect 14 bones through the sea mist before they expire after 11 seconds.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D kelp farm: long line buoys in rows, swaying kelp curtains, the harvest boat and gull posts in sea mist. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds, bones expire after 11 seconds, fog.",
    "special": "Haul the line: every ten seconds the winch turns and a kelp line rises dripping from the mist, stand in a buoy ring to log the harvest and your dash returns. Fourteen bones through fog, each gone after eleven seconds.",
    "phases": [
      "winch turning",
      "line rising",
      "harvest logged"
    ],
    "props": [
      "line buoys",
      "kelp curtains",
      "harvest boat",
      "gull posts"
    ]
  },
  "system": {
    "kind": "kelp-farm-harvest",
    "interval": 10,
    "label": "🌿 Kelp Farm Harvest"
  }
};
