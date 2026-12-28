// New era handcrafted per-mode rules file (rewrite batch 36, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bicycle-frame-workshop",
  "name": "🚲 Bicycle Frame Workshop",
  "desc": "The herd has claimed the bicycle frame workshop and the steel tube jig is now a deer throne. Collect 16 bones while 7 deer charge past the spoke tension meter.",
  "family": "bicycle-frame-workshop",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 1.05,
    "deerSpeed": 0.95,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.0,
    "telegraph": 0.95,
    "invuln": 2.0,
    "fog": [
      11057344,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 16 bones in the bicycle-frame-workshop arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the bicycle frame workshop and the steel tube jig is now a deer throne. Collect 16 bones while 7 deer charge past the spoke tension meter.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bicycle frame workshop in fog: a steel tube jig holding a half brazed frame, wheel rims leaning on the wall, a spoke tension meter on the bench and flux pots by the torch. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Spoke pluck: every seven seconds a wheel on the truing stand pings flat and one spoke wants a quarter turn, stand in a jig ring to pluck it true and your dash returns while the herd calms in the fog. Sixteen bones, seven hearts.",
    "phases": [
      "wheel pinging",
      "spoke turned",
      "rim true"
    ],
    "props": [
      "tube jig",
      "wheel rims",
      "tension meter",
      "flux pots"
    ]
  },
  "system": {
    "kind": "bicycle-frame-workshop",
    "interval": 7,
    "label": "🚲 Bicycle Frame Workshop"
  }
};
