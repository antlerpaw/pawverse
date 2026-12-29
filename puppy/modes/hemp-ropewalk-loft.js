// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "hemp-ropewalk-loft",
  "name": "🧵 Hemp Ropewalk Loft",
  "desc": "Hemp yarn runs the whole ropewalk loft and the herd tangles every guide post. Collect 14 bones while 6 deer charge past the hemp fibre bale.",
  "family": "hemp-ropewalk-loft",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.17,
    "playerSpeed": 1,
    "deerSpeed": 0.94,
    "chargeEvery": 0.91,
    "chargeSpeed": 1,
    "telegraph": 0.93,
    "invuln": 2.1,
    "goldenChance": 0.3,
    "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 14 bones in the hemp-ropewalk-loft arena while 6 deer defend the meadow and the special system below keeps changing the route. Hemp yarn runs the whole ropewalk loft and the herd tangles every guide post. Collect 14 bones while 6 deer charge past the hemp fibre bale.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D hemp ropewalk loft: hemp fibre bales, guide post row, twisting hook frame. 6 bones on the field, dash cooldown 1.17 seconds and deer charge telegraph 0.93 seconds.",
    "special": "Yarn twisted: every eight seconds the hemp yarns on the ropewalk slacken and the lay opens, stand in a guide ring to walk the top back and twist the strands closed before the rope kinks, your dash returns and the herd untangles itself.",
    "phases": [
      "yarn twisted",
      "yarn twisted",
      "herd calmed"
    ],
    "props": [
      "hemp fibre bales",
      "guide post row",
      "twisting hook frame"
    ]
  },
  "system": {
    "kind": "hemp-ropewalk-loft",
    "interval": 8,
    "label": "🧵 Hemp Ropewalk Loft"
  }
};
