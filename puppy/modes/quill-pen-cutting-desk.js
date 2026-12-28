// New era handcrafted per-mode rules file (rewrite batch 50, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "quill-pen-cutting-desk",
  "name": "🪶 Quill Pen Cutting Desk",
  "desc": "Every quill on the cutting desk is sharpened for a letter the herd will never send. Collect 16 bones while 7 deer charge past the goose feather bundle.",
  "family": "quill-pen-cutting-desk",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.14,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.01,
    "telegraph": 0.9,
    "invuln": 2.1,
    "fog": [
      14214378,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect 16 bones in the quill-pen-cutting-desk arena while 7 deer defend the meadow and the special system below keeps changing the route. Every quill on the cutting desk is sharpened for a letter the herd will never send. Collect 16 bones while 7 deer charge past the goose feather bundle.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D quill pen cutting desk: goose feather bundles, a penknife strop, ink pots and trimmed nibs in a rack. 7 bones on the field, dash cooldown 1.14 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Nib trimmed: every eight seconds hooves snap the quill tips and feathers scatter, stand in a knife ring to trim the nib, the point writes fine, your dash returns and the letter stays unsent.",
    "phases": [
      "feathers splitting",
      "nib trimmed",
      "ink drying"
    ],
    "props": [
      "feather bundles",
      "penknife strop",
      "ink pots",
      "nib rack"
    ]
  },
  "system": {
    "kind": "quill-pen-cutting-desk",
    "interval": 8,
    "label": "🪶 Quill Pen Cutting Desk"
  }
};
