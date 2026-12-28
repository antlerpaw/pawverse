// New era handcrafted per-mode rules file (rewrite batch 38, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "harvest-threshing-barn",
  "name": "🌾 Harvest Threshing Barn",
  "desc": "Straw dust hangs over the harvest threshing barn and the herd guards the grain sacks like treasure. Collect 12 bones while 5 deer charge past the winnowing fan crank.",
  "family": "harvest-threshing-barn",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.25,
    "playerSpeed": 1,
    "deerSpeed": 0.92,
    "chargeEvery": 0.92,
    "chargeSpeed": 0.98,
    "telegraph": 0.94,
    "invuln": 2.1,
    "fog": [
      14207136,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect 12 bones in the harvest-threshing-barn arena while 5 deer defend the meadow and the special system below keeps changing the route. Straw dust hangs over the harvest threshing barn and the herd guards the grain sacks like treasure. Collect 12 bones while 5 deer charge past the winnowing fan crank.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D harvest threshing barn in straw dust: a belt driven thresher with its drum housing, grain sacks stacked to the tie beams, a winnowing fan with a hand crank and sheaves leaning by the big doors. 5 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.94 seconds.",
    "special": "Winnowing wind: every eight seconds the fan slows and chaff settles back into the clean grain, stand in a crank ring to wind the fan up so the chaff blows out the doors and only heavy grain falls, and your dash returns while the herd sneezes in the dust and calms. Twelve bones, six hearts, and the dust fog thins only while the fan is turning.",
    "phases": [
      "chaff settling",
      "fan cranked",
      "grain clean"
    ],
    "props": [
      "thresher drum",
      "grain sack stack",
      "winnowing fan",
      "sheaf row"
    ]
  },
  "system": {
    "kind": "harvest-threshing-barn",
    "interval": 8,
    "label": "🌾 Harvest Threshing Barn"
  }
};
