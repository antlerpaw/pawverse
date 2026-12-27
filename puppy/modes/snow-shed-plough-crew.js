// New era handcrafted per-mode rules file (rewrite batch 29, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "snow-shed-plough-crew",
  "name": "🏔️ Snow Shed Plough Crew",
  "desc": "The plough crew listens for slides above the snow shed on the mountain pass. Collect 15 bones with 8 hearts while 7 deer charge down the gallery.",
  "family": "snow-shed-plough-crew",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 15,
    "boneCount": 6,
    "dashCd": 1.35,
    "playerSpeed": 1.0,
    "deerSpeed": 0.9,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 1.05,
    "invuln": 2.5,
    "goldenValue": 3,
    "goldenChance": 0,
    "deerScale": 1.1
  },
  "rules": {
    "objective": "Collect 15 bones in the snow-shed-plough-crew arena while 7 deer defend the meadow and the special system below keeps changing the route. The plough crew listens for slides above the snow shed on the mountain pass. Collect 15 bones with 8 hearts while 7 deer charge down the gallery.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D snow shed: timber gallery roof over the track, plough blade at the portal, slide chutes above and a crew hut. 6 bones on the field, dash cooldown 1.35 seconds and deer charge telegraph 1.05 seconds, deer scale 1.1.",
    "special": "Listen for the slide: every ten seconds snow sighs in the chute above the shed and the crew bell rings, stand in a gallery ring to log the slope and your dash returns. Fifteen bones, eight hearts, seven big deer in the gallery.",
    "phases": [
      "snow sighing",
      "crew bell",
      "slope logged"
    ],
    "props": [
      "timber gallery",
      "plough blade",
      "slide chutes",
      "crew hut"
    ]
  },
  "system": {
    "kind": "snow-shed-plough-crew",
    "interval": 10,
    "label": "🏔️ Snow Shed Plough Crew"
  }
};
