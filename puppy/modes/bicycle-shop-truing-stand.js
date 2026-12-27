// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bicycle-shop-truing-stand",
  "name": "🚲 Bicycle Shop Truing Stand",
  "desc": "True the wobbly wheel spoke by spoke. Bones expire in 11s, dash quick, collect 12.",
  "family": "bicycle-shop-truing-stand",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.08,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect bones in the bicycle-shop-truing-stand arena while 6 deer defend the meadow and the special system below keeps changing the route. True the wobbly wheel spoke by spoke. Bones expire in 11s, dash quick, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bicycle-shop-truing-stand map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "True the wobbly wheel spoke by spoke while the herd test-rides everything with a bell. The truing stand stands north with a great wheel spinning slow, and spoke rings mark the mechanic spots around the shop floor. Dash through a spoke ring on the bell and the mechanic returns your dash without looking up from the nipples. Bones expire in eleven seconds, twelve to collect, and a wheel that runs true is a small honest miracle."
  },
  "system": {
    "kind": "bicycle-shop-truing-stand",
    "interval": 8,
    "label": "🚲 Bicycle Shop Truing Stand"
  }
};
