// New era handcrafted per-mode rules file (rewrite batch 31, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bookshop-cat-loft",
  "name": "📚 Bookshop Cat Loft",
  "desc": "The herd has claimed the bookshop cat loft and the sleeping shop cat is now a deer throne. Collect 13 bones while 8 deer charge past the reading lamp.",
  "family": "bookshop-cat-loft",
  "params": {
    "deer": 8,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.3,
    "playerSpeed": 1.1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.95,
    "chargeSpeed": 1.0,
    "telegraph": 1.0,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.3
  },
  "rules": {
    "objective": "Collect 13 bones in the bookshop-cat-loft arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the bookshop cat loft and the sleeping shop cat is now a deer throne. Collect 13 bones while 8 deer charge past the reading lamp.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bookshop loft: tall shelves, a sleeping cat cushion on the loft rail, a reading lamp and golden bones worth 3 between the stacks. 6 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 1 seconds.",
    "special": "Do not wake the cat: every ten seconds the shop cat sighs and the lamp flickers, stand in a shelf ring to shelve a book and your dash returns. Thirteen bones, seven hearts, and golden bones worth three in the stacks.",
    "phases": [
      "cat sighing",
      "lamp flickering",
      "book shelved"
    ],
    "props": [
      "book shelves",
      "cat cushion",
      "reading lamp",
      "loft rail"
    ]
  },
  "system": {
    "kind": "bookshop-cat-loft",
    "interval": 10,
    "label": "📚 Bookshop Cat Loft"
  }
};
