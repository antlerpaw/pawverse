// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "orchid-house-mist-round",
  "name": "🌸 Orchid House Mist Round",
  "desc": "Mist the orchids before the glasshouse heats up. Fog, mirror controls, collect 12.",
  "family": "orchid-house-mist-round",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "fog": [15003878, 7, 36],
    "mirror": true
  },
  "rules": {
    "objective": "Collect bones in the orchid-house-mist-round arena while 6 deer defend the meadow and the special system below keeps changing the route. Mist the orchids before the glasshouse heats up. Fog, mirror controls, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D orchid-house-mist-round map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Mist the orchids before the glasshouse heats up, in fog, with mirror controls, because the glasshouse is also a funhouse apparently. Mist rings hang under the spray lines between the orchid benches. Be in a mist ring when the spray bell sounds and the head gardener returns your dash, soaked and grateful. The mirror is the real boss here: left is right, the deer know it, and twelve bones is a long way when your own paws argue with you."
  },
  "system": {
    "kind": "orchid-house-mist-round",
    "interval": 9,
    "label": "🌸 Orchid House Mist Round"
  }
};
