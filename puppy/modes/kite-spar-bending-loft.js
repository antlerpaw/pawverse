// New era handcrafted per-mode rules file (rewrite batch 52, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "kite-spar-bending-loft",
  "name": "🪁 Kite Spar Bending Loft",
  "desc": "Bent spars in the kite loft remember the wind and the herd wants to fly too. Collect endless bones while 8 deer charge past the bamboo spar bundle.",
  "family": "kite-spar-bending-loft",
  "params": {
    "deer": 8,
    "hearts": 9,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.07,
    "playerSpeed": 1.07,
    "deerSpeed": 0.98,
    "chargeEvery": 0.83,
    "chargeSpeed": 1.04,
    "telegraph": 0.88,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect 18 bones in the kite-spar-bending-loft arena while 8 deer defend the meadow and the special system below keeps changing the route. Bent spars in the kite loft remember the wind and the herd wants to fly too. Collect endless bones while 8 deer charge past the bamboo spar bundle.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D kite spar bending loft: bamboo spar bundles, bending forms, kite sail cloth rolls. 8 bones on the field, dash cooldown 1.07 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Spar bent: every eight seconds a kite spar springs straight in the loft, stand in a bending ring to steam and bend it back over the form until it holds the curve, your dash returns and the herd watches the sky.",
    "phases": [
      "spar bent",
      "spar bent",
      "herd calmed"
    ],
    "props": [
      "bamboo spar bundles",
      "bending forms",
      "kite sail cloth rolls"
    ]
  },
  "system": {
    "kind": "kite-spar-bending-loft",
    "interval": 8,
    "label": "🪁 Kite Spar Bending Loft"
  }
};
