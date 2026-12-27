// New era handcrafted per-mode rules file (rewrite batch 25, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "watermill-sluice-gate",
  "name": "💧 Watermill Sluice Gate",
  "desc": "Raise the sluice, wake the wheel, and keep hooves out of the leat. Mirror controls, collect 13, sturdy hearts.",
  "family": "watermill-sluice-gate",
  "params": {
    "deer": 6,
    "hearts": 8,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 0.92,
    "chargeEvery": 0.95,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "mirror": true
  },
  "rules": {
    "objective": "Collect bones in the watermill-sluice-gate arena while 6 deer defend the meadow and the special system below keeps changing the route. Raise the sluice, wake the wheel, and keep hooves out of the leat. Mirror controls, collect 13, sturdy hearts.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D watermill leat: sluice gate with winding gear, great waterwheel, millpond bank and sacks on the loading stage. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds, mirrored controls, sturdy hearts.",
    "special": "Raise the sluice: every ten seconds the gate creaks and water spills to the wheel, stand in a leat ring to wind the gear and your dash returns with the current. Mirrored controls, thirteen bones, eight sturdy hearts.",
    "phases": [
      "gate creaking",
      "water spilling",
      "wheel awake"
    ],
    "props": [
      "sluice gate",
      "waterwheel",
      "millpond bank",
      "loading stage"
    ]
  },
  "system": {
    "kind": "watermill-sluice-gate",
    "interval": 10,
    "label": "💧 Watermill Sluice Gate"
  }
};
