// New era handcrafted per-mode rules file (rewrite batch 31, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-ferry-dawn-crossing",
  "name": "⛴️ Dawn Ice Ferry Crossing",
  "desc": "The herd has claimed the ice ferry crossing and the broken ice lane is now a deer throne. Collect 14 bones while 7 deer charge past the stern wake.",
  "family": "ice-ferry-dawn-crossing",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 14,
    "boneCount": 7,
    "dashCd": 1.3,
    "playerSpeed": 1.05,
    "deerSpeed": 1.0,
    "chargeEvery": 0.95,
    "chargeSpeed": 1.05,
    "telegraph": 0.95,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect 14 bones in the ice-ferry-dawn-crossing arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the ice ferry crossing and the broken ice lane is now a deer throne. Collect 14 bones while 7 deer charge past the stern wake.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ice ferry: a flat ferry hull in a broken ice lane, stern wake foam, channel marker poles and dawn light on the floes. 7 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.95 seconds, bones expiring after 11 seconds.",
    "special": "Mind the lane: every ten seconds the ferry horn sounds and the ice groans, stand in a marker ring to check the channel and your dash returns. Fourteen bones, eight hearts, and every bone gone after eleven seconds on the ice.",
    "phases": [
      "ice groaning",
      "horn sounding",
      "channel checked"
    ],
    "props": [
      "ferry hull",
      "broken ice lane",
      "stern wake",
      "marker poles"
    ]
  },
  "system": {
    "kind": "ice-ferry-dawn-crossing",
    "interval": 10,
    "label": "⛴️ Dawn Ice Ferry Crossing"
  }
};
