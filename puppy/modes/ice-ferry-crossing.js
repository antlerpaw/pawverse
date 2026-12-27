// New era handcrafted per-mode rules file (rewrite batch 20, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-ferry-crossing",
  "name": "⛴️ Ice Ferry Crossing",
  "desc": "The ferry is frozen in, so the crossing is a sled, a rope and optimism. Charge speed up, collect 13 across the ice.",
  "family": "ice-ferry-crossing",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.25,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the ice-ferry-crossing arena while 6 deer defend the meadow and the special system below keeps changing the route. The ferry is frozen in, so the crossing is a sled, a rope and optimism. Charge speed up, collect 13 across the ice.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D frozen river with the ferry locked in ice, a rope line across, sled tracks and pressure ridges. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The rope is the only safe line: ice near the current sings thin and cracks under a standing puppygirl, so keep moving or keep to the rope rings. Every ten seconds the ferryman hauls the sled: stand in a rope ring and your dash returns as the sled slides past. Linger mid-river off the rope and the ice complains loudly. Thirteen bones across, charges slide long on the ice.",
    "phases": [
      "rope line only",
      "sled haul",
      "thin ice sings"
    ],
    "props": [
      "ferry frozen in ice",
      "rope line and posts",
      "crossing sled",
      "pressure ridges"
    ]
  },
  "system": {
    "kind": "ice-ferry-crossing",
    "interval": 10,
    "label": "⛴️ Ice Ferry Crossing"
  }
};
