// New era handcrafted per-mode rules file (rewrite batch 23, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ski-lift-top-station",
  "name": "🚡 Ski Lift Top Station",
  "desc": "Unload chairs at the summit while deer queue with lift passes. Survival with 6 deer to start, fog, golden bones.",
  "family": "ski-lift-top-station",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.55,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.32,
    "fog": [
      15134194,
      6,
      33
    ],
    "survival": true
  },
  "rules": {
    "objective": "Collect endless in the ski-lift-top-station arena while 6 deer defend the meadow and the special system below keeps changing the route. Unload chairs at the summit while deer queue with lift passes. Survival with 6 deer to start, fog, golden bones.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ski lift top station in fog: bullwheel and chair line, unloading ramp, summit hut and piste markers. 6 bones on the field, dash cooldown 1.55 seconds and deer charge telegraph 0.9 seconds, survival, golden bones.",
    "special": "Unload the chairs: every ten seconds a chair rounds the bullwheel and the ramp bell rings, stand in a ramp ring to lift the safety bar and your dash returns. Survival, so the herd keeps growing past the starting six. Golden bones worth three in the summit fog.",
    "phases": [
      "chairs rounding",
      "ramp bell",
      "last lift"
    ],
    "props": [
      "bullwheel",
      "chair line",
      "summit hut",
      "piste markers"
    ]
  },
  "system": {
    "kind": "ski-lift-top-station",
    "interval": 10,
    "label": "🚡 Ski Lift Top Station"
  }
};
