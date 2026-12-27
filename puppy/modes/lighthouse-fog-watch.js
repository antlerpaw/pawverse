// New era handcrafted per-mode rules file (rewrite batch 32, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "lighthouse-fog-watch",
  "name": "🗼 Lighthouse Fog Watch",
  "desc": "The herd has claimed the lighthouse fog watch and the rotating lens is now a deer throne. Collect 16 bones while 7 deer charge past the oil store door.",
  "family": "lighthouse-fog-watch",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 1.05,
    "deerSpeed": 0.95,
    "chargeEvery": 0.85,
    "chargeSpeed": 1,
    "telegraph": 0.95,
    "invuln": 2,
    "fog": [
      11057344,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 16 bones in the lighthouse-fog-watch arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the lighthouse fog watch and the rotating lens is now a deer throne. Collect 16 bones while 7 deer charge past the oil store door.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D lighthouse in fog: striped tower, rotating lens room, oil store door and gallery rail above grey water. 6 bones on the field, fog closes the arena, dash cooldown 1.2 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Keep the light: every ten seconds the foghorn sounds and the lens sweeps past, stand in a gallery ring to trim the lamp and your dash returns. Sixteen bones, seven hearts, and in this fog the beam is the only honest clock.",
    "phases": [
      "foghorn sounding",
      "lens sweeping",
      "lamp trimmed"
    ],
    "props": [
      "striped tower",
      "lens room",
      "oil store",
      "gallery rail"
    ]
  },
  "system": {
    "kind": "lighthouse-fog-watch",
    "interval": 10,
    "label": "🗼 Lighthouse Fog Watch"
  }
};
