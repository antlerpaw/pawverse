// New era handcrafted per-mode rules file (rewrite batch 49, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bobbin-lace-pillow-school",
  "name": "🧵 Bobbin Lace Pillow School",
  "desc": "The bobbin lace school counts crossings in whispers and the herd counts in thunder. Collect 14 bones while 6 deer charge past the pricking pattern card.",
  "family": "bobbin-lace-pillow-school",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.19,
    "playerSpeed": 1,
    "deerSpeed": 0.94,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.92,
    "invuln": 2.1,
    "goldenChance": 0.3,
    "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 14 bones in the bobbin-lace-pillow-school arena while 6 deer defend the meadow and the special system below keeps changing the route. The bobbin lace school counts crossings in whispers and the herd counts in thunder. Collect 14 bones while 6 deer charge past the pricking pattern card.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bobbin lace pillow school: lace pillows, pricking pattern cards, bobbin pairs and pin cushions. 6 bones on the field, dash cooldown 1.19 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Crossing counted: every eight seconds the herd tangles the bobbins and crossings scatter, stand in a pricking ring to count the crossing, the pairs settle, your dash returns and the lace holds its pattern.",
    "phases": [
      "bobbins tangled",
      "crossing counted",
      "pairs settling"
    ],
    "props": [
      "lace pillows",
      "pricking cards",
      "bobbin pairs",
      "pin cushions"
    ]
  },
  "system": {
    "kind": "bobbin-lace-pillow-school",
    "interval": 8,
    "label": "🧵 Bobbin Lace Pillow School"
  }
};
