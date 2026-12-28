// New era handcrafted per-mode rules file (rewrite batch 39, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "alpine-rescue-dog-kennel",
  "name": "🐕 Alpine Rescue Dog Kennel",
  "desc": "The rescue dogs have unionised with the herd at the alpine rescue dog kennel. Collect 15 bones while 7 deer charge past the snow shovel stand.",
  "family": "alpine-rescue-dog-kennel",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.15,
    "playerSpeed": 1.05,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.03,
    "telegraph": 0.88,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 15 bones in the alpine-rescue-dog-kennel arena while 7 deer defend the meadow and the special system below keeps changing the route. The rescue dogs have unionised with the herd at the alpine rescue dog kennel. Collect 15 bones while 7 deer charge past the snow shovel stand.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D alpine rescue dog kennel in cold light: heated kennel runs with straw beds, a rescue sled on its rack, avalanche probe poles and the snow shovel stand by the gate. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Beacon drill: every eight seconds the practice beacon chirps from somewhere in the snow yard, stand in a kennel ring to sweep the receiver and pinpoint the signal, your dash returns and the rescue dogs flop back onto their straw and the herd calms. Fifteen bones, seven hearts, and the chirping beacon is a timer you can read by how fast the receiver blinks.",
    "phases": [
      "beacon chirping",
      "signal pinpointed",
      "dogs resting"
    ],
    "props": [
      "snow shovel stand",
      "kennel runs",
      "rescue sled",
      "avalanche probes"
    ]
  },
  "system": {
    "kind": "alpine-rescue-dog-kennel",
    "interval": 8,
    "label": "🐕 Alpine Rescue Dog Kennel"
  }
};
