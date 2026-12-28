// New era handcrafted per-mode rules file (rewrite batch 41, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "silk-weaving-mill-loft",
  "name": "🧵 Silk Weaving Mill Loft",
  "desc": "Looms clatter in the silk weaving mill loft and every thread leads back to a deer. Collect 15 bones while 7 deer charge past the warp thread frame.",
  "family": "silk-weaving-mill-loft",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.87,
    "chargeSpeed": 1.01,
    "telegraph": 0.9,
    "invuln": 2,
    "internEvery": 9
  },
  "rules": {
    "objective": "Collect 15 bones in the silk-weaving-mill-loft arena while 7 deer defend the meadow and the special system below keeps changing the route. Looms clatter in the silk weaving mill loft and every thread leads back to a deer. Collect 15 bones while 7 deer charge past the warp thread frame.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D silk weaving mill loft: a row of wooden looms under tall windows, the warp thread frame strung with pale silk, skeins dyed madder and indigo on a rack and a shuttle resting in each race. The intern teleports a bone every 9 seconds. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Shuttle throw: every eight seconds the looms all throw their shuttles at once and the herd chases the threads like yarn, tangling the warp into charge lanes, stand in a warp ring to catch the shuttle and beat the weft home, the cloth settles, your dash returns and the herd untangles itself sheepishly. Fifteen bones, seven hearts, and the intern moving bones every nine seconds keeps the pattern honest.",
    "phases": [
      "looms clattering",
      "shuttle caught",
      "cloth settled"
    ],
    "props": [
      "warp thread frame",
      "wooden looms",
      "dyed silk skeins",
      "shuttle race"
    ]
  },
  "system": {
    "kind": "silk-weaving-mill-loft",
    "interval": 8,
    "label": "🧵 Silk Weaving Mill Loft"
  }
};
