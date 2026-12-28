// New era handcrafted per-mode rules file (rewrite batch 40, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "harbor-crane-cab",
  "name": "🏗️ Harbor Crane Cab",
  "desc": "High above the harbor crane cab, the herd signals charges with total confidence and no qualifications. Collect 16 bones while 7 deer charge past the emergency stop cover.",
  "family": "harbor-crane-cab",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1.04,
    "deerSpeed": 0.97,
    "chargeEvery": 0.84,
    "chargeSpeed": 1.03,
    "telegraph": 0.88,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 16 bones in the harbor-crane-cab arena while 7 deer defend the meadow and the special system below keeps changing the route. High above the harbor crane cab, the herd signals charges with total confidence and no qualifications. Collect 16 bones while 7 deer charge past the emergency stop cover.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D harbor crane cab high over the quay: a lattice boom with a hanging spreader, stacked shipping containers in rust red and sea green, the operator cab with its glass floor and the emergency stop cover by the door. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Spreader swing: every eight seconds the suspended container starts to sway over the quay and its shadow sweeps the meadow, stand in a load ring to steady the spreader with both paws, the sway dies, your dash returns and the herd stops signalling charges like licensed crane operators. Sixteen bones, eight hearts, and the swinging shadow is a timer you can read from anywhere on the field.",
    "phases": [
      "spreader swaying",
      "load steadied",
      "quay calm"
    ],
    "props": [
      "emergency stop cover",
      "lattice boom",
      "shipping containers",
      "operator cab"
    ]
  },
  "system": {
    "kind": "harbor-crane-cab",
    "interval": 8,
    "label": "🏗️ Harbor Crane Cab"
  }
};
