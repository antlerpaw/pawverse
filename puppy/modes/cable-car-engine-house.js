// New era handcrafted per-mode rules file (rewrite batch 24, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cable-car-engine-house",
  "name": "⚙️ Cable Car Engine House",
  "desc": "Grease the bullwheel while deer ride the counterweight. Mirror controls, fog, collect 13, sturdy hearts.",
  "family": "cable-car-engine-house",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.45,
    "playerSpeed": 1,
    "deerSpeed": 0.94,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "mirror": true,
    "fog": [
      14276040,
      7,
      35
    ]
  },
  "rules": {
    "objective": "Collect bones in the cable-car-engine-house arena while 6 deer defend the meadow and the special system below keeps changing the route. Grease the bullwheel while deer ride the counterweight. Mirror controls, fog, collect 13, sturdy hearts.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cable car engine house in fog: great bullwheel, haul rope over guide sheaves, counterweight pit and grease bench. 5 bones on the field, dash cooldown 1.45 seconds and deer charge telegraph 0.9 seconds, mirrored controls, sturdy hearts.",
    "special": "Grease the bullwheel: every ten seconds the wheel slows for its grease nipple and the pit bell rings, stand in a pit ring to reach the bearing and your dash returns. Mirrored controls in the fog, thirteen bones, seven sturdy hearts.",
    "phases": [
      "wheel slowing",
      "grease nipple",
      "rope running true"
    ],
    "props": [
      "bullwheel",
      "guide sheaves",
      "counterweight pit",
      "grease bench"
    ]
  },
  "system": {
    "kind": "cable-car-engine-house",
    "interval": 10,
    "label": "⚙️ Cable Car Engine House"
  }
};
