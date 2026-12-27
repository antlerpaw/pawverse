// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mountain-rescue-kettle",
  "name": "🏔️ Mountain Rescue Kettle",
  "desc": "Kettle on at rescue base, team coming down safe. Survival, 6 deer to start, golden bones in fog.",
  "family": "mountain-rescue-kettle",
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
    "fog": [14674160, 6, 34],
    "survival": true
  },
  "rules": {
    "objective": "Collect bones in the mountain-rescue-kettle arena while 6 deer defend the meadow and the special system below keeps changing the route. Kettle on at rescue base, team coming down safe. Survival, 6 deer to start, golden bones in fog.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mountain-rescue-kettle map geometry stands in the three.js meadow, with 6 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Kettle on at rescue base, team coming down safe, and the herd is doing weather of its own in the fog. This is survival: the bones never stop, a new deer joins every thirty seconds, and the kettle ring by the rescue hut is the warm heart of the map. Be in the kettle ring when the whistle sounds and the rescue lead returns your dash with both paws around a mug. Golden bones glint in the fog like headtorches, and lasting is the whole job description."
  },
  "system": {
    "kind": "mountain-rescue-kettle",
    "interval": 10,
    "label": "🏔️ Mountain Rescue Kettle"
  }
};
