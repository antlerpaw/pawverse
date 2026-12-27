// New era handcrafted per-mode rules file (rewrite batch 14, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mushroom-tunnel-harvest",
  "name": "🍄 Mushroom Tunnel Harvest",
  "desc": "Harvest the tunnel beds before the market van. Bones everywhere, collect 15, calm charges.",
  "family": "mushroom-tunnel-harvest",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1.25,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the mushroom-tunnel-harvest arena while 6 deer defend the meadow and the special system below keeps changing the route. Harvest the tunnel beds before the market van. Bones everywhere, collect 15, calm charges.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mushroom-tunnel-harvest map geometry stands in the three.js meadow, with 7 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The mushroom tunnel beds fruit in the damp dark and the market van leaves at dawn. Bones are everywhere, fifteen to collect, charges stay calm in the cool air. Be at a harvest ring when the tunnel bell sounds and the grower returns your dash. The herd keeps sneezing spores and blaming the puppygirl."
  },
  "system": {
    "kind": "mushroom-tunnel-harvest",
    "interval": 8,
    "label": "🍄 Mushroom Tunnel Harvest"
  }
};
