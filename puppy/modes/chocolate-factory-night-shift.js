// New era handcrafted per-mode rules file (rewrite batch 27, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "chocolate-factory-night-shift",
  "name": "🍫 Chocolate Factory Night Shift",
  "desc": "Cocoa dust hangs over the silent production line on the night shift. Collect 15 bones in the dark while 7 deer charge between the cooling tunnels.",
  "family": "chocolate-factory-night-shift",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 6,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.9,
    "chargeSpeed": 1.05,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the chocolate-factory-night-shift arena while 7 deer defend the meadow and the special system below keeps changing the route. Cocoa dust hangs over the silent production line on the night shift. Collect 15 bones in the dark while 7 deer charge between the cooling tunnels.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D chocolate factory at night: conche drums, a moulding line, cooling tunnels and cocoa sacks in the dark. 6 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds, night shift.",
    "special": "Run the conche: every ten seconds the night line clunks and cocoa dust puffs, stand in a conche ring to restart the drum and your dash returns. Fifteen bones in the dark, seven deer between the tunnels.",
    "phases": [
      "line clunking",
      "cocoa dust puffing",
      "conche running"
    ],
    "props": [
      "conche drums",
      "moulding line",
      "cooling tunnels",
      "cocoa sacks"
    ]
  },
  "system": {
    "kind": "chocolate-factory-night-shift",
    "interval": 10,
    "label": "🍫 Chocolate Factory Night Shift"
  }
};
