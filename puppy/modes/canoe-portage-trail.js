// New era handcrafted per-mode rules file (rewrite batch 34, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "canoe-portage-trail",
  "name": "🛶 Canoe Portage Trail",
  "desc": "The herd has claimed the canoe portage trail and the portage packs are now deer thrones. The trail between two lakes is measured in shoulders, not metres. Collect 20 bones while 4 deer charge past the guide.",
  "family": "canoe-portage-trail",
  "params": {
    "deer": 4,
    "hearts": 7,
    "bonesToWin": 20,
    "boneCount": 6,
    "dashCd": 1.6,
    "playerSpeed": 1.15,
    "deerSpeed": 1.1,
    "chargeEvery": 0.91,
    "chargeSpeed": 1.15,
    "telegraph": 0.85,
    "invuln": 2,
    "goldenChance": 0.3,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect 20 bones in the canoe-portage-trail arena while 4 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the canoe portage trail and the portage packs are now deer thrones. The trail between two lakes is measured in shoulders, not metres. Collect 20 bones while 4 deer charge past the guide.",
    "win": "Reach 20 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D canoe portage trail: overturned canoes on racks, portage packs, trail blazes on pines and two lake shores. 6 bones on the field, golden bones worth 3, dash cooldown 1.6 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Shoulder the canoe: every nine seconds a loon calls across the lake and the packs settle, stand in a rack ring to lift and your dash returns. Twenty bones, seven hearts, and golden bones worth three along the trail.",
    "phases": [
      "loon calling",
      "packs settling",
      "canoe lifted"
    ],
    "props": [
      "canoe racks",
      "portage packs",
      "trail blazes",
      "lake shores"
    ]
  },
  "system": {
    "kind": "canoe-portage-trail",
    "interval": 9,
    "label": "🛶 Canoe Portage Trail"
  }
};
