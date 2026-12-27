// New era handcrafted per-mode rules file (rewrite batch 24, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "weather-balloon-launch",
  "name": "🎈 Weather Balloon Launch",
  "desc": "Fill the balloon at dawn and let go before the herd tangles the line. Charge speed up, collect 13, short telegraph.",
  "family": "weather-balloon-launch",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.35,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.22,
    "telegraph": 0.7,
    "invuln": 2.0,
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the weather-balloon-launch arena while 6 deer defend the meadow and the special system below keeps changing the route. Fill the balloon at dawn and let go before the herd tangles the line. Charge speed up, collect 13, short telegraph.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D launch field at dawn: swelling balloon envelope, radiosonde box, helium cylinders and the release line. 5 bones on the field, dash cooldown 1.35 seconds and deer charge telegraph 0.7 seconds, charge speed up, short telegraph.",
    "special": "Fill and release: every ten seconds the envelope strains at the line and the launch window opens, stand in a release ring to let go clean and your dash returns on the updraft. Charges run fast with a short telegraph, thirteen bones before the line tangles.",
    "phases": [
      "envelope filling",
      "release window",
      "sonde away"
    ],
    "props": [
      "balloon envelope",
      "radiosonde box",
      "helium cylinders",
      "release line"
    ]
  },
  "system": {
    "kind": "weather-balloon-launch",
    "interval": 10,
    "label": "🎈 Weather Balloon Launch"
  }
};
