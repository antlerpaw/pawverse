// New era handcrafted per-mode rules file (rewrite batch 34, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tidepool-field-station",
  "name": "🦀 Tidepool Field Station",
  "desc": "The herd has claimed the tidepool field station and the anemone bucket is now a deer throne. Collect 12 bones while 5 deer charge past the saltwater sample jar.",
  "family": "tidepool-field-station",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 0.95,
    "deerSpeed": 0.9,
    "chargeEvery": 0.85,
    "chargeSpeed": 0.95,
    "telegraph": 0.85,
    "invuln": 2,
    "fog": [
      10336456,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 12 bones in the tidepool-field-station arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the tidepool field station and the anemone bucket is now a deer throne. Collect 12 bones while 5 deer charge past the saltwater sample jar.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tidepool field station in fog: rock pools with anemones, sample jars on a bench, quadrat frames and a tide staff. 5 bones on the field, fog closes the arena, dash cooldown 1.2 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Read the tide: every twelve seconds a wave slaps the rocks and the pools ripple, stand in a pool ring to log the sample and your dash returns. Twelve bones, six hearts, and five deer in the fog past the sample jar.",
    "phases": [
      "wave slapping",
      "pools rippling",
      "sample logged"
    ],
    "props": [
      "rock pools",
      "sample jars",
      "quadrat frames",
      "tide staff"
    ]
  },
  "system": {
    "kind": "tidepool-field-station",
    "interval": 12,
    "label": "🦀 Tidepool Field Station"
  }
};
