// New era handcrafted per-mode rules file (rewrite batch 43, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
    "id": "porcelain-kiln-yard",
  "name": "🔥 Porcelain Kiln Yard",
  "desc": "Kiln heat makes the porcelain kiln yard herd glossy, fragile and furious. Collect 15 bones while 7 deer charge past the glaze dipping vat.",
  "family": "porcelain-kiln-yard",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.87,
    "chargeSpeed": 1.01,
    "telegraph": 0.9,
    "invuln": 2,
    "internEvery": 9
  },
  "rules": {
    "objective": "Collect 15 bones in the porcelain-kiln-yard arena while 7 deer defend the meadow and the special system below keeps changing the route. Kiln heat makes the porcelain kiln yard herd glossy, fragile and furious. Collect 15 bones while 7 deer charge past the glaze dipping vat.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D porcelain kiln yard: a brick bottle kiln with chimney, glaze dipping vats, ware boards of white vases and a pyrometer post. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Kiln heat glaze rush: every nine seconds the kiln breathes heat and the glossy herd charges before the glaze sets, stand in a vat ring to dip the last vase, the kiln sighs, your dash returns and the yard cools a degree. Fifteen bones, seven hearts, and the intern keeps the fire.",
    "phases": [
      "kiln breathing",
      "vase dipped",
      "yard cooling"
    ],
    "props": [
      "bottle kiln",
      "glaze vats",
      "ware boards",
      "pyrometer post"
    ]
  },
  "system": {
    "kind": "porcelain-kiln-yard",
    "interval": 9,
    "label": "🔥 Porcelain Kiln Yard"
  }
};
