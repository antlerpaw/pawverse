// New era handcrafted per-mode rules file (rewrite batch 40, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tide-gauge-station",
  "name": "🌊 Tide Gauge Station",
  "desc": "The tide gauge station herd charges exactly on the turn of the tide, every single time. Collect 17 bones while 8 deer charge past the float well cover.",
  "family": "tide-gauge-station",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 8,
    "dashCd": 1.15,
    "playerSpeed": 1.06,
    "deerSpeed": 0.98,
    "chargeEvery": 0.82,
    "chargeSpeed": 1.04,
    "telegraph": 0.88,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 17 bones in the tide-gauge-station arena while 8 deer defend the meadow and the special system below keeps changing the route. The tide gauge station herd charges exactly on the turn of the tide, every single time. Collect 17 bones while 8 deer charge past the float well cover.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tide gauge station on the harbour wall: a stilling well with its float, a chart drum drawing the tide curve in ink, a brass tide staff bolted to the pier and the float well cover chained open beside the hut. 8 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Tide turn: every eight seconds the float hits the turn of the tide and the whole herd charges exactly on the slack water, stand in a gauge ring to read the staff and log the height, the curve flattens, your dash returns and the deer wait for the next turn like punctual ferrymen. Seventeen bones, eight hearts, and the ink drum never lies about when the surge comes.",
    "phases": [
      "tide turning",
      "height logged",
      "slack water"
    ],
    "props": [
      "float well cover",
      "stilling well",
      "chart drum",
      "brass tide staff"
    ]
  },
  "system": {
    "kind": "tide-gauge-station",
    "interval": 8,
    "label": "🌊 Tide Gauge Station"
  }
};
