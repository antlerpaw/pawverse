// New era handcrafted per-mode rules file (rewrite batch 25, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "grain-elevator-silo",
  "name": "🌾 Grain Elevator Silo",
  "desc": "Augers rattle, pigeons burst from the headhouse, the herd queues at the weighbridge. Bones everywhere, collect 15, big deer.",
  "family": "grain-elevator-silo",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.45,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "deerScale": 1.12
  },
  "rules": {
    "objective": "Collect bones in the grain-elevator-silo arena while 6 deer defend the meadow and the special system below keeps changing the route. Augers rattle, pigeons burst from the headhouse, the herd queues at the weighbridge. Bones everywhere, collect 15, big deer.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D grain elevator: tall silo tubes, headhouse with auger legs, weighbridge deck and grain piles. 7 bones on the field, dash cooldown 1.45 seconds and deer charge telegraph 0.9 seconds, big deer.",
    "special": "Run the auger: every ten seconds the leg rattles and pigeons burst from the headhouse, stand in a weighbridge ring to clear the spout and your dash returns. Bones everywhere, fifteen to collect, big deer at the bridge.",
    "phases": [
      "auger rattling",
      "pigeons bursting",
      "spout clear"
    ],
    "props": [
      "silo tubes",
      "headhouse",
      "auger leg",
      "weighbridge"
    ]
  },
  "system": {
    "kind": "grain-elevator-silo",
    "interval": 10,
    "label": "🌾 Grain Elevator Silo"
  }
};
