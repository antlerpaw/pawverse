// New era handcrafted per-mode rules file (rewrite batch 27, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "vinyl-pressing-plant",
  "name": "💿 Vinyl Pressing Plant",
  "desc": "Fresh records hiss off the presses while deer stampede down the label aisle. Collect 13 bones before they expire after 12 seconds and respawn elsewhere.",
  "family": "vinyl-pressing-plant",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.05,
    "deerSpeed": 1,
    "chargeEvery": 0.85,
    "chargeSpeed": 1,
    "telegraph": 0.85,
    "invuln": 2,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 12
  },
  "rules": {
    "objective": "Collect bones in the vinyl-pressing-plant arena while 6 deer defend the meadow and the special system below keeps changing the route. Fresh records hiss off the presses while deer stampede down the label aisle. Collect 13 bones before they expire after 12 seconds and respawn elsewhere.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D vinyl pressing plant: twin record presses, label spindle aisle, cooling racks of fresh discs and a steam pipe run. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.85 seconds, bones expire in 12 seconds.",
    "special": "Stamp the labels: every ten seconds a press hisses and the label arm swings, stand in a press ring to stamp the run and your dash returns. Bones expire in twelve seconds, thirteen to collect, deer down the aisle.",
    "phases": [
      "press hissing",
      "label arm swinging",
      "run stamped"
    ],
    "props": [
      "record presses",
      "label aisle",
      "cooling racks",
      "steam pipes"
    ]
  },
  "system": {
    "kind": "vinyl-pressing-plant",
    "interval": 10,
    "label": "💿 Vinyl Pressing Plant"
  }
};
