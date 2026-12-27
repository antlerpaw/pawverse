// New era handcrafted per-mode rules file (rewrite batch 21, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cheese-cave-tasting",
  "name": "🧀 Cheese Cave Tasting",
  "desc": "Turn the wheels, brush the rinds, cut the oldest one last. Fast charges, quick dash, collect 14.",
  "family": "cheese-cave-tasting",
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
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the cheese-cave-tasting arena while 7 deer defend the meadow and the special system below keeps changing the route. Turn the wheels, brush the rinds, cut the oldest one last. Fast charges, quick dash, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cheese cave: spruce shelves of ripening wheels, rind brushes and cloths, a tasting table with the oldest wheel under a bell. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Affinage is patience with a brush: every wheel gets turned and brushed in age order, youngest first, and the oldest is cut last or the whole cave sulks. Every ten seconds the affineur taps a rind and listens: stand in a shelf ring and your dash returns with the hollow knock. Cut early and the paste is chalk, wait too long and it ammonias. Fourteen bones, fast charges between the shelves.",
    "phases": ["turn the wheels", "brush the rinds", "cut oldest last"],
    "props": ["spruce shelves", "cheese wheels", "rind brushes", "tasting table"]
  },
  "system": {
    "kind": "cheese-cave-tasting",
    "interval": 10,
    "label": "🧀 Cheese Cave Tasting"
  }
};
