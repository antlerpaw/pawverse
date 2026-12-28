// New era handcrafted per-mode rules file (rewrite batch 38, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "clock-tower-gear-loft",
  "name": "🕰️ Clock Tower Gear Loft",
  "desc": "At midnight the clock tower gear loft herd charges on the chime, every single time. Collect endless bones while 9 deer charge past the escapement wheel.",
  "family": "clock-tower-gear-loft",
  "params": {
    "deer": 9,
    "hearts": 9,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.1,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.84,
    "chargeSpeed": 1.06,
    "telegraph": 0.95,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the clock-tower-gear-loft arena while 9 deer defend the meadow and the special system below keeps changing the route. At midnight the clock tower gear loft herd charges on the chime, every single time. Collect endless bones while 9 deer charge past the escapement wheel.",
    "win": "Survive and keep collecting before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D clock tower gear loft: the great escapement wheel rocking over its pallets, brass gear trains climbing to the dial shaft, hanging weights in their stone shaft and a pendulum pit behind iron rails. 8 bones on the field, endless survival, dash cooldown 1.1 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Escapement beat: every six seconds the pendulum reaches the end of its swing and the pallets need a nudge of oil before the tick turns harsh, stand in a rail ring to oil the pallet faces on the beat and your dash returns while the herd charges in time with the chime and then calms. Endless bones, nine hearts, and another deer joins every thirty seconds as the tower keeps striking.",
    "phases": [
      "pendulum swinging",
      "pallets oiled",
      "tick true"
    ],
    "props": [
      "escapement wheel",
      "brass gear train",
      "hanging weights",
      "pendulum pit"
    ]
  },
  "system": {
    "kind": "clock-tower-gear-loft",
    "interval": 6,
    "label": "🕰️ Clock Tower Gear Loft"
  }
};
