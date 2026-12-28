// New era handcrafted per-mode rules file (rewrite batch 39, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "gondola-maintenance-depot",
  "name": "🚠 Gondola Maintenance Depot",
  "desc": "A deer is sitting in every cabin at the gondola maintenance depot, waiting for a ride that never comes. Collect 13 bones while 6 deer charge past the sheave wheel stand.",
  "family": "gondola-maintenance-depot",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 1.02,
    "deerSpeed": 0.94,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.92,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 13 bones in the gondola-maintenance-depot arena while 6 deer defend the meadow and the special system below keeps changing the route. A deer is sitting in every cabin at the gondola maintenance depot, waiting for a ride that never comes. Collect 13 bones while 6 deer charge past the sheave wheel stand.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D gondola maintenance depot under a steel roof: cabins parked on the rail loop, a sheave wheel stand with grease-black spokes, cable spools and a tool bench under inspection lamps. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Cabin shunt: every nine seconds the depot drive clunks and the parked cabins roll one bay along the loop, stand in a platform ring to throw the shunt lever and the line parks clear, your dash returns and the herd settles back into its seats and calms. Thirteen bones, six hearts, and the rolling cabins are a timer you can read by which bay faces the door.",
    "phases": [
      "drive clunking",
      "cabins shunted",
      "line parked"
    ],
    "props": [
      "sheave wheel stand",
      "parked cabins",
      "cable spools",
      "inspection lamps"
    ]
  },
  "system": {
    "kind": "gondola-maintenance-depot",
    "interval": 9,
    "label": "🚠 Gondola Maintenance Depot"
  }
};
