// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "carpentry-bench-first-plane",
  "name": "🪚 Carpentry Bench First Plane",
  "desc": "First pass of the plane, shavings curling like ribbons. Slow deer, bones scarce, collect 11.",
  "family": "carpentry-bench-first-plane",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 11,
    "boneCount": 4,
    "dashCd": 1.8,
    "playerSpeed": 1,
    "deerSpeed": 0.86,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the carpentry-bench-first-plane arena while 6 deer defend the meadow and the special system below keeps changing the route. First pass of the plane, shavings curling like ribbons. Slow deer, bones scarce, collect 11.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D carpentry-bench-first-plane map geometry stands in the three.js meadow, with 4 bones on the field, dash cooldown 1.8 seconds and deer charge telegraph 0.9 seconds.",
    "special": "First pass of the plane, shavings curling like ribbons, and the herd is supervising from a safe distance. The great bench stands north with boards stacked ready, and shaving rings mark the spots where the curls land soft. Be in a shaving ring when the workshop bell sounds and the carpenter returns your dash, smelling of pine. Deer move slowly among the timber, bones are scarce, eleven to collect, and a clean first pass is worth more than a fast one."
  },
  "system": {
    "kind": "carpentry-bench-first-plane",
    "interval": 10,
    "label": "🪚 Carpentry Bench First Plane"
  }
};
