// New era handcrafted per-mode rules file (rewrite batch 51, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "carousel-horse-restoration-barn",
  "name": "🎠 Carousel Horse Restoration Barn",
  "desc": "The carousel horses in the restoration barn watch the herd with fresh glass eyes. Collect 13 bones while 6 deer charge past the jumper horse blank.",
  "family": "carousel-horse-restoration-barn",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.06,
    "playerSpeed": 1.05,
    "deerSpeed": 0.95,
    "chargeEvery": 0.89,
    "chargeSpeed": 1.01,
    "telegraph": 0.91,
    "invuln": 2,
    "internEvery": 10
  },
  "rules": {
    "objective": "Collect 13 bones in the carousel-horse-restoration-barn arena while 6 deer defend the meadow and the special system below keeps changing the route. The carousel horses in the restoration barn watch the herd with fresh glass eyes. Collect 13 bones while 6 deer charge past the jumper horse blank.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D carousel horse restoration barn: jumper horse blanks, glass eyes, paint pots and a brass pole. 6 bones on the field, dash cooldown 1.06 seconds and deer charge telegraph 0.91 seconds.",
    "special": "Horse restored: every eight seconds a carousel horse loses its shine on the pole, stand in a paint ring to touch up the dapples, the glass eyes gleam, your dash returns and the barn smells of varnish.",
    "phases": [
      "horse restored",
      "horse restored",
      "herd calmed"
    ],
    "props": [
      "jumper horse blanks",
      "glass eyes",
      "paint pots and a brass pole"
    ]
  },
  "system": {
    "kind": "carousel-horse-restoration-barn",
    "interval": 8,
    "label": "🎠 Carousel Horse Restoration Barn"
  }
};
