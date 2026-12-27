// New era handcrafted per-mode rules file (rewrite batch 23, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bakery-dawn-shift",
  "name": "🥐 Bakery Dawn Shift",
  "desc": "Proof the croissants before sunrise while the herd waits at the counter. Bones everywhere, collect 15, gentle charges.",
  "family": "bakery-dawn-shift",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.45,
    "playerSpeed": 1.04,
    "deerSpeed": 1,
    "chargeEvery": 0.95,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the bakery-dawn-shift arena while 5 deer defend the meadow and the special system below keeps changing the route. Proof the croissants before sunrise while the herd waits at the counter. Bones everywhere, collect 15, gentle charges.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bakery at dawn: deck oven with glowing mouths, proofing racks of trays, flour sacks and the counter. 7 bones on the field, dash cooldown 1.45 seconds and deer charge telegraph 0.9 seconds, gentle charges.",
    "special": "Proof the croissants: every ten seconds the oven timer dings and a tray comes out golden, stand in a counter ring and your dash returns with the butter smell. Bones everywhere, fifteen to collect, gentle charges and eight hearts for the early shift.",
    "phases": [
      "dough proofing",
      "oven ding",
      "counter opens"
    ],
    "props": [
      "deck oven",
      "proofing racks",
      "flour sacks",
      "counter"
    ]
  },
  "system": {
    "kind": "bakery-dawn-shift",
    "interval": 10,
    "label": "🥐 Bakery Dawn Shift"
  }
};
