// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "flax-retting-pond-bank",
  "name": "🌾 Flax Retting Pond Bank",
  "desc": "Flax sheaves ret in the pond until the fibres slip free and the herd hates the smell. Collect 16 bones while 7 deer charge past the flax sheaf bundle.",
  "family": "flax-retting-pond-bank",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.12,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.89,
    "chargeSpeed": 1.01,
    "telegraph": 0.91,
    "invuln": 2.1,
    "fog": [
      15133912,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect 16 bones in the flax-retting-pond-bank arena while 7 deer defend the meadow and the special system below keeps changing the route. Flax sheaves ret in the pond until the fibres slip free and the herd hates the smell. Collect 16 bones while 7 deer charge past the flax sheaf bundle.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D flax retting pond bank: flax sheaf bundles, retting pond crates, scutching bench. 7 bones on the field, dash cooldown 1.12 seconds and deer charge telegraph 0.91 seconds.",
    "special": "Sheaf turned: every eight seconds a flax sheaf in the retting pond rets unevenly, stand in a pond ring to roll the crate and sink the dry tops before the fibres rot through, your dash returns and the herd holds its noses.",
    "phases": [
      "sheaf turned",
      "sheaf turned",
      "herd calmed"
    ],
    "props": [
      "flax sheaf bundles",
      "retting pond crates",
      "scutching bench"
    ]
  },
  "system": {
    "kind": "flax-retting-pond-bank",
    "interval": 8,
    "label": "🌾 Flax Retting Pond Bank"
  }
};
