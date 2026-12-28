// New era handcrafted per-mode rules file (rewrite batch 43, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
    "id": "llms-reading-room",
  "name": "📄 Llms Reading Room",
  "desc": "Agents read the herd summary in the llms reading room and still walk into charges. Collect 14 bones while 6 deer charge past the markdown header desk.",
  "family": "llms-reading-room",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 0.98,
    "deerSpeed": 0.93,
    "chargeEvery": 0.89,
    "chargeSpeed": 0.99,
    "telegraph": 0.92,
    "invuln": 2,
    "fog": [
      13687016,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect 14 bones in the llms-reading-room arena while 6 deer defend the meadow and the special system below keeps changing the route. Agents read the herd summary in the llms reading room and still walk into charges. Collect 14 bones while 6 deer charge past the markdown header desk.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D llms reading room: a markdown header desk, summary scroll shelves, a context window arch and reading lamps in foggy lamplight. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Summary skim stampede: every ten seconds the agents skim the herd summary and walk straight into the charges it warned about, stand in a desk ring to read the whole header, the lamps steady, your dash returns and the room actually reads. Fourteen bones, six hearts, and the fog is context.",
    "phases": [
      "summary skimmed",
      "header read",
      "room reading"
    ],
    "props": [
      "markdown header desk",
      "summary shelves",
      "context arch",
      "reading lamps"
    ]
  },
  "system": {
    "kind": "llms-reading-room",
    "interval": 10,
    "label": "📄 Llms Reading Room"
  }
};
