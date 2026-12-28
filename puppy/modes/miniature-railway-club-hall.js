// New era handcrafted per-mode rules file (rewrite batch 39, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "miniature-railway-club-hall",
  "name": "🚂 Miniature Railway Club Hall",
  "desc": "The herd has derailed the miniature railway club hall timetable and claimed the tunnel portal. Collect 14 bones while 6 deer charge past the soldering iron rest.",
  "family": "miniature-railway-club-hall",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.1,
    "playerSpeed": 1.04,
    "deerSpeed": 0.95,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect 14 bones in the miniature-railway-club-hall arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has derailed the miniature railway club hall timetable and claimed the tunnel portal. Collect 14 bones while 6 deer charge past the soldering iron rest.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D miniature railway club hall in lamp glow: a scenic layout board with tunnel portal and viaduct, controller desks with dials, the soldering iron rest and club mugs on a shelf. 6 bones on the field, dash cooldown 1.1 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Timetable run: every eight seconds the club controller clicks and the little train stalls in the tunnel, stand in a controller ring to turn the dial and send it through, your dash returns and the herd watches the wagons pass and calms. Fourteen bones, seven hearts, the intern meddles on his own clock, and the stalled train is a timer you can read by its headlamp glow.",
    "phases": [
      "train stalled",
      "dial turned",
      "wagons rolling"
    ],
    "props": [
      "soldering iron rest",
      "tunnel portal",
      "viaduct layout",
      "controller dials"
    ]
  },
  "system": {
    "kind": "miniature-railway-club-hall",
    "interval": 8,
    "label": "🚂 Miniature Railway Club Hall"
  }
};
