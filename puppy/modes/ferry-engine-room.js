// New era handcrafted per-mode rules file (rewrite batch 38, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ferry-engine-room",
  "name": "⛴️ Ferry Engine Room",
  "desc": "Below deck in the ferry engine room, the herd has claimed the warmest pipes on the boat. Collect 18 bones while 8 deer charge past the main engine telegraph.",
  "family": "ferry-engine-room",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 18,
    "boneCount": 8,
    "dashCd": 1.2,
    "playerSpeed": 1.06,
    "deerSpeed": 0.98,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 18 bones in the ferry-engine-room arena while 8 deer defend the meadow and the special system below keeps changing the route. Below deck in the ferry engine room, the herd has claimed the warmest pipes on the boat. Collect 18 bones while 8 deer charge past the main engine telegraph.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ferry engine room: the main engine block with polished cylinder heads, a brass engine telegraph on its pedestal, lagged steam pipes overhead and oil cans racked by the watertight door. 8 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Telegraph order: every seven seconds the bridge rings down a new speed on the telegraph and the bell will not stop until somebody answers it, stand in a pedestal ring to swing the handle to the ordered notch and match the reply pointer, and your dash returns while the herd steadies against the changed engine beat. Eighteen bones, eight hearts, and a missed order means the bell keeps ringing over every charge.",
    "phases": [
      "bell ringing down",
      "handle answered",
      "engine steady"
    ],
    "props": [
      "main engine block",
      "brass telegraph",
      "lagged steam pipes",
      "oil can rack"
    ]
  },
  "system": {
    "kind": "ferry-engine-room",
    "interval": 7,
    "label": "⛴️ Ferry Engine Room"
  }
};
