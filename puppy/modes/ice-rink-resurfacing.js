// New era handcrafted per-mode rules file (rewrite batch 32, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-rink-resurfacing",
  "name": "⛸️ Ice Rink Resurfacing",
  "desc": "The herd has claimed the ice rink resurfacing and the fresh ice sheet is now a deer throne. Collect endless bones while 8 deer charge past the puck bucket.",
  "family": "ice-rink-resurfacing",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": Infinity,
    "boneCount": 7,
    "dashCd": 1.25,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.9,
    "chargeSpeed": 1.05,
    "telegraph": 1,
    "invuln": 2.1,
    "survival": true
  },
  "rules": {
    "objective": "Collect endless bones in the ice-rink-resurfacing arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the ice rink resurfacing and the fresh ice sheet is now a deer throne. Collect endless bones while 8 deer charge past the puck bucket.",
    "win": "Survive and keep collecting before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ice rink mid-resurfacing: resurfacer machine, fresh wet sheet, boards, puck bucket and skate racks. 7 bones on the field, endless survival with a deer joining every 30 seconds, dash cooldown 1.25 seconds and deer charge telegraph 1 second.",
    "special": "Fresh sheet: every eight seconds the resurfacer finishes a lane and the wet ice shines, stand in a board ring to dump the snow bin and your dash returns. Endless bones, eight hearts, and the herd grows while the sheet sets.",
    "phases": [
      "lane flooding",
      "sheet shining",
      "snow dumped"
    ],
    "props": [
      "resurfacer",
      "fresh ice sheet",
      "rink boards",
      "puck bucket"
    ]
  },
  "system": {
    "kind": "ice-rink-resurfacing",
    "interval": 8,
    "label": "⛸️ Ice Rink Resurfacing"
  }
};
