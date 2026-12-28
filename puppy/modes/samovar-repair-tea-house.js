// New era handcrafted per-mode rules file (rewrite batch 45, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "samovar-repair-tea-house",
  "name": "🫖 Samovar Repair Tea House",
  "desc": "Tea is always ready at the samovar repair tea house, but the herd drinks first and charges second. Collect 14 bones while 6 deer charge past the brass chimney pipe.",
  "family": "samovar-repair-tea-house",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.20,
    "playerSpeed": 1.01,
    "deerSpeed": 0.93,
    "chargeEvery": 0.90,
    "chargeSpeed": 0.99,
    "telegraph": 0.93,
    "invuln": 2.1
},
  "rules": {
  "objective": "Collect 14 bones in the samovar-repair-tea-house arena while 6 deer defend the meadow and the special system below keeps changing the route. Tea is always ready at the samovar repair tea house, but the herd drinks first and charges second. Collect 14 bones while 6 deer charge past the brass chimney pipe.",
  "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D samovar repair tea house: a brass samovar row, a chimney pipe rack, tea glass shelves and a repair bench. 6 bones on the field, dash cooldown 1.20 seconds and deer charge telegraph 0.93 seconds.",
  "special": "First pour rush: every nine seconds the biggest samovar sings and the herd charges to drink first, stand in a glass ring to pour the herd a round, the singing settles to a hum, your dash returns and the tea house is yours. Fourteen bones, seven hearts, and tea is always ready.",
  "phases": [
    "samovar singing",
    "herd poured",
    "tea humming"
],
  "props": [
    "samovars",
    "chimney pipes",
    "tea glasses",
    "repair bench"
]
},
  "system": {
    "kind": "samovar-repair-tea-house",
    "interval": 9,
    "label": "🫖 Samovar Repair Tea House"
  }
};
