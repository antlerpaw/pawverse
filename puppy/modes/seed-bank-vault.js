// New era handcrafted per-mode rules file (rewrite batch 29, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "seed-bank-vault",
  "name": "🌱 Seed Bank Vault",
  "desc": "Rows of seed packets sleep in the cold vault deep inside the mountain. Collect 12 bones while the intern teleports a bone every 8 seconds and 5 deer patrol the shelves.",
  "family": "seed-bank-vault",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 0.95,
    "deerSpeed": 0.9,
    "chargeEvery": 1.05,
    "chargeSpeed": 0.9,
    "telegraph": 1.05,
    "invuln": 2.6,
    "goldenValue": 3,
    "goldenChance": 0,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect 12 bones in the seed-bank-vault arena while 5 deer defend the meadow and the special system below keeps changing the route. Rows of seed packets sleep in the cold vault deep inside the mountain. Collect 12 bones while the intern teleports a bone every 8 seconds and 5 deer patrol the shelves.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D seed bank vault: cold storage shelf rows, seed packet drawers, a germination cabinet and the heavy vault door. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 1.05 seconds, intern teleports a bone every 8 seconds.",
    "special": "Check the accession: every ten seconds the vault chiller cycles and a drawer light blinks green, stand in a shelf ring to log the seed lot and your dash returns. Twelve bones, eight hearts, and the intern moving bones every eight seconds.",
    "phases": [
      "chiller cycling",
      "drawer blinking",
      "seed lot logged"
    ],
    "props": [
      "shelf rows",
      "packet drawers",
      "germination cabinet",
      "vault door"
    ]
  },
  "system": {
    "kind": "seed-bank-vault",
    "interval": 10,
    "label": "🌱 Seed Bank Vault"
  }
};
