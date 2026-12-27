// New era handcrafted per-mode rules file (rewrite batch 26, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "alpine-cheese-dairy",
  "name": "🧀 Alpine Cheese Dairy",
  "desc": "Wheels of cheese roll past the copper vats as the herd guards the maturing room. Collect 12 bones, with golden bones worth 2 appearing among the ordinary ones.",
  "family": "alpine-cheese-dairy",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 6,
    "dashCd": 1.4,
    "playerSpeed": 0.95,
    "deerSpeed": 0.9,
    "chargeEvery": 1,
    "chargeSpeed": 0.95,
    "telegraph": 1,
    "invuln": 2.4,
    "goldenValue": 2,
    "goldenChance": 0.35
  },
  "rules": {
    "objective": "Collect bones in the alpine-cheese-dairy arena while 5 deer defend the meadow and the special system below keeps changing the route. Wheels of cheese roll past the copper vats as the herd guards the maturing room. Collect 12 bones, with golden bones worth 2 appearing among the ordinary ones.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D alpine cheese dairy: copper vats, maturing shelves of cheese wheels, brine bath and wooden press. 6 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 1 seconds, golden bones worth 2.",
    "special": "Turn the wheels: every ten seconds a cheese wheel creaks on the shelf, stand in a maturing ring to turn it rind down and your dash returns. Twelve bones, golden ones worth two, five deer guarding the room.",
    "phases": [
      "wheel creaking",
      "rind checked",
      "wheel turned"
    ],
    "props": [
      "copper vats",
      "cheese shelves",
      "brine bath",
      "wooden press"
    ]
  },
  "system": {
    "kind": "alpine-cheese-dairy",
    "interval": 10,
    "label": "🧀 Alpine Cheese Dairy"
  }
};
