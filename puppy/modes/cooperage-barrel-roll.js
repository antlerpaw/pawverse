// New era handcrafted per-mode rules file (rewrite batch 17, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cooperage-barrel-roll",
  "name": "🛢️ Cooperage Barrel Roll",
  "desc": "Roll finished barrels to the yard without denting a hoop. Fast charges, quick dash, collect 14.",
  "family": "cooperage-barrel-roll",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.72,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the cooperage-barrel-roll arena while 7 deer defend the meadow and the special system below keeps changing the route. Roll finished barrels to the yard without denting a hoop. Fast charges, quick dash, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D barrel yard with staved barrels, iron hoops, a cooper bench and a rolling lane to the gate stands in the three.js meadow. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Every ten seconds a finished barrel rolls down the lane: be on the lane line as it passes and the cooper returns your dash and calms the herd, because a rolling barrel clears the yard better than shouting. Stand beside the lane admiring the hoops and the herd charges through the gap the barrel just opened. Fourteen bones, seven deer, fast charges: roll with the barrel, never against it.",
    "phases": [
      "staving: gather bones by the bench",
      "rolling: ride the lane line",
      "yard: cross the calmed herd"
    ],
    "props": [
      "staved barrels with iron hoops",
      "cooper bench and shaving horse",
      "rolling lane to the yard gate",
      "hoop rings on the lane"
    ]
  },
  "system": {
    "kind": "cooperage-barrel-roll",
    "interval": 10,
    "label": "🛢️ Cooperage Barrel Roll"
  }
};
