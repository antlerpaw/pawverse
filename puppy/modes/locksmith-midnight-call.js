// New era handcrafted per-mode rules file (rewrite batch 13, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "locksmith-midnight-call",
  "name": "🔑 Locksmith Midnight Call",
  "desc": "Locked out at midnight, keys jangling. Night, survival, 6 deer to start, golden bones.",
  "family": "locksmith-midnight-call",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3,
    "night": true,
    "survival": true
  },
  "rules": {
    "objective": "Collect bones in the locksmith-midnight-call arena while 6 deer defend the meadow and the special system below keeps changing the route. Locked out at midnight, keys jangling. Night, survival, 6 deer to start, golden bones.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D locksmith-midnight-call map geometry stands in the three.js meadow, with 6 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Locked out at midnight, keys jangling, and the whole street asleep except the herd. This is survival: six deer to start, a new one joins every thirty seconds, golden bones glint under the street lamps. Be at the door ring when the midnight bell sounds and the locksmith returns your dash. The right key is always the last one tried, that is the law."
  },
  "system": {
    "kind": "locksmith-midnight-call",
    "interval": 8,
    "label": "🔑 Locksmith Midnight Call"
  }
};
