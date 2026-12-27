// New era handcrafted per-mode rules file (rewrite batch 15, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cartography-studio-ink",
  "name": "🗺️ Cartography Studio Ink",
  "desc": "Ink the coastline by hand, no undo. Mirror controls, intern sharpens pencils, collect 12.",
  "family": "cartography-studio-ink",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "mirror": true,
    "internEvery": 9
  },
  "rules": {
    "objective": "Collect bones in the cartography-studio-ink arena while 6 deer defend the meadow and the special system below keeps changing the route. Ink the coastline by hand, no undo. Mirror controls, intern sharpens pencils, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D cartography-studio-ink map geometry stands in the three.js meadow: giant drafting table with coastline sheet, brass compass rose set in the floor, ink pots and sharpened pencil rows, rolled charts in pigeonholes. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ink the coastline by hand with no undo and mirrored controls, because the studio mirror is where the map actually lives. The intern sharpens pencils and teleports a bone every nine seconds. On the same nine second beat the cartographer checks your quadrant: finish the stroke in a mirrored quadrant, where x and z disagree in sign, and she returns your dash and calms the herd. Finish in the wrong quadrant and the coastline gets a deer-shaped island.",
    "phases": [
      "survey: learn the mirrored steering",
      "ink: end each beat in a mirrored quadrant",
      "label: collect while the herd grazes"
    ],
    "props": [
      "giant drafting table with coastline sheet",
      "brass compass rose set in the floor",
      "ink pots and sharpened pencil rows",
      "rolled charts in pigeonholes"
    ]
  },
  "system": {
    "kind": "cartography-studio-ink",
    "interval": 9,
    "label": "🗺️ Cartography Studio Ink"
  }
};
