// New era handcrafted per-mode rules file (rewrite batch 39, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "volcanic-ash-observatory",
  "name": "🌋 Volcanic Ash Observatory",
  "desc": "Ash on every antler: the volcanic ash observatory herd watches the mountain and the puppygirl at once. Collect 14 bones while 6 deer charge past the lava tube map tube.",
  "family": "volcanic-ash-observatory",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.25,
    "playerSpeed": 1,
    "deerSpeed": 0.95,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.01,
    "telegraph": 0.9,
    "invuln": 2.1,
    "fog": [
      12101784,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect 14 bones in the volcanic-ash-observatory arena while 6 deer defend the meadow and the special system below keeps changing the route. Ash on every antler: the volcanic ash observatory herd watches the mountain and the puppygirl at once. Collect 14 bones while 6 deer charge past the lava tube map tube.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D volcanic ash observatory in grey fog: a seismograph drum hut, ash collector funnels on tripods, the lava tube map tube by the railing and a wind sock stiff with grit. 6 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ash fall: every ten seconds the plume leans over the ridge and ash fog swallows the funnels, stand in a railing ring to crank the collector lids shut and the gust clears, your dash returns and the herd shakes grey dust off its antlers and calms. Fourteen bones, seven hearts, and the ash is a timer you can read by how far the wind sock reaches.",
    "phases": [
      "plume leaning",
      "lids cranked shut",
      "ash clearing"
    ],
    "props": [
      "lava tube map tube",
      "ash collector funnels",
      "seismograph drum",
      "wind sock"
    ]
  },
  "system": {
    "kind": "volcanic-ash-observatory",
    "interval": 10,
    "label": "🌋 Volcanic Ash Observatory"
  }
};
