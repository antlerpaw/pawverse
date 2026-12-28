// New era handcrafted per-mode rules file (rewrite batch 44, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pearl-oyster-farm-raft",
  "name": "🦪 Pearl Oyster Farm Raft",
  "desc": "Every oyster on the pearl oyster farm raft hides a bone instead of a pearl, and the herd knows it. Collect 12 bones while 5 deer charge past the oyster basket winch.",
  "family": "pearl-oyster-farm-raft",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 0.99,
    "deerSpeed": 0.91,
    "chargeEvery": 0.93,
    "chargeSpeed": 0.97,
    "telegraph": 0.95,
    "invuln": 2.1,
    "goldenChance": 0.3,
    "goldenValue": 2
},
  "rules": {
  "objective": "Collect 12 bones in the pearl-oyster-farm-raft arena while 5 deer defend the meadow and the special system below keeps changing the route. Every oyster on the pearl oyster farm raft hides a bone instead of a pearl, and the herd knows it. Collect 12 bones while 5 deer charge past the oyster basket winch.",
  "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D pearl oyster farm raft: a floating raft of oyster basket lines, blue barrel floats, a basket winch and a sorting table of shells. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.95 seconds.",
  "special": "Basket winch haul: every nine seconds the winch hauls a basket line up dripping and the herd charges the splash, stand in a float ring to lower the baskets gently, the raft settles level, your dash returns and the oysters close on their secrets. Twelve bones, six hearts, golden bones worth two among the shells.",
  "phases": [
    "winch hauling",
    "baskets lowered",
    "raft level"
  ],
  "props": [
    "oyster lines",
    "barrel floats",
    "basket winch",
    "sorting table"
  ]
},
  "system": {
    "kind": "pearl-oyster-farm-raft",
    "interval": 9,
    "label": "🦪 Pearl Oyster Farm Raft"
  }
};
