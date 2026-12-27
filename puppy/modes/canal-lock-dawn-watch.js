// New era handcrafted per-mode rules file (rewrite batch 24, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "canal-lock-dawn-watch",
  "name": "🌅 Canal Lock Dawn Watch",
  "desc": "Open the paddles before the first narrowboat and keep the herd off the balance beams. Fog, slow charges, collect 12.",
  "family": "canal-lock-dawn-watch",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1.15,
    "chargeSpeed": 1,
    "telegraph": 1.1,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "fog": [
      14674156,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect bones in the canal-lock-dawn-watch arena while 6 deer defend the meadow and the special system below keeps changing the route. Open the paddles before the first narrowboat and keep the herd off the balance beams. Fog, slow charges, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D canal lock at dawn in fog: lock chamber walls, balance beams over the gates, paddle gear and the keeper cottage. 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 1.1 seconds, slow charges.",
    "special": "Open the paddles: every ten seconds the chamber fills and the gates sigh on their beams, stand in a beam ring to wind the paddle gear and your dash returns with the water. Slow charges in the fog, twelve bones before the first narrowboat.",
    "phases": [
      "paddles winding",
      "chamber filling",
      "gates opening"
    ],
    "props": [
      "lock chamber",
      "balance beams",
      "paddle gear",
      "keeper cottage"
    ]
  },
  "system": {
    "kind": "canal-lock-dawn-watch",
    "interval": 10,
    "label": "🌅 Canal Lock Dawn Watch"
  }
};
