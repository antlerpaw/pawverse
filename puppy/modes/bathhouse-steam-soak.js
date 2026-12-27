// New era handcrafted per-mode rules file (rewrite batch 14, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bathhouse-steam-soak",
  "name": "♨️ Bathhouse Steam Soak",
  "desc": "Steam, hot pool, cold plunge courage. Fog, slow deer, extra hearts, collect 11.",
  "family": "bathhouse-steam-soak",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.7,
    "playerSpeed": 1,
    "deerSpeed": 0.82,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.25,
    "goldenValue": 3,
    "fog": [
      15266034,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect bones in the bathhouse-steam-soak arena while 5 deer defend the meadow and the special system below keeps changing the route. Steam, hot pool, cold plunge courage. Fog, slow deer, extra hearts, collect 11.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bathhouse-steam-soak map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Steam, hot pool, cold plunge courage, and the herd pretending it booked the whole bathhouse. Fog, slow deer, extra hearts, eleven bones in the steam. Be at a pool ring when the bath bell sounds and the attendant returns your dash. Towels are provided, dignity is not guaranteed."
  },
  "system": {
    "kind": "bathhouse-steam-soak",
    "interval": 8,
    "label": "♨️ Bathhouse Steam Soak"
  }
};
