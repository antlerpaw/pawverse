// New era handcrafted per-mode rules file (rewrite batch 17, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "flax-retting-pond",
  "name": "🌾 Flax Retting Pond",
  "desc": "Bundles soak in the pond and the whole meadow smells of it. Mirror controls, bones expire in 11s, collect 13.",
  "family": "flax-retting-pond",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "mirror": true,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect bones in the flax-retting-pond arena while 6 deer defend the meadow and the special system below keeps changing the route. Bundles soak in the pond and the whole meadow smells of it. Mirror controls, bones expire in 11s, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D retting pond with weighted flax bundles, boardwalks and mirror-still water stands in the three.js meadow. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Retting is controlled rot: bundles soak until the fibres slip free, and the pond mirror flips your controls while bones expire in eleven seconds. Every ten seconds the retting bell rings: be on a boardwalk ring and the flax keeper returns your dash and calms the herd. Chase expiring bones through the bundles with mirrored steering and the herd reads your reflection better than you do. Thirteen bones before the smell wins.",
    "phases": [
      "soak: mirrored bones expire fast",
      "bell: boardwalk rings",
      "lift: cross the calmed herd"
    ],
    "props": [
      "weighted flax bundles in the pond",
      "boardwalks over still water",
      "retting rings on the bank",
      "bundle stacks drying"
    ]
  },
  "system": {
    "kind": "flax-retting-pond",
    "interval": 10,
    "label": "🌾 Flax Retting Pond"
  }
};
