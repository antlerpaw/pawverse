// New era handcrafted per-mode rules file (rewrite batch 16, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ropewalk-long-shift",
  "name": "🪢 Ropewalk Long Shift",
  "desc": "Walk the long shed twisting hemp into rope. Only 4 bones on the field, collect 11, intern moves one every 9s.",
  "family": "ropewalk-long-shift",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 11,
    "boneCount": 4,
    "dashCd": 1.7,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "internEvery": 9
  },
  "rules": {
    "objective": "Collect bones in the ropewalk-long-shift arena while 6 deer defend the meadow and the special system below keeps changing the route. Walk the long shed twisting hemp into rope. Only 4 bones on the field, collect 11, intern moves one every 9s.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ropewalk-long-shift map geometry stands in the three.js meadow: long ropewalk shed with twisting frame, hemp bales and spinning wheel, finished rope coils along the walk, twist rings down the centre line. 4 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Only four bones on the field and the intern moves one every nine seconds, so the long shed is a lesson in walking the whole walk. Eleven bones, six deer pacing the hemp bales. Every ten seconds the twisting frame completes a lay: be on the centre line of the walk, where the strands meet, and the ropemaker returns your dash and calms the herd. Hug the bales waiting for the intern and the herd twists you into the rope.",
    "phases": [
      "laying: walk the shed for sparse bones",
      "twist: hold the centre line",
      "coiling: cross the calmed herd"
    ],
    "props": [
      "long ropewalk shed with twisting frame",
      "hemp bales and spinning wheel",
      "finished rope coils along the walk",
      "twist rings down the centre line"
    ]
  },
  "system": {
    "kind": "ropewalk-long-shift",
    "interval": 10,
    "label": "🪢 Ropewalk Long Shift"
  }
};
