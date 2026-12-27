// New era handcrafted per-mode rules file (rewrite batch 32, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "glacier-research-station",
  "name": "🧊 Glacier Research Station",
  "desc": "The herd has claimed the glacier research station and the ice cores are now deer thrones. The ice cores tick as they settle, each one a year nobody remembers living. Collect 10 bones while 4 deer charge past the glaciologist.",
  "family": "glacier-research-station",
  "params": {
    "deer": 4,
    "hearts": 5,
    "bonesToWin": 10,
    "boneCount": 4,
    "dashCd": 1.1,
    "playerSpeed": 0.95,
    "deerSpeed": 0.9,
    "chargeEvery": 0.85,
    "chargeSpeed": 0.95,
    "telegraph": 0.85,
    "invuln": 1.8,
    "fog": [
      10336456,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect 10 bones in the glacier-research-station arena while 4 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the glacier research station and the ice cores are now deer thrones. The ice cores tick as they settle, each one a year nobody remembers living. Collect 10 bones while 4 deer charge past the glaciologist.",
    "win": "Reach 10 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D glacier research station in fog: stilted lab hut, ice core racks, drill mast and flagged crevasse line. 4 bones on the field, fog closes the arena, dash cooldown 1.1 seconds and deer charge telegraph 0.85 seconds.",
    "special": "Core log: every twelve seconds an ice core ticks as it settles in the rack, stand in a rack ring to log the year and your dash returns. Ten bones, five hearts, and four deer who have read none of the data.",
    "phases": [
      "core ticking",
      "year logged",
      "drill turning"
    ],
    "props": [
      "lab hut on stilts",
      "ice core racks",
      "drill mast",
      "crevasse flags"
    ]
  },
  "system": {
    "kind": "glacier-research-station",
    "interval": 12,
    "label": "🧊 Glacier Research Station"
  }
};
