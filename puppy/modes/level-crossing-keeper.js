// New era handcrafted per-mode rules file (rewrite batch 26, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "level-crossing-keeper",
  "name": "🚧 Level Crossing Keeper",
  "desc": "Barriers down, lamp lit, timetable memorised, herd still crossing anyway. Charge speed up, collect 13, short telegraph.",
  "family": "level-crossing-keeper",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.24,
    "telegraph": 0.68,
    "invuln": 2,
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the level-crossing-keeper arena while 6 deer defend the meadow and the special system below keeps changing the route. Barriers down, lamp lit, timetable memorised, herd still crossing anyway. Charge speed up, collect 13, short telegraph.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D level crossing: twin rails, striped barriers, keeper hut, signal lamp and timetable board. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.68 seconds, fast charges.",
    "special": "Work the barriers: every ten seconds the warning bell rings and the lamp swings red, stand in a barrier ring to lower the gates and your dash returns. Charge speed up, thirteen bones, short telegraph, mind the timetable.",
    "phases": [
      "bell ringing",
      "lamp red",
      "barriers down"
    ],
    "props": [
      "twin rails",
      "striped barriers",
      "keeper hut",
      "signal lamp"
    ]
  },
  "system": {
    "kind": "level-crossing-keeper",
    "interval": 10,
    "label": "🚧 Level Crossing Keeper"
  }
};
