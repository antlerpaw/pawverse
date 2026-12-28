// New era handcrafted per-mode rules file (rewrite batch 38, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "orchid-greenhouse",
  "name": "🌸 Orchid Greenhouse",
  "desc": "Mist, blooms and antlers: the orchid greenhouse herd charges very gently, for deer. Collect 17 bones while 8 deer charge past the mist nozzle row.",
  "family": "orchid-greenhouse",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.04,
    "deerSpeed": 0.94,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.98,
    "invuln": 2.1,
    "fog": [
      13163720,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 17 bones in the orchid-greenhouse arena while 8 deer defend the meadow and the special system below keeps changing the route. Mist, blooms and antlers: the orchid greenhouse herd charges very gently, for deer. Collect 17 bones while 8 deer charge past the mist nozzle row.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D orchid greenhouse in mist: glass roof ribs over hanging baskets, a mist nozzle row dripping onto bark benches, phalaenopsis spikes in clay pots and a rain barrel by the louvre vent. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.98 seconds.",
    "special": "Mist cycle: every nine seconds the nozzles hiss and humidity fog thickens until the blooms vanish, stand in a bench ring to crack the louvre vent and vent the house clear again, and your dash returns while the herd shakes mist off its antlers and calms. Seventeen bones, eight hearts, and the fog is a timer you can read by how far the nozzle row reaches.",
    "phases": [
      "nozzles hissing",
      "louvre vented",
      "blooms clear"
    ],
    "props": [
      "mist nozzle row",
      "hanging orchid baskets",
      "bark benches",
      "rain barrel"
    ]
  },
  "system": {
    "kind": "orchid-greenhouse",
    "interval": 9,
    "label": "🌸 Orchid Greenhouse"
  }
};
