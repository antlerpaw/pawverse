// New era handcrafted per-mode rules file (rewrite batch 33, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "satellite-ground-station",
  "name": "🛰️ Satellite Ground Station",
  "desc": "The herd has claimed the satellite ground station and the dish antennas are now deer thrones. The dishes turn in patient unison, listening for a voice from very far away. Collect 14 bones while 8 deer charge past the engineer.",
  "family": "satellite-ground-station",
  "params": {
    "deer": 8,
    "hearts": 5,
    "bonesToWin": 14,
    "boneCount": 4,
    "dashCd": 1.3,
    "playerSpeed": 1.03,
    "deerSpeed": 0.98,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.03,
    "telegraph": 0.97,
    "invuln": 1.8
  },
  "rules": {
    "objective": "Collect 14 bones in the satellite-ground-station arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the satellite ground station and the dish antennas are now deer thrones. The dishes turn in patient unison, listening for a voice from very far away. Collect 14 bones while 8 deer charge past the engineer.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D satellite ground station: three dish antennas on their mounts, feed horns, cable trenches and the control hut. 4 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.97 seconds.",
    "special": "Pass window: every seven seconds a satellite crosses and the dishes nod together, stand in a mount ring to log the telemetry and your dash returns. Fourteen bones, five hearts, and the dishes keep listening past you.",
    "phases": [
      "dishes nodding",
      "pass logged",
      "signal fading"
    ],
    "props": [
      "dish antennas",
      "feed horns",
      "cable trenches",
      "control hut"
    ]
  },
  "system": {
    "kind": "satellite-ground-station",
    "interval": 7,
    "label": "🛰️ Satellite Ground Station"
  }
};
