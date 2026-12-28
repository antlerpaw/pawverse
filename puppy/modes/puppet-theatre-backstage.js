// New era handcrafted per-mode rules file (rewrite batch 34, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "puppet-theatre-backstage",
  "name": "🎭 Puppet Theatre Backstage",
  "desc": "The herd has claimed the puppet theatre backstage and the marionette string board is now a deer throne. Collect 13 bones while 6 deer charge past the trapdoor lever.",
  "family": "puppet-theatre-backstage",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.25,
    "playerSpeed": 1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.1,
    "goldenChance": 0.35,
    "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 13 bones in the puppet-theatre-backstage arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the puppet theatre backstage and the marionette string board is now a deer throne. Collect 13 bones while 6 deer charge past the trapdoor lever.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D puppet theatre backstage: marionette string board, hanging puppets, trapdoor and prop shelves. 6 bones on the field, golden bones worth 2, dash cooldown 1.25 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Raise the puppet: every ten seconds the stage bell dings and the strings tremble, stand in a board ring to work the controls and your dash returns. Thirteen bones, seven hearts, and golden bones worth two by the trapdoor.",
    "phases": [
      "bell dinging",
      "strings trembling",
      "puppet raised"
    ],
    "props": [
      "string board",
      "hanging puppets",
      "trapdoor",
      "prop shelves"
    ]
  },
  "system": {
    "kind": "puppet-theatre-backstage",
    "interval": 10,
    "label": "🎭 Puppet Theatre Backstage"
  }
};
