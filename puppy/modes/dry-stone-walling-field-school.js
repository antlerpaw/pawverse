// New era handcrafted per-mode rules file (rewrite batch 47, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "dry-stone-walling-field-school",
  "name": "🪨 Dry Stone Walling Field School",
  "desc": "The dry stone walling school builds walls with no mortar and the herd tests every one. Collect 15 bones while 7 deer charge past the walling hammer rack.",
  "family": "dry-stone-walling-field-school",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.12,
    "playerSpeed": 1.03,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.89,
    "invuln": 2.0
},
  "rules": {
  "objective": "Collect 15 bones in the dry-stone-walling-field-school arena while 7 deer defend the meadow and the special system below keeps changing the route. The dry stone walling school builds walls with no mortar and the herd tests every one. Collect 15 bones while 7 deer charge past the walling hammer rack.",
  "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D dry stone walling field school: practice wall lines, through stones, a walling hammer rack and hearting rubble piles. 7 bones on the field, dash cooldown 1.12 seconds and deer charge telegraph 0.89 seconds.",
  "special": "Through stone set: every seven seconds the herd leans on the practice wall and loose hearting shifts, stand in a stone ring to set a through stone, the wall locks together, your dash returns and the course rises. Fifteen bones, seven hearts, mind the shifting hearting.",
  "phases": [
    "hearting shifting",
    "through stone set",
    "wall locking"
],
  "props": [
    "wall lines",
    "through stones",
    "hammer rack",
    "hearting piles"
]
},
  "system": {
    "kind": "dry-stone-walling-field-school",
    "interval": 7,
    "label": "🪨 Dry Stone Walling Field School"
  }
};
