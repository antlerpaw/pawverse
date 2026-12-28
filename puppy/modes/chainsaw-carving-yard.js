// New era handcrafted per-mode rules file (rewrite batch 47, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "chainsaw-carving-yard",
  "name": "🪵 Chainsaw Carving Yard",
  "desc": "Every wooden bear in the chainsaw carving yard looks like it is judging the herd. Collect 14 bones while 6 deer charge past the carving bar oil can.",
  "family": "chainsaw-carving-yard",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.20,
    "playerSpeed": 1.00,
    "deerSpeed": 0.94,
    "chargeEvery": 0.90,
    "chargeSpeed": 1.00,
    "telegraph": 0.92,
    "invuln": 2.1,
    "goldenChance": 0.30,
    "goldenValue": 2
},
  "rules": {
  "objective": "Collect 14 bones in the chainsaw-carving-yard arena while 6 deer defend the meadow and the special system below keeps changing the route. Every wooden bear in the chainsaw carving yard looks like it is judging the herd. Collect 14 bones while 6 deer charge past the carving bar oil can.",
  "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D chainsaw carving yard: carving logs, wooden bears in progress, a bar oil bench and sawdust drifts. 6 bones on the field, dash cooldown 1.20 seconds and deer charge telegraph 0.92 seconds.",
  "special": "Bear reveal: every eight seconds the saw roars and sawdust blinds the yard while the herd charges through it, stand in a log ring to kill the saw, the dust settles, your dash returns and another bear emerges. Fourteen bones, six hearts, mind the sawdust.",
  "phases": [
    "saw roaring",
    "saw killed",
    "dust settling"
],
  "props": [
    "carving logs",
    "wooden bears",
    "oil bench",
    "sawdust drifts"
]
},
  "system": {
    "kind": "chainsaw-carving-yard",
    "interval": 8,
    "label": "🪵 Chainsaw Carving Yard"
  }
};
