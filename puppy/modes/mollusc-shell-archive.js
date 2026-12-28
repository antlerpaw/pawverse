// New era handcrafted per-mode rules file (rewrite batch 42, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mollusc-shell-archive",
  "name": "🐚 Mollusc Shell Archive",
  "desc": "Snails filed the herd under slow but dangerous in the mollusc shell archive. Collect 12 bones while 5 deer charge past the snail spiral cabinet.",
  "family": "mollusc-shell-archive",
  "params": {
      "deer": 5,
      "hearts": 6,
      "bonesToWin": 12,
      "boneCount": 5,
      "dashCd": 1.3,
      "playerSpeed": 0.97,
      "deerSpeed": 0.92,
      "chargeEvery": 0.92,
      "chargeSpeed": 0.98,
      "telegraph": 0.94,
      "invuln": 2.2,
      "fog": [
          14214352,
          7,
          34
      ]
  },
  "rules": {
    "objective": "Collect 12 bones in the mollusc-shell-archive arena while 5 deer defend the meadow and the special system below keeps changing the route. Snails filed the herd under slow but dangerous in the mollusc shell archive. Collect 12 bones while 5 deer charge past the snail spiral cabinet.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mollusc shell archive: A snail spiral cabinet with labelled drawers, shell sorting trays, a magnifier lamp and specimen jars in foggy archive light. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.94 seconds.",
    "special": "Drawer index shuffle: every ten seconds a cabinet drawer slides open by itself and the herd charges to file itself under slow but dangerous, stand in a tray ring to return the index card, the drawer clicks shut, your dash returns and the snails resume filing. Twelve bones, six hearts, and the fog is archive dust.",
    "phases": ["drawer sliding", "index card returned", "archive quiet"],
    "props": ["snail spiral cabinet", "sorting trays", "magnifier lamp", "specimen jars"]
  },
  "system": {
    "kind": "mollusc-shell-archive",
    "interval": 10,
    "label": "🐚 Mollusc Shell Archive"
  }
};
