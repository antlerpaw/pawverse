// New era handcrafted per-mode rules file (rewrite batch 37, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "radio-telescope-control-room",
  "name": "🔭 Radio Telescope Control Room",
  "desc": "The herd is listening for signals in the radio telescope control room, mostly snack related. Collect 14 bones while 6 deer charge past the pulsar timing clock.",
  "family": "radio-telescope-control-room",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.1,
    "playerSpeed": 1.05,
    "deerSpeed": 0.9,
    "chargeEvery": 0.95,
    "chargeSpeed": 0.95,
    "telegraph": 1,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 14 bones in the radio-telescope-control-room arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd is listening for signals in the radio telescope control room, mostly snack related. Collect 14 bones while 6 deer charge past the pulsar timing clock.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D radio telescope control room: a wall of receiver racks with blinking lamps, the pulsar timing clock counting in red digits, a dish model on the desk and chart recorders drawing wavy lines. 6 bones on the field, dash cooldown 1.1 seconds and deer charge telegraph 1.0 seconds.",
    "special": "Pulsar fold: every eight seconds a fresh pulse train arrives and the timing solution needs folding before the phase wraps, stand in a rack ring to fold the profile flat and your dash returns while the herd calms. Fourteen bones, seven hearts.",
    "phases": [
      "pulse arriving",
      "profile folded",
      "clock locked"
    ],
    "props": [
      "receiver racks",
      "pulsar timing clock",
      "dish model",
      "chart recorders"
    ]
  },
  "system": {
    "kind": "radio-telescope-control-room",
    "interval": 8,
    "label": "🔭 Radio Telescope Control Room"
  }
};
