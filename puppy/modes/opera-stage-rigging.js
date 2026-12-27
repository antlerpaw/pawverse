// New era handcrafted per-mode rules file (rewrite batch 24, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "opera-stage-rigging",
  "name": "🎭 Opera Stage Rigging",
  "desc": "Fly the backdrop from the grid while a deer understudies the lead. Fast charges, quick dash, collect 14, intern moves one every 9s.",
  "family": "opera-stage-rigging",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.74,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "internEvery": 9
  },
  "rules": {
    "objective": "Collect bones in the opera-stage-rigging arena while 7 deer defend the meadow and the special system below keeps changing the route. Fly the backdrop from the grid while a deer understudies the lead. Fast charges, quick dash, collect 14, intern moves one every 9s.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D opera stage in the wings: fly tower grid with rope lines, painted backdrop flats, counterweight arbour and footlights. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds, fast charges, intern moves a bone every 9 seconds.",
    "special": "Fly the backdrop: every ten seconds the cue light goes green and the backdrop must move, stand in a wing ring to haul the rope and your dash returns with the counterweights. Fast charges and a quick dash, fourteen bones, and the intern keeps moving one every nine seconds.",
    "phases": [
      "cue light green",
      "backdrop flying",
      "curtain call"
    ],
    "props": [
      "fly tower grid",
      "backdrop flats",
      "counterweight arbour",
      "footlights"
    ]
  },
  "system": {
    "kind": "opera-stage-rigging",
    "interval": 10,
    "label": "🎭 Opera Stage Rigging"
  }
};
