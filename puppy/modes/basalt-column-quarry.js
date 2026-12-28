// New era handcrafted per-mode rules file (rewrite batch 44, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "basalt-column-quarry",
  "name": "🪨 Basalt Column Quarry",
  "desc": "Hexagon columns echo every charge in the basalt column quarry. Collect 16 bones while 8 deer charge past the core sample crate.",
  "family": "basalt-column-quarry",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.05,
    "deerSpeed": 0.97,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2
},
  "rules": {
  "objective": "Collect 16 bones in the basalt-column-quarry arena while 8 deer defend the meadow and the special system below keeps changing the route. Hexagon columns echo every charge in the basalt column quarry. Collect 16 bones while 8 deer charge past the core sample crate.",
  "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D basalt column quarry: hexagonal basalt columns of graded heights, a core sample crate, a quarry crane jib and cut column drums. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.9 seconds.",
  "special": "Column echo charge: every eight seconds a charge echoes off the hexagon columns and the herd answers its own sound, stand in a drum ring to chalk the next column, the echo dies between the pillars, your dash returns and the quarry holds its breath. Sixteen bones, eight hearts, and every hoofbeat comes back twice.",
  "phases": [
    "echo building",
    "column chalked",
    "quarry quiet"
  ],
  "props": [
    "basalt columns",
    "core crate",
    "crane jib",
    "column drums"
  ]
},
  "system": {
    "kind": "basalt-column-quarry",
    "interval": 8,
    "label": "🪨 Basalt Column Quarry"
  }
};
