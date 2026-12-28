// New era handcrafted per-mode rules file (rewrite batch 50, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "honeycomb-uncapping-room",
  "name": "🍯 Honeycomb Uncapping Room",
  "desc": "The honeycomb uncapping room smells of summer and the herd has sticky antlers. Collect endless bones while 8 deer charge past the uncapping knife bath.",
  "family": "honeycomb-uncapping-room",
  "params": {
    "deer": 8,
    "hearts": 9,
    "bonesToWin": Infinity,
    "boneCount": 8,
    "dashCd": 1.08,
    "playerSpeed": 1.07,
    "deerSpeed": 0.98,
    "chargeEvery": 0.83,
    "chargeSpeed": 1.04,
    "telegraph": 0.88,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the honeycomb-uncapping-room arena while 8 deer defend the meadow and the special system below keeps changing the route. The honeycomb uncapping room smells of summer and the herd has sticky antlers. Collect endless bones while 8 deer charge past the uncapping knife bath.",
    "win": "Endless survival: there is no bone target, survive the rising herd. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 9 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D honeycomb uncapping room: capped honey frames, a hot uncapping knife bath, wax cappings and a settling tank. 8 bones on the field, dash cooldown 1.08 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Comb uncapped: every eight seconds wax cappings slide and stick to every antler, stand in a knife-bath ring to slice the comb clean, honey runs gold, your dash returns and the room smells of summer.",
    "phases": [
      "cappings sliding",
      "comb uncapped",
      "honey running"
    ],
    "props": [
      "honey frames",
      "knife bath",
      "wax cappings",
      "settling tank"
    ]
  },
  "system": {
    "kind": "honeycomb-uncapping-room",
    "interval": 8,
    "label": "🍯 Honeycomb Uncapping Room"
  }
};
