// New era handcrafted per-mode rules file (rewrite batch 48, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "stunt-kite-repair-hangar",
  "name": "🪁 Stunt Kite Repair Hangar",
  "desc": "The stunt kite hangar fixes sails the herd keeps flying into. Collect 16 bones while 8 deer charge past the sail ripstop patch roll.",
  "family": "stunt-kite-repair-hangar",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.1,
    "playerSpeed": 1.06,
    "deerSpeed": 0.97,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.03,
    "telegraph": 0.88,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 16 bones in the stunt-kite-repair-hangar arena while 8 deer defend the meadow and the special system below keeps changing the route. The stunt kite hangar fixes sails the herd keeps flying into. Collect 16 bones while 8 deer charge past the sail ripstop patch roll.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D stunt kite repair hangar: patched delta sails, a ripstop patch roll, spar tubes and a line winder wall. 7 bones on the field, dash cooldown 1.10 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Slack line: every seven seconds a gust slams the hangar doors and every kite dives at once, stand in a spar ring to slack the lines, the kites stall soft, your dash returns and the doors settle. Sixteen bones, eight hearts, mind the dive.",
    "phases": [
      "kites diving",
      "lines slack",
      "doors settling"
    ],
    "props": [
      "delta sails",
      "patch roll",
      "spar tubes",
      "line winders"
    ]
  },
  "system": {
    "kind": "stunt-kite-repair-hangar",
    "interval": 7,
    "label": "🪁 Stunt Kite Repair Hangar"
  }
};
