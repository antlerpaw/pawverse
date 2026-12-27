// New era handcrafted per-mode rules file (rewrite batch 14, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ski-patrol-first-sweep",
  "name": "⛷️ Ski Patrol First Sweep",
  "desc": "First sweep before the lifts open. Survival in blowing snow, 6 deer to start, golden bones.",
  "family": "ski-patrol-first-sweep",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3,
    "fog": [
      14674160,
      6,
      34
    ],
    "survival": true
  },
  "rules": {
    "objective": "Collect bones in the ski-patrol-first-sweep arena while 6 deer defend the meadow and the special system below keeps changing the route. First sweep before the lifts open. Survival in blowing snow, 6 deer to start, golden bones.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ski-patrol-first-sweep map geometry stands in the three.js meadow, with 6 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "First sweep before the lifts open, survival in blowing snow, six deer to start and golden bones under the drifts. Be at a flag ring when the patrol bell sounds and the patroller returns your dash. Check the slope, puppygirl, the herd is already skiing badly."
  },
  "system": {
    "kind": "ski-patrol-first-sweep",
    "interval": 8,
    "label": "⛷️ Ski Patrol First Sweep"
  }
};
