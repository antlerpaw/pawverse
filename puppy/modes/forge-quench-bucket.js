// New era handcrafted per-mode rules file (rewrite batch 24, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "forge-quench-bucket",
  "name": "🪣 Forge Quench Bucket",
  "desc": "Every hot shoe hisses in the bucket and the deer flinch in chorus. Fast charges, quick dash, collect 14.",
  "family": "forge-quench-bucket",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.15,
    "playerSpeed": 1.12,
    "deerSpeed": 1,
    "chargeEvery": 0.7,
    "chargeSpeed": 1,
    "telegraph": 0.75,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the forge-quench-bucket arena while 7 deer defend the meadow and the special system below keeps changing the route. Every hot shoe hisses in the bucket and the deer flinch in chorus. Fast charges, quick dash, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D forge yard: hearth with glowing coals, anvil on its stump, quench bucket steaming and horseshoe rack. 5 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.75 seconds, fast charges, quick dash.",
    "special": "Quench the shoe: every ten seconds a shoe comes off the anvil glowing and the bucket steams, stand in a quench ring to dunk it hissing and your dash returns in the steam. Fast charges, quick dash, fourteen bones.",
    "phases": [
      "shoe glowing",
      "quench hiss",
      "shoe racked"
    ],
    "props": [
      "forge hearth",
      "anvil",
      "quench bucket",
      "horseshoe rack"
    ]
  },
  "system": {
    "kind": "forge-quench-bucket",
    "interval": 10,
    "label": "🪣 Forge Quench Bucket"
  }
};
