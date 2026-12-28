// New era handcrafted per-mode rules file (rewrite batch 47, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "fly-tying-cabin-porch",
  "name": "🎣 Fly Tying Cabin Porch",
  "desc": "The flies tied on the cabin porch are too pretty to fish with, so the herd collects them. Collect 14 bones while 6 deer charge past the hackle feather cape.",
  "family": "fly-tying-cabin-porch",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.19,
    "playerSpeed": 1.01,
    "deerSpeed": 0.93,
    "chargeEvery": 0.91,
    "chargeSpeed": 0.99,
    "telegraph": 0.93,
    "invuln": 2.1,
    "fog": [0xdfe8dd,7,32]
},
  "rules": {
  "objective": "Collect 14 bones in the fly-tying-cabin-porch arena while 6 deer defend the meadow and the special system below keeps changing the route. The flies tied on the cabin porch are too pretty to fish with, so the herd collects them. Collect 14 bones while 6 deer charge past the hackle feather cape.",
  "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D fly tying cabin porch: tying vice bench, hackle feather capes, thread spool rack and a porch rail over the creek. 6 bones on the field, dash cooldown 1.19 seconds and deer charge telegraph 0.93 seconds.",
  "special": "Hackle wrap: every seven seconds a gust lifts the hackle feathers and the herd charges after them, stand in a vice ring to pin the cape down, the feathers settle, your dash returns and the fly takes shape. Fourteen bones, six hearts, mind the gust.",
  "phases": [
    "gust lifting feathers",
    "cape pinned",
    "feathers settling"
],
  "props": [
    "tying vice",
    "hackle capes",
    "thread spools",
    "porch rail"
]
},
  "system": {
    "kind": "fly-tying-cabin-porch",
    "interval": 7,
    "label": "🎣 Fly Tying Cabin Porch"
  }
};
