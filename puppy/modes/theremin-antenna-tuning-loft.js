// New era handcrafted per-mode rules file (rewrite batch 48, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "theremin-antenna-tuning-loft",
  "name": "🎛️ Theremin Antenna Tuning Loft",
  "desc": "Nobody touches anything in the theremin loft, yet every note bends when the herd charges. Collect 12 bones while 5 deer charge past the pitch antenna rod.",
  "family": "theremin-antenna-tuning-loft",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.16,
    "playerSpeed": 1.01,
    "deerSpeed": 0.91,
    "chargeEvery": 0.93,
    "chargeSpeed": 0.97,
    "telegraph": 0.95,
    "invuln": 2.1,
    "goldenChance": 0.3,
    "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 12 bones in the theremin-antenna-tuning-loft arena while 5 deer defend the meadow and the special system below keeps changing the route. Nobody touches anything in the theremin loft, yet every note bends when the herd charges. Collect 12 bones while 5 deer charge past the pitch antenna rod.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D theremin antenna tuning loft: pitch antenna rods, volume loops, oscillator cabinets and a no-touching sign. 5 bones on the field, dash cooldown 1.16 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Null point: every nine seconds the herd bends every note sharp and the loft howls, stand in an antenna ring to find the null point, the pitch settles, your dash returns and the air goes still. Twelve bones, six hearts, mind the howl.",
    "phases": [
      "notes bending",
      "null point found",
      "pitch settling"
    ],
    "props": [
      "pitch rods",
      "volume loops",
      "oscillator cabinets",
      "no-touching sign"
    ]
  },
  "system": {
    "kind": "theremin-antenna-tuning-loft",
    "interval": 9,
    "label": "🎛️ Theremin Antenna Tuning Loft"
  }
};
