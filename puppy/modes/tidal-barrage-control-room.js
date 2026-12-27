// New era handcrafted per-mode rules file (rewrite batch 28, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tidal-barrage-control-room",
  "name": "🌊 Tidal Barrage Control Room",
  "desc": "The barrage gauges climb with the tide while the herd inspects the turbine hall. Collect 14 bones through the fog while 6 deer charge between the sluice gates.",
  "family": "tidal-barrage-control-room",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.9,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "fog": [
      9417920,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 14 bones in the tidal-barrage-control-room arena while 6 deer defend the meadow and the special system below keeps changing the route. The barrage gauges climb with the tide while the herd inspects the turbine hall. Collect 14 bones through the fog while 6 deer charge between the sluice gates.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tidal barrage: sluice gate piers, turbine hall, climbing tide gauges and a control room gantry. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds, fog.",
    "special": "Read the gauge: every ten seconds the tide gauge climbs and the sluice bells ring, stand in a gauge ring to log the head and your dash returns. Fourteen bones through fog between the gates.",
    "phases": [
      "gauge climbing",
      "sluice bells",
      "head logged"
    ],
    "props": [
      "sluice piers",
      "turbine hall",
      "tide gauges",
      "control gantry"
    ]
  },
  "system": {
    "kind": "tidal-barrage-control-room",
    "interval": 10,
    "label": "🌊 Tidal Barrage Control Room"
  }
};
