// New era handcrafted per-mode rules file (rewrite batch 30, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sourdough-bakery-dawn",
  "name": "🍞 Sourdough Bakery Dawn",
  "desc": "The herd has claimed the sourdough bakery at dawn and the first starter jar is now a deer throne. Collect 13 bones while 6 deer charge past the proofing basket.",
  "family": "sourdough-bakery-dawn",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.25,
    "playerSpeed": 1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.1,
    "goldenValue": 2,
    "goldenChance": 0.35
  },
  "rules": {
    "objective": "Collect 13 bones in the sourdough-bakery-dawn arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the sourdough bakery at dawn and the first starter jar is now a deer throne. Collect 13 bones while 6 deer charge past the proofing basket.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D sourdough bakery: proofing baskets in cane rows, the deck oven glowing at dawn and starter jars bubbling on the bench. 6 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.9 seconds, golden bones worth 2 by the oven mouth.",
    "special": "Feed the starter: every ten seconds the starter jar bubbles over and the oven timer dings, stand in a bench ring to feed it flour and water and your dash returns. Thirteen bones, seven hearts, and golden bones worth two in the dawn bake.",
    "phases": [
      "starter bubbling",
      "oven dinging",
      "starter fed"
],
    "props": [
      "proofing baskets",
      "deck oven",
      "starter jars",
      "flour sacks"
]
  },
  "system": {
    "kind": "sourdough-bakery-dawn",
    "interval": 10,
    "label": "🍞 Sourdough Bakery Dawn"
  }
};
