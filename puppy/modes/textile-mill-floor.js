// New era handcrafted per-mode rules file (rewrite batch 33, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "textile-mill-floor",
  "name": "🧵 Textile Mill Floor",
  "desc": "The herd has claimed the textile mill floor and the looms are now deer thrones. A hundred looms clatter in rhythm and the floor hums through your shoes. Collect 16 bones while 5 deer charge past the weaver.",
  "family": "textile-mill-floor",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 6,
    "dashCd": 1.4,
    "playerSpeed": 1.07,
    "deerSpeed": 1.02,
    "chargeEvery": 0.91,
    "chargeSpeed": 1.07,
    "telegraph": 0.88,
    "invuln": 2,
    "fog": [
      10336456,
      6,
      36
    ],
    "goldenChance": 0.3,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 16 bones in the textile-mill-floor arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the textile mill floor and the looms are now deer thrones. A hundred looms clatter in rhythm and the floor hums through your shoes. Collect 16 bones while 5 deer charge past the weaver.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D textile mill floor in fog: a row of clattering looms, warp threads, cloth rolls and shuttle boxes along the aisle. 6 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Shuttle pass: every nine seconds the looms clatter a full pick together, stand in an aisle ring to change the shuttle and your dash returns. Sixteen bones, seven hearts, golden bones worth 3 in the fog.",
    "phases": [
      "looms clattering",
      "shuttle changed",
      "cloth rolling"
    ],
    "props": [
      "looms",
      "warp threads",
      "cloth rolls",
      "shuttle boxes"
    ]
  },
  "system": {
    "kind": "textile-mill-floor",
    "interval": 9,
    "label": "🧵 Textile Mill Floor"
  }
};
