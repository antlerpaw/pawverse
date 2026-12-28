// New era handcrafted per-mode rules file (rewrite batch 39, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "apiary-honey-house",
  "name": "🍯 Apiary Honey House",
  "desc": "The herd is sticky, proud and entirely unbothered in the apiary honey house. Collect 13 bones while 5 deer charge past the smoker fuel tin.",
  "family": "apiary-honey-house",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.15,
    "playerSpeed": 1.02,
    "deerSpeed": 0.93,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.92,
    "invuln": 2,
    "goldenChance": 0.35,
    "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 13 bones in the apiary-honey-house arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd is sticky, proud and entirely unbothered in the apiary honey house. Collect 13 bones while 5 deer charge past the smoker fuel tin.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D apiary honey house in warm light: stacked hive boxes with landing boards, a honey extractor drum, frame racks dripping comb and the smoker fuel tin by the door. 6 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Smoker puffs: every eight seconds the bellows sigh and a cool smoke cloud drifts across the hives, stand in a hive ring to puff the smoker properly and the bee haze lifts, your dash returns and the herd licks honey off its muzzles and calms. Thirteen bones, six hearts, golden bones worth two, and the smoke is a timer you can read by how thick the doorway looks.",
    "phases": [
      "bellows sighing",
      "smoker puffed",
      "hives calm"
    ],
    "props": [
      "smoker fuel tin",
      "stacked hive boxes",
      "honey extractor drum",
      "frame racks"
    ]
  },
  "system": {
    "kind": "apiary-honey-house",
    "interval": 8,
    "label": "🍯 Apiary Honey House"
  }
};
