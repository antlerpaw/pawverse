// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cheese-cave-wheel-turn",
  "name": "🧀 Cheese Cave Wheel Turn",
  "desc": "Turn every wheel in the cool cave. Slow deer, bones scarce, collect 11 golden-leaning bones.",
  "family": "cheese-cave-wheel-turn",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 11,
    "boneCount": 4,
    "dashCd": 1.9,
    "playerSpeed": 1,
    "deerSpeed": 0.84,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the cheese-cave-wheel-turn arena while 6 deer defend the meadow and the special system below keeps changing the route. Turn every wheel in the cool cave. Slow deer, bones scarce, collect 11 golden-leaning bones.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cheese-cave-wheel-turn map geometry stands in the three.js meadow, with 4 bones on the field, dash cooldown 1.9 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Every wheel in the cool cave must be turned before the rind sets, and the herd has opinions about cheese. Wooden shelves hold the great wheels along the cave wall, and turning rings mark the cool spots where a wheel rests between flips. Be in a turning ring when the cave bell sounds and the affineur returns your dash; the deer move slowly in the cold, but bones are scarce and golden-leaning, so every trip past the shelves is planned like a heist. Eleven bones, seven hearts, patience required."
  },
  "system": {
    "kind": "cheese-cave-wheel-turn",
    "interval": 10,
    "label": "🧀 Cheese Cave Wheel Turn"
  }
};
