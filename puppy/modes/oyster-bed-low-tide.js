// New era handcrafted per-mode rules file (rewrite batch 17, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "oyster-bed-low-tide",
  "name": "🦪 Oyster Bed Low Tide",
  "desc": "Low tide exposes the beds for one short hour. Bones everywhere, collect 15 before the water returns.",
  "family": "oyster-bed-low-tide",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.8,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the oyster-bed-low-tide arena while 6 deer defend the meadow and the special system below keeps changing the route. Low tide exposes the beds for one short hour. Bones everywhere, collect 15 before the water returns.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D oyster beds at low tide with shell ridges, tide pools and a returning water line stands in the three.js meadow. 7 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Low tide gives one short hour and seven bones on the field at once, which is exactly how the herd likes it. Every ten seconds the tide bell warns the water is turning: be in a tide pool ring and the oyster keeper returns your dash and calms the herd. Greedily sweep the far beds and the returning water cuts your route home through six deer. Fifteen bones before the beds drown.",
    "phases": [
      "ebb: bones everywhere",
      "bell: tide pool rings",
      "flood: race the water line"
    ],
    "props": [
      "shell ridges across the flats",
      "tide pools with rings",
      "oyster baskets on the bank",
      "water line creeping back"
    ]
  },
  "system": {
    "kind": "oyster-bed-low-tide",
    "interval": 10,
    "label": "🦪 Oyster Bed Low Tide"
  }
};
