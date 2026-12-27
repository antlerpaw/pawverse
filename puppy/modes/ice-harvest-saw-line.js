// New era handcrafted per-mode rules file (rewrite batch 18, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-harvest-saw-line",
  "name": "🧊 Ice Harvest Saw Line",
  "desc": "Saw the frozen pond into blocks and haul them before noon. Bones expire in 11s, collect 13, deer slide on the cut lines.",
  "family": "ice-harvest-saw-line",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1.06,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect bones in the ice-harvest-saw-line arena while 6 deer defend the meadow and the special system below keeps changing the route. Saw the frozen pond into blocks and haul them before noon. Bones expire in 11s, collect 13, deer slide on the cut lines.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D frozen pond with saw cut lines, ice blocks, hauling sled and snow banks stands in the three.js meadow. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ice harvesters score the pond, saw along the lines and float blocks to the channel before the noon sun softens the edges, and a bone left on the ice is gone in eleven seconds. Every ten seconds the saw crew calls the line: stand in a cut line ring and your dash returns while the herd slides past on the slick cuts. Dawdle admiring the blocks and six deer charge down the saw lines. Thirteen bones, fast paws, haul before noon.",
    "phases": [
      "score: lines across the pond",
      "saw: blocks in the channel",
      "haul: rings on the cut lines"
    ],
    "props": [
      "saw cut lines on pond ice",
      "stacked clear ice blocks",
      "hauling sled and tongs",
      "cut line rings on the ice"
    ]
  },
  "system": {
    "kind": "ice-harvest-saw-line",
    "interval": 10,
    "label": "🧊 Ice Harvest Saw Line"
  }
};
