// New era handcrafted per-mode rules file (rewrite batch 19, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "candle-dipping-rack",
  "name": "🕯️ Candle Dipping Rack",
  "desc": "Dip, cool, dip again until the rack glows. Night, golden bones, collect 12 by candlelight.",
  "family": "candle-dipping-rack",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.35,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the candle-dipping-rack arena while 6 deer defend the meadow and the special system below keeps changing the route. Dip, cool, dip again until the rack glows. Night, golden bones, collect 12 by candlelight.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D candle dipping shed at night with wax vat, hanging racks and rows of pale tapers stands in the three.js meadow. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Wax builds a skin per dip and slumps if dipped again too warm, so the rack glows only when dips and cooling alternate. Every ten seconds the chandler lifts the rack: stand in a vat ring and your dash returns while the herd blinks at the candlelight. Dip too eagerly between rings and golden bones melt into the vat. Twelve bones by candlelight, mind the hot wax.",
    "phases": [
      "dip: rack into the vat",
      "cool: skins setting",
      "glow: vat rings"
    ],
    "props": [
      "wax vat with ladles",
      "dipping racks of tapers",
      "cooling rails",
      "candle crates"
    ]
  },
  "system": {
    "kind": "candle-dipping-rack",
    "interval": 10,
    "label": "🕯️ Candle Dipping Rack"
  }
};
