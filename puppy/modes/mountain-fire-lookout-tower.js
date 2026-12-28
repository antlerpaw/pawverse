// New era handcrafted per-mode rules file (rewrite batch 41, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mountain-fire-lookout-tower",
  "name": "🔥 Mountain Fire Lookout Tower",
  "desc": "From the mountain fire lookout tower the herd spots every bone first and radios it in. Collect 13 bones while 6 deer charge past the binocular tripod mount.",
  "family": "mountain-fire-lookout-tower",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.2,
    "playerSpeed": 1.03,
    "deerSpeed": 0.94,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.92,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 13 bones in the mountain-fire-lookout-tower arena while 6 deer defend the meadow and the special system below keeps changing the route. From the mountain fire lookout tower the herd spots every bone first and radios it in. Collect 13 bones while 6 deer charge past the binocular tripod mount.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mountain fire lookout tower on stilts: a glass cab with a catwalk rail, the binocular tripod mount at the corner window, an Osborne fire finder table in the middle and a radio set with its whip antenna. 6 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Smoke sighting: every seven seconds a thin smoke column rises somewhere on the ridge and the herd radios the bearing in as a charge order, stand in a lookout ring to log the smoke and call it in properly, the column is marked on the finder table, your dash returns and the herd stands down from fire duty. Thirteen bones, six hearts, and the bearing you read decides which side of the tower is safe.",
    "phases": [
      "smoke rising",
      "smoke logged",
      "ridge clear"
    ],
    "props": [
      "binocular tripod mount",
      "fire finder table",
      "catwalk rail",
      "radio set"
    ]
  },
  "system": {
    "kind": "mountain-fire-lookout-tower",
    "interval": 7,
    "label": "🔥 Mountain Fire Lookout Tower"
  }
};
