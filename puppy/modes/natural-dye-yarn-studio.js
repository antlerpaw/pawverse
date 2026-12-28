// New era handcrafted per-mode rules file (rewrite batch 47, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "natural-dye-yarn-studio",
  "name": "🧶 Natural Dye Yarn Studio",
  "desc": "The natural dye studio colours yarn with madder, indigo and pure deer chaos. Collect 15 bones while 7 deer charge past the madder root dye pot.",
  "family": "natural-dye-yarn-studio",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.14,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.87,
    "chargeSpeed": 1.01,
    "telegraph": 0.90,
    "invuln": 2.0
},
  "rules": {
  "objective": "Collect 15 bones in the natural-dye-yarn-studio arena while 7 deer defend the meadow and the special system below keeps changing the route. The natural dye studio colours yarn with madder, indigo and pure deer chaos. Collect 15 bones while 7 deer charge past the madder root dye pot.",
  "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D natural dye yarn studio: madder root dye pots, indigo vat, skein drying lines and a mordant shelf. 7 bones on the field, dash cooldown 1.14 seconds and deer charge telegraph 0.90 seconds.",
  "special": "Madder boil: every eight seconds the dye pot boils over red and the herd charges through the steam, stand in a skein ring to lift the yarn clear, the pot calms, your dash returns and the colour deepens. Fifteen bones, seven hearts, mind the boil over.",
  "phases": [
    "pot boiling over",
    "yarn lifted",
    "colour deepening"
],
  "props": [
    "dye pots",
    "indigo vat",
    "drying lines",
    "mordant shelf"
]
},
  "system": {
    "kind": "natural-dye-yarn-studio",
    "interval": 8,
    "label": "🧶 Natural Dye Yarn Studio"
  }
};
