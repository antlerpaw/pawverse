// New era handcrafted per-mode rules file (rewrite batch 16, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "salt-pan-harvest",
  "name": "🧂 Salt Pan Harvest",
  "desc": "Rake the white pans before the tide returns. Bones expire in 12s, collect 13, deer leave hoofprints in the salt.",
  "family": "salt-pan-harvest",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1.06,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "boneLifetime": 12
  },
  "rules": {
    "objective": "Collect bones in the salt-pan-harvest arena while 6 deer defend the meadow and the special system below keeps changing the route. Rake the white pans before the tide returns. Bones expire in 12s, collect 13, deer leave hoofprints in the salt.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D salt-pan-harvest map geometry stands in the three.js meadow: white salt pans in a chequered grid, rakes, wheelbarrows and salt pyramids, sluice channel to the returning tide, harvest rings on the pan banks. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The tide gives twelve seconds per bone and then takes the pan back, so rake fast and read the hoofprints the six deer leave in the white crust. Thirteen bones before the water returns. Every nine seconds the sluice keeper opens the gate: be in a harvest ring on the pan banks and the brine rush returns your dash and calms the herd. Stand mid-pan admiring the pyramids and the herd salts you.",
    "phases": [
      "raking: grab bones before the tide",
      "sluice: hold a harvest ring",
      "brine rush: cross the calmed herd"
    ],
    "props": [
      "white salt pans in a chequered grid",
      "rakes, wheelbarrows and salt pyramids",
      "sluice channel to the returning tide",
      "harvest rings on the pan banks"
    ]
  },
  "system": {
    "kind": "salt-pan-harvest",
    "interval": 9,
    "label": "🧂 Salt Pan Harvest"
  }
};
