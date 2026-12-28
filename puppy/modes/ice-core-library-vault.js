// New era handcrafted per-mode rules file (rewrite batch 45, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-core-library-vault",
  "name": "🧊 Ice Core Library Vault",
  "desc": "Ten thousand years of winters are shelved in the ice core library vault, plus one very cold herd. Collect 13 bones while 5 deer charge past the core sample tube rack.",
  "family": "ice-core-library-vault",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.25,
    "playerSpeed": 0.98,
    "deerSpeed": 0.90,
    "chargeEvery": 0.95,
    "chargeSpeed": 0.96,
    "telegraph": 1.00,
    "invuln": 2.2,
    "fog": [0xd8ecf4,7,34]
},
  "rules": {
  "objective": "Collect 13 bones in the ice-core-library-vault arena while 5 deer defend the meadow and the special system below keeps changing the route. Ten thousand years of winters are shelved in the ice core library vault, plus one very cold herd. Collect 13 bones while 5 deer charge past the core sample tube rack.",
  "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D ice core library vault: a core sample tube rack, a freezer shelf wall, a drill sledge and a year layer chart. 6 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 1.00 seconds.",
  "special": "Core melt alarm: every eight seconds a shelf alarm warms the vault and the herd charges the tube rack, stand in a freezer ring to refreeze the oldest winter, the alarm sighs off, your dash returns and ten thousand years stay shelved. Thirteen bones, seven hearts, and do not lick the core samples.",
  "phases": [
    "alarm warming",
    "vault refrozen",
    "winters shelved"
],
  "props": [
    "core tubes",
    "freezer shelves",
    "drill sledge",
    "layer chart"
]
},
  "system": {
    "kind": "ice-core-library-vault",
    "interval": 8,
    "label": "🧊 Ice Core Library Vault"
  }
};
