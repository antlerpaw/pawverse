// New era handcrafted per-mode rules file (rewrite batch 19, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "blacksmith-forge-bellows",
  "name": "⚒️ Blacksmith Forge Bellows",
  "desc": "Pump the bellows, shoe the whole herd, keep your tail clear. Fast charges, quick dash, collect 14.",
  "family": "blacksmith-forge-bellows",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.72,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the blacksmith-forge-bellows arena while 7 deer defend the meadow and the special system below keeps changing the route. Pump the bellows, shoe the whole herd, keep your tail clear. Fast charges, quick dash, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D blacksmith forge with bellows, glowing hearth, anvil and shoeing stocks stands in the three.js meadow. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Forge heat is bellows work: pump and the coke climbs to welding yellow, stop and it sinks to dull red while seven deer queue for shoes and charge fast between heats. Every ten seconds the smith works the bellows: stand in a hearth ring and your dash returns in the blast. Keep your tail clear of the anvil and the sparks. Fourteen bones, shoe the whole herd.",
    "phases": [
      "pump: bellows blast",
      "heat: coke to yellow",
      "shoe: hearth rings"
    ],
    "props": [
      "forge hearth and chimney",
      "great bellows",
      "anvil and hammers",
      "horseshoe rack"
    ]
  },
  "system": {
    "kind": "blacksmith-forge-bellows",
    "interval": 10,
    "label": "⚒️ Blacksmith Forge Bellows"
  }
};
