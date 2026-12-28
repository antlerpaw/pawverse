// New era handcrafted per-mode rules file (rewrite batch 42, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "kintsugi-bowl-workshop",
  "name": "🏺 Kintsugi Bowl Workshop",
  "desc": "The herd cracked every bowl in the kintsugi bowl workshop and now guards the gold seams. Collect 12 bones while 5 deer charge past the gold seam bench.",
  "family": "kintsugi-bowl-workshop",
  "params": {
      "deer": 5,
      "hearts": 6,
      "bonesToWin": 12,
      "boneCount": 5,
      "dashCd": 1.2,
      "playerSpeed": 0.99,
      "deerSpeed": 0.91,
      "chargeEvery": 0.93,
      "chargeSpeed": 0.97,
      "telegraph": 0.95,
      "invuln": 2.1,
      "goldenChance": 0.3,
      "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 12 bones in the kintsugi-bowl-workshop arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd cracked every bowl in the kintsugi bowl workshop and now guards the gold seams. Collect 12 bones while 5 deer charge past the gold seam bench.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D kintsugi bowl workshop: A gold seam bench with cracked bowls in a row, lacquer pots, gold powder in a shell dish and a humidity cabinet with glass doors. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Gold seam curing: every nine seconds the lacquer seams tack and the herd charges to inspect every cracked bowl at once, stand in a bench ring to dust the seam with gold, the seam shines, your dash returns and the herd sits admiring its own breakage. Twelve bones, six hearts, and the golden bones are seam gold.",
    "phases": ["lacquer tacking", "seam dusted gold", "bowls shining"],
    "props": ["gold seam bench", "cracked bowls", "lacquer pots", "humidity cabinet"]
  },
  "system": {
    "kind": "kintsugi-bowl-workshop",
    "interval": 9,
    "label": "🏺 Kintsugi Bowl Workshop"
  }
};
