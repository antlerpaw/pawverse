// New era handcrafted per-mode rules file (rewrite batch 49, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "gyrocompass-calibration-bench",
  "name": "🧭 Gyrocompass Calibration Bench",
  "desc": "The gyrocompass bench points true north no matter how loudly the herd spins. Collect 13 bones while 5 deer charge past the spinning rotor housing.",
  "family": "gyrocompass-calibration-bench",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.22,
    "playerSpeed": 0.99,
    "deerSpeed": 0.9,
    "chargeEvery": 0.95,
    "chargeSpeed": 0.96,
    "telegraph": 1,
    "invuln": 2.2
  },
  "rules": {
    "objective": "Collect 13 bones in the gyrocompass-calibration-bench arena while 5 deer defend the meadow and the special system below keeps changing the route. The gyrocompass bench points true north no matter how loudly the herd spins. Collect 13 bones while 5 deer charge past the spinning rotor housing.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D gyrocompass calibration bench: spinning rotor housings, a repeater compass card, latitude dials and a gimbal stand. 6 bones on the field, dash cooldown 1.22 seconds and deer charge telegraph 1 seconds.",
    "special": "North held: every eight seconds the herd spins the bench and the card swings wild, stand in a gimbal ring to settle the rotor, the repeater steadies, your dash returns and true north points again.",
    "phases": [
      "card swinging",
      "north held",
      "rotor settling"
    ],
    "props": [
      "rotor housings",
      "repeater card",
      "latitude dials",
      "gimbal stand"
    ]
  },
  "system": {
    "kind": "gyrocompass-calibration-bench",
    "interval": 8,
    "label": "🧭 Gyrocompass Calibration Bench"
  }
};
