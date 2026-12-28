// New era handcrafted per-mode rules file (rewrite batch 45, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "amber-polishing-beach-hut",
  "name": "🟠 Amber Polishing Beach Hut",
  "desc": "A deer is trapped in amber at the amber polishing beach hut, and its cousins want revenge. Collect 14 bones while 6 deer charge past the raw amber sorting tray.",
  "family": "amber-polishing-beach-hut",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.20,
    "playerSpeed": 1.00,
    "deerSpeed": 0.95,
    "chargeEvery": 0.89,
    "chargeSpeed": 1.01,
    "telegraph": 0.91,
    "invuln": 2.1,
    "goldenChance": 0.30,
    "goldenValue": 2
},
  "rules": {
  "objective": "Collect 14 bones in the amber-polishing-beach-hut arena while 6 deer defend the meadow and the special system below keeps changing the route. A deer is trapped in amber at the amber polishing beach hut, and its cousins want revenge. Collect 14 bones while 6 deer charge past the raw amber sorting tray.",
  "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D amber polishing beach hut: a raw amber sorting tray, a polishing wheel, specimen jars and a beachcomber shelf. 6 bones on the field, dash cooldown 1.20 seconds and deer charge telegraph 0.91 seconds.",
  "special": "Trapped deer glint: every eight seconds the amber deer catches the light and its cousins charge the sorting tray, stand in a jar ring to polish the trapped cousin free of glare, the glint fades, your dash returns and the hut smells of pine resin. Fourteen bones, seven hearts, golden bones hide in the amber.",
  "phases": [
    "amber glinting",
    "cousin polished",
    "resin calm"
],
  "props": [
    "sorting tray",
    "polishing wheel",
    "specimen jars",
    "beach shelf"
]
},
  "system": {
    "kind": "amber-polishing-beach-hut",
    "interval": 8,
    "label": "🟠 Amber Polishing Beach Hut"
  }
};
