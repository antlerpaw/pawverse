// New era handcrafted per-mode rules file (rewrite batch 14, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "paper-mill-first-sheet",
  "name": "📄 Paper Mill First Sheet",
  "desc": "First sheet off the wire, still steaming. Bones expire in 10s, collect 14.",
  "family": "paper-mill-first-sheet",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.06,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "boneLifetime": 10,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the paper-mill-first-sheet arena while 6 deer defend the meadow and the special system below keeps changing the route. First sheet off the wire, still steaming. Bones expire in 10s, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D paper-mill-first-sheet map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The first sheet comes off the wire still steaming and everyone holds their breath. Bones expire in ten seconds, fourteen to collect before it tears. Be at a roller ring when the mill bell sounds and the papermaker returns your dash. The herd must not sneeze near the sheet."
  },
  "system": {
    "kind": "paper-mill-first-sheet",
    "interval": 8,
    "label": "📄 Paper Mill First Sheet"
  }
};
