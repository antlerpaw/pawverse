// New era handcrafted per-mode rules file (rewrite batch 29, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "photo-conservation-lab",
  "name": "🖼️ Photo Conservation Lab",
  "desc": "Glass plates and cotton gloves cover the benches of the conservation lab. Collect 12 bones before they expire after 13 seconds and respawn elsewhere.",
  "family": "photo-conservation-lab",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 0.95,
    "deerSpeed": 0.9,
    "chargeEvery": 1.0,
    "chargeSpeed": 0.95,
    "telegraph": 1.0,
    "invuln": 2.4,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 13
  },
  "rules": {
    "objective": "Collect 12 bones in the photo-conservation-lab arena while 5 deer defend the meadow and the special system below keeps changing the route. Glass plates and cotton gloves cover the benches of the conservation lab. Collect 12 bones before they expire after 13 seconds and respawn elsewhere.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D conservation lab: glass plate benches, cotton glove trays, a light table and negative storage shelves. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 1 seconds, bones expire after 13 seconds.",
    "special": "Check the plate: every ten seconds the light table hums and a glass plate is lifted to the lamp, stand in a bench ring to log the emulsion and your dash returns. Twelve bones, each gone after thirteen seconds.",
    "phases": [
      "light table humming",
      "plate lifted",
      "emulsion logged"
    ],
    "props": [
      "glass plate benches",
      "glove trays",
      "light table",
      "negative shelves"
    ]
  },
  "system": {
    "kind": "photo-conservation-lab",
    "interval": 10,
    "label": "🖼️ Photo Conservation Lab"
  }
};
