// New era handcrafted per-mode rules file (rewrite batch 33, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cable-car-depot",
  "name": "🚠 Cable Car Depot",
  "desc": "The herd has claimed the cable car depot and the gondolas are now deer thrones. Every gondola sways on its cable like it is remembering the mountain. Collect 12 bones while 6 deer charge past the operator.",
  "family": "cable-car-depot",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 0.99,
    "deerSpeed": 0.94,
    "chargeEvery": 0.91,
    "chargeSpeed": 0.99,
    "telegraph": 0.91,
    "invuln": 2,
    "goldenChance": 0.3,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 12 bones in the cable-car-depot arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the cable car depot and the gondolas are now deer thrones. Every gondola sways on its cable like it is remembering the mountain. Collect 12 bones while 6 deer charge past the operator.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cable car depot: gondolas hanging from the haul cable, bullwheel housing, loading platform and spare grip clamps on the bench. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.91 seconds.",
    "special": "Bullwheel turn: every eight seconds the haul cable creeps and a gondola swings through the station, stand in a platform ring to check the grip and your dash returns. Twelve bones, seven hearts, golden bones worth 3 while the cabins sway.",
    "phases": [
      "cable creeping",
      "grip checked",
      "gondola away"
    ],
    "props": [
      "gondolas",
      "haul cable",
      "bullwheel",
      "loading platform"
    ]
  },
  "system": {
    "kind": "cable-car-depot",
    "interval": 8,
    "label": "🚠 Cable Car Depot"
  }
};
