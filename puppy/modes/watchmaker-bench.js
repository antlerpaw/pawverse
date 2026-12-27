// New era handcrafted per-mode rules file (rewrite batch 31, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "watchmaker-bench",
  "name": "🕰️ Watchmaker Bench",
  "desc": "The herd has claimed the watchmaker bench and the mainspring barrel is now a deer throne. Collect 16 bones while 5 deer charge past the gear train.",
  "family": "watchmaker-bench",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 6,
    "dashCd": 1.4,
    "playerSpeed": 0.95,
    "deerSpeed": 0.95,
    "chargeEvery": 1.05,
    "chargeSpeed": 1.0,
    "telegraph": 0.85,
    "invuln": 2.4,
    "goldenValue": 3,
    "goldenChance": 0,
    "mirror": true
  },
  "rules": {
    "objective": "Collect 16 bones in the watchmaker-bench arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the watchmaker bench and the mainspring barrel is now a deer throne. Collect 16 bones while 5 deer charge past the gear train.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D watchmaker bench: a huge mainspring barrel, gear train wheels, tweezers and a loupe lamp over the bench, controls mirrored. 6 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Time the beat: every ten seconds the balance wheel swings and the lamp hums, stand in a gear ring to check the rate and your dash returns. Sixteen bones, seven hearts, and mirrored controls over the gear train.",
    "phases": [
      "balance swinging",
      "lamp humming",
      "rate checked"
    ],
    "props": [
      "mainspring barrel",
      "gear train",
      "tweezers",
      "loupe lamp"
    ]
  },
  "system": {
    "kind": "watchmaker-bench",
    "interval": 10,
    "label": "🕰️ Watchmaker Bench"
  }
};
