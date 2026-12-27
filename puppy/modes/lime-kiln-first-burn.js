// New era handcrafted per-mode rules file (rewrite batch 18, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "lime-kiln-first-burn",
  "name": "🏭 Lime Kiln First Burn",
  "desc": "First burn of the season, heat shimmer over the yard. Charge speed up, collect 13, keep paws clear.",
  "family": "lime-kiln-first-burn",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.25,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the lime-kiln-first-burn arena while 6 deer defend the meadow and the special system below keeps changing the route. First burn of the season, heat shimmer over the yard. Charge speed up, collect 13, keep paws clear.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D lime kiln yard with a stone kiln cone, limestone piles, draw arch and heat shimmer stands in the three.js meadow. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Limestone burned hot enough drives off carbon dioxide and leaves quicklime that slakes violently in water, so the first burn is watched like a kettle about to sing. Every ten seconds the kiln keeper opens the draw arch: dash a yard ring as the heat shimmers and your dash returns while the herd backs off the hot ground. Linger by the limestone piles and six deer charge faster than usual across the yard. Thirteen bones, six hearts, paws clear of the arch.",
    "phases": [
      "charge: limestone into the cone",
      "burn: heat shimmer rising",
      "draw: dash the yard rings"
    ],
    "props": [
      "stone lime kiln cone",
      "limestone piles and barrows",
      "draw arch with glow",
      "yard rings by the arch"
    ]
  },
  "system": {
    "kind": "lime-kiln-first-burn",
    "interval": 10,
    "label": "🏭 Lime Kiln First Burn"
  }
};
