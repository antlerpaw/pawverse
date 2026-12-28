// New era handcrafted per-mode rules file (rewrite batch 49, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "leaded-glass-came-workshop",
  "name": "🪟 Leaded Glass Came Workshop",
  "desc": "Sun through the leaded glass workshop paints the herd in cathedral colours. Collect 14 bones while 6 deer charge past the lead came coil.",
  "family": "leaded-glass-came-workshop",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.18,
    "playerSpeed": 1.01,
    "deerSpeed": 0.93,
    "chargeEvery": 0.91,
    "chargeSpeed": 0.99,
    "telegraph": 0.93,
    "invuln": 2.1,
    "fog": [
      14674141,
      7,
      32
    ]
  },
  "rules": {
    "objective": "Collect 14 bones in the leaded-glass-came-workshop arena while 6 deer defend the meadow and the special system below keeps changing the route. Sun through the leaded glass workshop paints the herd in cathedral colours. Collect 14 bones while 6 deer charge past the lead came coil.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D leaded glass came workshop: coloured glass sheets, lead came coils, a glazing bench and cement brushes. 6 bones on the field, dash cooldown 1.18 seconds and deer charge telegraph 0.93 seconds.",
    "special": "Came closed: every eight seconds the herd rattles the panel and glass pieces scatter, stand in a glazing ring to close the came, the panel sets, your dash returns and cathedral colours line up.",
    "phases": [
      "panel rattling",
      "came closed",
      "panel setting"
    ],
    "props": [
      "glass sheets",
      "came coils",
      "glazing bench",
      "cement brushes"
    ]
  },
  "system": {
    "kind": "leaded-glass-came-workshop",
    "interval": 8,
    "label": "🪟 Leaded Glass Came Workshop"
  }
};
