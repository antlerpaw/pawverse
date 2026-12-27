// New era handcrafted per-mode rules file (rewrite batch 26, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "fish-smokehouse-racks",
  "name": "🐟 Fish Smokehouse Racks",
  "desc": "Oak smoke, herring racks, gulls screaming for a share. Golden bones, collect 15, small deer, fast dash.",
  "family": "fish-smokehouse-racks",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.28,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.8,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.4,
    "deerScale": 0.9
  },
  "rules": {
    "objective": "Collect bones in the fish-smokehouse-racks arena while 7 deer defend the meadow and the special system below keeps changing the route. Oak smoke, herring racks, gulls screaming for a share. Golden bones, collect 15, small deer, fast dash.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D fish smokehouse: herring racks in rows, oak smoulder pits, hanging fish strings and gull posts. 5 bones on the field, dash cooldown 1.28 seconds and deer charge telegraph 0.9 seconds, small deer, golden bones.",
    "special": "Turn the racks: every ten seconds the oak smoke thickens and gulls scream, stand in a rack ring to turn the herring and your dash returns. Golden bones among the racks, fifteen to collect, small deer everywhere.",
    "phases": [
      "smoke thickening",
      "gulls screaming",
      "racks turned"
    ],
    "props": [
      "herring racks",
      "smoulder pits",
      "fish strings",
      "gull posts"
    ]
  },
  "system": {
    "kind": "fish-smokehouse-racks",
    "interval": 10,
    "label": "🐟 Fish Smokehouse Racks"
  }
};
