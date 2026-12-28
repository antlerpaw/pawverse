// New era handcrafted per-mode rules file (rewrite batch 46, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "magnet-fishing-river-dock",
  "name": "🧲 Magnet Fishing River Dock",
  "desc": "The magnet fishing dock pulls up bicycles, keys and one very surprised herd. Collect 12 bones while 5 deer charge past the neodymium magnet puck.",
  "family": "magnet-fishing-river-dock",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.14,
    "playerSpeed": 1.02,
    "deerSpeed": 0.92,
    "chargeEvery": 0.92,
    "chargeSpeed": 0.98,
    "telegraph": 0.94,
    "invuln": 2.10
},
  "rules": {
  "objective": "Collect 12 bones in the magnet-fishing-river-dock arena while 5 deer defend the meadow and the special system below keeps changing the route. The magnet fishing dock pulls up bicycles, keys and one very surprised herd. Collect 12 bones while 5 deer charge past the neodymium magnet puck.",
  "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D magnet fishing river dock: a neodymium magnet puck on a rope, a pulled up bicycle, key buckets and dock planks over the river. 5 bones on the field, dash cooldown 1.14 seconds and deer charge telegraph 0.94 seconds.",
  "special": "Big pull surprise: every eight seconds the magnet puck surfaces with something huge and the herd charges to see it, stand in a bucket ring to unclip the find, the rope slackens, your dash returns and the river keeps its secrets. Twelve bones, six hearts, one surprised herd.",
  "phases": [
    "magnet surfacing",
    "find unclipped",
    "rope slack"
],
  "props": [
    "magnet puck",
    "bicycle",
    "key buckets",
    "dock planks"
]
},
  "system": {
    "kind": "magnet-fishing-river-dock",
    "interval": 8,
    "label": "🧲 Magnet Fishing River Dock"
  }
};
