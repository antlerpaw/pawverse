// New era handcrafted per-mode rules file (rewrite batch 51, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pretzel-twisting-bakery",
  "name": "🥨 Pretzel Twisting Bakery",
  "desc": "The pretzel twisting bakery salts everything, including one very confused deer. Collect 14 bones while 6 deer charge past the lye dip vat.",
  "family": "pretzel-twisting-bakery",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.17,
    "playerSpeed": 1.01,
    "deerSpeed": 0.93,
    "chargeEvery": 0.91,
    "chargeSpeed": 0.99,
    "telegraph": 0.93,
    "invuln": 2.1,
    "fog": [
      15261135,
      7,
      32
    ]
  },
  "rules": {
    "objective": "Collect 14 bones in the pretzel-twisting-bakery arena while 6 deer defend the meadow and the special system below keeps changing the route. The pretzel twisting bakery salts everything, including one very confused deer. Collect 14 bones while 6 deer charge past the lye dip vat.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pretzel twisting bakery: dough ropes, a lye dip vat, salt bowls and baking trays. 6 bones on the field, dash cooldown 1.17 seconds and deer charge telegraph 0.93 seconds.",
    "special": "Pretzel twisted: every eight seconds a dough rope untwists on the bench, stand in a salt ring to twist the knot and salt it, the tray goes in golden, your dash returns and the bakery steams.",
    "phases": [
      "pretzel twisted",
      "pretzel twisted",
      "herd calmed"
    ],
    "props": [
      "dough ropes",
      "a lye dip vat",
      "salt bowls and baking trays"
    ]
  },
  "system": {
    "kind": "pretzel-twisting-bakery",
    "interval": 8,
    "label": "🥨 Pretzel Twisting Bakery"
  }
};
