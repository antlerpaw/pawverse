// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "charcoal-kiln-watch-camp",
  "name": "🔥 Charcoal Kiln Watch Camp",
  "desc": "The charcoal kiln smoulders all night and the herd circles the smoke like it owes them money. Collect 13 bones while 5 deer charge past the earth kiln mound.",
  "family": "charcoal-kiln-watch-camp",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 0.99,
    "deerSpeed": 0.9,
    "chargeEvery": 0.96,
    "chargeSpeed": 0.96,
    "telegraph": 1,
    "invuln": 2.2,
    "night": true
  },
  "rules": {
    "objective": "Collect 13 bones in the charcoal-kiln-watch-camp arena while 5 deer defend the meadow and the special system below keeps changing the route. The charcoal kiln smoulders all night and the herd circles the smoke like it owes them money. Collect 13 bones while 5 deer charge past the earth kiln mound.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D charcoal kiln watch camp: earth kiln mound, smoke vent pipes, cordwood stack. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 1 seconds.",
    "special": "Kiln watched: every eight seconds the earth kiln breathes smoke through its vents and the mound slumps, stand in a vent ring to tamp the turf seal back down before air rushes in and sets the whole charge ablaze, your dash returns and the herd coughs itself calm.",
    "phases": [
      "kiln watched",
      "kiln watched",
      "herd calmed"
    ],
    "props": [
      "earth kiln mound",
      "smoke vent pipes",
      "cordwood stack"
    ]
  },
  "system": {
    "kind": "charcoal-kiln-watch-camp",
    "interval": 8,
    "label": "🔥 Charcoal Kiln Watch Camp"
  }
};
