// New era handcrafted per-mode rules file (rewrite batch 46, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "hydrothermal-vent-observatory",
  "name": "🌋 Hydrothermal Vent Observatory",
  "desc": "Two kilometres down, the hydrothermal vent observatory herd charges through black smoker plumes. Collect 17 bones while 8 deer charge past the vent temperature probe.",
  "family": "hydrothermal-vent-observatory",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 8,
    "dashCd": 1.15,
    "playerSpeed": 1.04,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.90,
    "invuln": 2.10,
    "night": true,
    "fog": [0x10202c,5,26]
},
  "rules": {
  "objective": "Collect 17 bones in the hydrothermal-vent-observatory arena while 8 deer defend the meadow and the special system below keeps changing the route. Two kilometres down, the hydrothermal vent observatory herd charges through black smoker plumes. Collect 17 bones while 8 deer charge past the vent temperature probe.",
  "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D hydrothermal vent observatory: black smoker chimneys, a temperature probe arm, tube worm clusters and a submersible viewport. 8 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.90 seconds.",
  "special": "Black smoker surge: every nine seconds the vent plume boils black and the herd charges through the murk, stand in a probe ring to read the temperature, the plume thins, your dash returns and the tube worms wave on. Seventeen bones, eight hearts, two kilometres down.",
  "phases": [
    "plume boiling",
    "probe read",
    "plume thinning"
],
  "props": [
    "smoker chimneys",
    "probe arm",
    "tube worms",
    "viewport"
]
},
  "system": {
    "kind": "hydrothermal-vent-observatory",
    "interval": 9,
    "label": "🌋 Hydrothermal Vent Observatory"
  }
};
