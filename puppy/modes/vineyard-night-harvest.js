// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "vineyard-night-harvest",
  "name": "🍇 Vineyard Night Harvest",
  "desc": "Night harvest under lamps, cool grapes, quiet rows. Night, golden bones, collect 14.",
  "family": "vineyard-night-harvest",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.4,
    "goldenValue": 3,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the vineyard-night-harvest arena while 6 deer defend the meadow and the special system below keeps changing the route. Night harvest under lamps, cool grapes, quiet rows. Night, golden bones, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D vineyard-night-harvest map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Night harvest under lamps, cool grapes, quiet rows, and a herd that has been waiting all season for this exact evening. Lamp rings glow between the vine rows where the picking crates stack up. Be in a lamp ring when the harvest bell sounds and the vintner returns your dash with a crate of the good grapes. Golden bones hide in the rows like late clusters, fourteen to collect, and the dark between lamps is where the deer do their best work."
  },
  "system": {
    "kind": "vineyard-night-harvest",
    "interval": 10,
    "label": "🍇 Vineyard Night Harvest"
  }
};
