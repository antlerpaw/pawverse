// New era handcrafted per-mode rules file (rewrite batch 43, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
    "id": "night-ferry-terminal",
  "name": "⛴️ Night Ferry Terminal",
  "desc": "The last ferry left the night ferry terminal herd behind with all the bones. Collect 15 bones while 7 deer charge past the fog horn platform.",
  "family": "night-ferry-terminal",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.1,
    "playerSpeed": 1.05,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.03,
    "telegraph": 0.88,
    "invuln": 2,
    "night": true
  },
  "rules": {
    "objective": "Collect 15 bones in the night-ferry-terminal arena while 7 deer defend the meadow and the special system below keeps changing the route. The last ferry left the night ferry terminal herd behind with all the bones. Collect 15 bones while 7 deer charge past the fog horn platform.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D night ferry terminal: a moored ferry hull with lit windows, fog horn platform, departure board and rope bollards under night lamps. 7 bones on the field, dash cooldown 1.1 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Fog horn last boarding: every ten seconds the fog horn calls a ferry that already left and the herd charges the gangway, stand in a bollard ring to coil the mooring rope, the horn fades, your dash returns and the terminal waits for dawn. Fifteen bones, seven hearts, and the night is the timetable.",
    "phases": [
      "horn calling",
      "rope coiled",
      "terminal waiting"
    ],
    "props": [
      "ferry hull",
      "fog horn platform",
      "departure board",
      "rope bollards"
    ]
  },
  "system": {
    "kind": "night-ferry-terminal",
    "interval": 10,
    "label": "⛴️ Night Ferry Terminal"
  }
};
