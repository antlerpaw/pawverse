// New era handcrafted per-mode rules file (rewrite batch 21, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "locksmith-key-wall",
  "name": "🔑 Locksmith Key Wall",
  "desc": "Every blank on the wall and one deer locked out. Survival with 6 deer to start and brass dust in the air.",
  "family": "locksmith-key-wall",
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
    "fog": [14209732, 6, 34],
    "survival": true,
    "goldenChance": 0.3,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect endless bones in the locksmith-key-wall arena while 6 deer defend the meadow and the special system below keeps changing the route. Every blank on the wall and one deer locked out. Survival with 6 deer to start and brass dust in the air.",
    "win": "There is no win screen here: survive, keep collecting, and let the score and the clock argue about how well it went. The special system buys breaths, not endings.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D locksmith shop in brass dust fog: a wall of key blanks on hooks, cutting machine bench, pinning tray and the locked door the deer keeps trying. 6 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Every blank on the wall has one profile and one profile only: pick by the keyway, cut by the code, test in the lock before the customer deer loses patience. Every ten seconds the cutting wheel spins down: stand in a bench ring and your dash returns with a freshly cut key. File a blank freehand in the fog and it fits nothing, forever. Survival, six deer to start, brass dust in the air.",
    "phases": ["pick the blank", "cut by the code", "test in the lock"],
    "props": ["key blank wall", "cutting machine", "pinning tray", "locked door"]
  },
  "system": {
    "kind": "locksmith-key-wall",
    "interval": 10,
    "label": "🔑 Locksmith Key Wall"
  }
};
