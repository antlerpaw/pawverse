// New era handcrafted per-mode rules file (rewrite batch 46, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "walnut-oil-press-barn",
  "name": "🌰 Walnut Oil Press Barn",
  "desc": "The walnut oil press barn floor is slick, fragrant and full of sliding deer. Collect 16 bones while 8 deer charge past the walnut drying rack.",
  "family": "walnut-oil-press-barn",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.10,
    "playerSpeed": 1.05,
    "deerSpeed": 0.97,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.03,
    "telegraph": 0.88,
    "invuln": 2.00
},
  "rules": {
  "objective": "Collect 16 bones in the walnut-oil-press-barn arena while 8 deer defend the meadow and the special system below keeps changing the route. The walnut oil press barn floor is slick, fragrant and full of sliding deer. Collect 16 bones while 8 deer charge past the walnut drying rack.",
  "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D walnut oil press barn: walnut drying racks, a screw oil press, oil settling jars and a slick plank floor. 7 bones on the field, dash cooldown 1.10 seconds and deer charge telegraph 0.88 seconds.",
  "special": "First press slide: every seven seconds fresh oil slicks the barn floor and the herd slides into a charge, stand in a sack ring to spread walnut meal, the floor grips again, your dash returns and the press keeps turning. Sixteen bones, eight hearts, mind the slide.",
  "phases": [
    "oil slicking",
    "meal spread",
    "floor gripping"
],
  "props": [
    "drying racks",
    "screw press",
    "settling jars",
    "plank floor"
]
},
  "system": {
    "kind": "walnut-oil-press-barn",
    "interval": 7,
    "label": "🌰 Walnut Oil Press Barn"
  }
};
