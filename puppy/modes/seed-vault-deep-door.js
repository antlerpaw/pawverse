// New era handcrafted per-mode rules file (rewrite batch 15, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "seed-vault-deep-door",
  "name": "🌱 Seed Vault Deep Door",
  "desc": "Behind the deep door every seed sleeps cold and safe. Night, extra hearts, collect 11 quietly.",
  "family": "seed-vault-deep-door",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "night": true,
    "goldenChance": 0.25
  },
  "rules": {
    "objective": "Collect bones in the seed-vault-deep-door arena while 5 deer defend the meadow and the special system below keeps changing the route. Behind the deep door every seed sleeps cold and safe. Night, extra hearts, collect 11 quietly.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D seed-vault-deep-door map geometry stands in the three.js meadow: round vault door set in the mountain, seed drawer wall with brass labels, cold blue lamps along the tunnel, snow drift rings at the threshold. 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Behind the deep door every seed sleeps cold and safe, and the night shift collects eleven bones quietly with eight hearts in reserve. Golden bones glint like labelled packets. Every ten seconds the vault keeper cycles the airlock: be at the deep door ring when it sighs open and she returns your dash, calms the five deer and the cold air shields you. Wander the dark tunnel at the wrong moment and the herd does inventory on you.",
    "phases": [
      "airlock: return to the deep door ring",
      "inventory: sweep golden bones in the dark",
      "deep sleep: let the calmed herd graze"
    ],
    "props": [
      "round vault door set in the mountain",
      "seed drawer wall with brass labels",
      "cold blue lamps along the tunnel",
      "snow drift rings at the threshold"
    ]
  },
  "system": {
    "kind": "seed-vault-deep-door",
    "interval": 10,
    "label": "🌱 Seed Vault Deep Door"
  }
};
