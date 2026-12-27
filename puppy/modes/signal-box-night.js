// New era handcrafted per-mode rules file (rewrite batch 32, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "signal-box-night",
  "name": "🚦 Signal Box Night",
  "desc": "The herd has claimed the signal box at night and the lever frame is now a deer throne. Collect 14 bones while 5 deer charge past the point rod.",
  "family": "signal-box-night",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 14,
    "boneCount": 7,
    "dashCd": 1.35,
    "playerSpeed": 0.95,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.05,
    "telegraph": 0.85,
    "invuln": 2.3,
    "boneLifetime": 13
  },
  "rules": {
    "objective": "Collect 14 bones in the signal-box-night arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the signal box at night and the lever frame is now a deer throne. Collect 14 bones while 5 deer charge past the point rod.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D signal box at night: lever frame with red and green levers, point rods running into the dark, a block bell and lamp-lit diagram board. 7 bones on the field, bones expire after 13 seconds, dash cooldown 1.35 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Pull the road: every eleven seconds the block bell rings for a train that never comes, stand in a lever ring to pull the frame and your dash returns. Fourteen bones, eight hearts, and every bone expires in thirteen seconds, so the road must be set before you run it.",
    "phases": [
      "bell ringing",
      "lever pulled",
      "road set"
    ],
    "props": [
      "lever frame",
      "point rods",
      "block bell",
      "diagram board"
    ]
  },
  "system": {
    "kind": "signal-box-night",
    "interval": 11,
    "label": "🚦 Signal Box Night"
  }
};
