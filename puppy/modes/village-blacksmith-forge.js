// New era handcrafted per-mode rules file (rewrite batch 41, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "village-blacksmith-forge",
  "name": "🔨 Village Blacksmith Forge",
  "desc": "Sparks fly in the village blacksmith forge and the herd is shoeing itself for speed. Collect 14 bones while 6 deer charge past the quench bucket rim.",
  "family": "village-blacksmith-forge",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.25,
    "playerSpeed": 1,
    "deerSpeed": 0.96,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 14 bones in the village-blacksmith-forge arena while 6 deer defend the meadow and the special system below keeps changing the route. Sparks fly in the village blacksmith forge and the herd is shoeing itself for speed. Collect 14 bones while 6 deer charge past the quench bucket rim.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D village blacksmith forge: a coal hearth with a chimney hood, a horned anvil on its stump, leather bellows on a frame, the quench bucket by the door and horseshoes cooling on a rail. 6 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Quench hiss: every eight seconds the bellows pump the coals white and the herd lines up to be shod for speed, sparks flying off every hoof, stand in a forge ring to quench the hot shoe in the bucket, steam bursts up, your dash returns and the herd admires its plain unshod hooves instead. Fourteen bones, seven hearts, and the hiss is the all-clear you route by.",
    "phases": [
      "bellows pumping",
      "shoe quenched",
      "forge cooling"
    ],
    "props": [
      "quench bucket",
      "horned anvil",
      "leather bellows",
      "coal hearth"
    ]
  },
  "system": {
    "kind": "village-blacksmith-forge",
    "interval": 8,
    "label": "🔨 Village Blacksmith Forge"
  }
};
