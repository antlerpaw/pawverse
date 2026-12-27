// New era handcrafted per-mode rules file (rewrite batch 26, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-house-cold-store",
  "name": "🧊 Ice House Cold Store",
  "desc": "Sawdust, ice blocks and tongs: last winter, stored for summer. Bones expire in 12s, collect 14, slow deer.",
  "family": "ice-house-cold-store",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 0.88,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 12
  },
  "rules": {
    "objective": "Collect bones in the ice-house-cold-store arena while 6 deer defend the meadow and the special system below keeps changing the route. Sawdust, ice blocks and tongs: last winter, stored for summer. Bones expire in 12s, collect 14, slow deer.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ice house: stacked ice blocks in sawdust, iron tongs, drain channel and thick turf roof beams. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds, bones expire in 12 seconds, slow deer.",
    "special": "Pack the sawdust: every ten seconds meltwater ticks down the drain, stand in a sawdust ring to pack the blocks and your dash returns. Bones expire in twelve seconds, fourteen to collect, slow deer on the ice.",
    "phases": [
      "meltwater ticking",
      "sawdust settling",
      "blocks packed"
    ],
    "props": [
      "ice blocks",
      "sawdust beds",
      "iron tongs",
      "drain channel"
    ]
  },
  "system": {
    "kind": "ice-house-cold-store",
    "interval": 10,
    "label": "🧊 Ice House Cold Store"
  }
};
