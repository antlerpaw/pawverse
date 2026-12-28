// New era handcrafted per-mode rules file (rewrite batch 40, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "seed-library-reading-room",
  "name": "🌱 Seed Library Reading Room",
  "desc": "Quiet please: the seed library reading room herd is browsing heirloom beans. Collect 16 bones while 8 deer charge past the reading lamp shade.",
  "family": "seed-library-reading-room",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.25,
    "playerSpeed": 1.02,
    "deerSpeed": 0.97,
    "chargeEvery": 0.84,
    "chargeSpeed": 1.04,
    "telegraph": 0.9,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 16 bones in the seed-library-reading-room arena while 8 deer defend the meadow and the special system below keeps changing the route. Quiet please: the seed library reading room herd is browsing heirloom beans. Collect 16 bones while 8 deer charge past the reading lamp shade.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D seed library reading room in lamplight: card catalogue cabinets with brass pulls, glass jars of heirloom beans on oak shelves, a long reading table with green bankers lamps and the reading lamp shade tilted over the returns cart. 7 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Shushing bell: every nine seconds the librarian deer rings the little brass bell for silence and every charge telegraph stretches in the hush, stand in a reading ring to return your seed packets properly, the bell settles, your dash returns and the herd goes back to browsing beans in alphabetical order. Sixteen bones, eight hearts, and quiet is a resource you spend by running.",
    "phases": [
      "bell ringing",
      "packets returned",
      "reading hush"
    ],
    "props": [
      "reading lamp shade",
      "card catalogue cabinets",
      "seed jars",
      "returns cart"
    ]
  },
  "system": {
    "kind": "seed-library-reading-room",
    "interval": 9,
    "label": "🌱 Seed Library Reading Room"
  }
};
