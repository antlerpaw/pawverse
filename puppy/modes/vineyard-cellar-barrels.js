// New era handcrafted per-mode rules file (rewrite batch 25, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "vineyard-cellar-barrels",
  "name": "🍷 Vineyard Cellar Barrels",
  "desc": "Barrel rows in the cool dark, and every deer wants the tasting tour. Fog, only 4 bones out, collect 12.",
  "family": "vineyard-cellar-barrels",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 4,
    "dashCd": 1.55,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 0.92,
    "telegraph": 1,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "fog": [
      14998991,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect bones in the vineyard-cellar-barrels arena while 6 deer defend the meadow and the special system below keeps changing the route. Barrel rows in the cool dark, and every deer wants the tasting tour. Fog, only 4 bones out, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D vineyard cellar in fog: barrel rows on stillages, vaulted stone arches, candle sconces and a tasting table. 4 bones on the field, dash cooldown 1.55 seconds and deer charge telegraph 1 seconds, slow charges in the fog.",
    "special": "Top the barrels: every ten seconds a barrel sighs as the wine settles and the cellar master calls, stand in a stillage ring to top it up and your dash returns. Fog, only four bones out, twelve to collect.",
    "phases": [
      "barrel sighing",
      "wine settling",
      "topped up"
    ],
    "props": [
      "barrel rows",
      "stone arches",
      "candle sconces",
      "tasting table"
    ]
  },
  "system": {
    "kind": "vineyard-cellar-barrels",
    "interval": 10,
    "label": "🍷 Vineyard Cellar Barrels"
  }
};
