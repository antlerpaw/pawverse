// New era handcrafted per-mode rules file (rewrite batch 37, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "narrow-gauge-engine-shed",
  "name": "🚂 Narrow Gauge Engine Shed",
  "desc": "A deer is asleep in the coal stage of the narrow gauge engine shed and the rest guard its nap. Collect 14 bones while 6 deer charge past the turntable lock bar.",
  "family": "narrow-gauge-engine-shed",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.25,
    "playerSpeed": 1,
    "deerSpeed": 0.92,
    "chargeEvery": 0.88,
    "chargeSpeed": 0.98,
    "telegraph": 0.88,
    "invuln": 2,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect 14 bones in the narrow-gauge-engine-shed arena while 6 deer defend the meadow and the special system below keeps changing the route. A deer is asleep in the coal stage of the narrow gauge engine shed and the rest guard its nap. Collect 14 bones while 6 deer charge past the turntable lock bar.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D narrow gauge engine shed: a little saddle tank loco over the inspection pit, a coal stage with shovels stuck in the heap, the turntable lock bar and oil cans lined up by size. 6 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Turntable lock: every nine seconds the turntable creeps a notch on its own and the lock bar must be dropped back into its socket before the loco rolls, stand in a lock ring to seat the bar and your dash returns while the herd calms and the intern keeps teleporting bones. Fourteen bones, six hearts.",
    "phases": [
      "turntable creeping",
      "lock bar seated",
      "loco asleep again"
    ],
    "props": [
      "saddle tank loco",
      "coal stage",
      "turntable lock bar",
      "oil can row"
    ]
  },
  "system": {
    "kind": "narrow-gauge-engine-shed",
    "interval": 9,
    "label": "🚂 Narrow Gauge Engine Shed"
  }
};
