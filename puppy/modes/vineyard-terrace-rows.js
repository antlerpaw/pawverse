// New era handcrafted per-mode rules file (rewrite batch 34, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "vineyard-terrace-rows",
  "name": "🍇 Vineyard Terrace Rows",
  "desc": "The herd has claimed the vineyard terrace rows and the vine posts are now deer thrones. Terrace by terrace the vines climb toward a harvest nobody will rush. Collect 19 bones while 8 deer charge past the vintner.",
  "family": "vineyard-terrace-rows",
  "params": {
    "deer": 8,
    "hearts": 6,
    "bonesToWin": 19,
    "boneCount": 5,
    "dashCd": 1.55,
    "playerSpeed": 1.13,
    "deerSpeed": 1.08,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.13,
    "telegraph": 0.97,
    "invuln": 1.9,
    "fog": [
      10336456,
      6,
      39
    ],
    "night": true
  },
  "rules": {
    "objective": "Collect 19 bones in the vineyard-terrace-rows arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the vineyard terrace rows and the vine posts are now deer thrones. Terrace by terrace the vines climb toward a harvest nobody will rush. Collect 19 bones while 8 deer charge past the vintner.",
    "win": "Reach 19 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D vineyard terraces at night in fog: stone terrace walls, vine posts in rows, harvest crates and a vintner hut lamp. 5 bones on the field, fog closes the arena, dash cooldown 1.55 seconds and deer charge telegraph 0.97 seconds.",
    "special": "Walk the terrace: every ten seconds the hut lamp swings and a terrace bell tolls, stand in a vine ring to check the grapes and your dash returns. Nineteen bones, six hearts, and eight deer in the foggy rows.",
    "phases": [
      "lamp swinging",
      "bell tolling",
      "grapes checked"
    ],
    "props": [
      "terrace walls",
      "vine posts",
      "harvest crates",
      "vintner hut"
    ]
  },
  "system": {
    "kind": "vineyard-terrace-rows",
    "interval": 10,
    "label": "🍇 Vineyard Terrace Rows"
  }
};
