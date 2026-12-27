// New era handcrafted per-mode rules file (rewrite batch 18, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "charcoal-kiln-watch",
  "name": "⚫ Charcoal Kiln Watch",
  "desc": "Watch the kiln smoke all night; white means good, blue means run. Night, fog, collect 12.",
  "family": "charcoal-kiln-watch",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 0.9,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "fog": [
      2236968,
      6,
      30
    ],
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the charcoal-kiln-watch arena while 6 deer defend the meadow and the special system below keeps changing the route. Watch the kiln smoke all night; white means good, blue means run. Night, fog, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D charcoal kiln yard with earth mounds, smoke columns, log stacks and fog stands in the three.js meadow. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A charcoal kiln burns wood without air under an earth mound and the smoke tells the story: white steam first, then thin blue when the burn is right, flame if air leaks in. Every ten seconds the kiln watcher reads the smoke: stand in a mound ring in the fog and your dash returns while the herd settles. Wander chasing bones through the log stacks and six slow deer close in through the murk. Twelve bones, night watch, read the smoke.",
    "phases": [
      "seal: earth over the mound",
      "smoke: white then blue",
      "watch: rings in the fog"
    ],
    "props": [
      "earth charcoal kiln mounds",
      "smoke columns over vents",
      "stacked cordwood logs",
      "mound rings in fog"
    ]
  },
  "system": {
    "kind": "charcoal-kiln-watch",
    "interval": 10,
    "label": "⚫ Charcoal Kiln Watch"
  }
};
