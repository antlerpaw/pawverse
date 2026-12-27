// New era handcrafted per-mode rules file (rewrite batch 13, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "map-archive-vault",
  "name": "🗺️ Map Archive Vault",
  "desc": "Flat maps, white gloves, no folding anything. Fog, golden bones, collect 13 in the stacks.",
  "family": "map-archive-vault",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.35,
    "goldenValue": 3,
    "fog": [
      15130056,
      7,
      36
    ]
  },
  "rules": {
    "objective": "Collect bones in the map-archive-vault arena while 6 deer defend the meadow and the special system below keeps changing the route. Flat maps, white gloves, no folding anything. Fog, golden bones, collect 13 in the stacks.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D map-archive-vault map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Flat maps sleep in wide drawers and white gloves are the law of the vault. Fog rolls between the stacks, golden bones mark the good charts, thirteen to collect, and no folding anything ever. Be at a drawer ring when the archive bell sounds and the cartographer returns your dash. The herd is lost somewhere in the atlas, which is honestly where it belongs."
  },
  "system": {
    "kind": "map-archive-vault",
    "interval": 8,
    "label": "🗺️ Map Archive Vault"
  }
};
