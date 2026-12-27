// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-rink-resurfacer-lap",
  "name": "🧊 Ice Rink Resurfacer Lap",
  "desc": "Lap behind the resurfacer on fresh ice. Charge speed up, bones expire in 12s, collect 12.",
  "family": "ice-rink-resurfacer-lap",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.25,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "boneLifetime": 12
  },
  "rules": {
    "objective": "Collect bones in the ice-rink-resurfacer-lap arena while 6 deer defend the meadow and the special system below keeps changing the route. Lap behind the resurfacer on fresh ice. Charge speed up, bones expire in 12s, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ice-rink-resurfacer-lap map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Lap behind the resurfacer on fresh ice and try not to think about the deer doing the same thing faster. The machine crawls its spiral, the ice shines, and lap rings mark the clean line behind it. Dash through a lap ring on the bell and the driver returns your dash with a wave through the cab window. Bones expire in twelve seconds because fresh ice waits for nobody, and charges come long and sliding, so the lap line is also the escape line."
  },
  "system": {
    "kind": "ice-rink-resurfacer-lap",
    "interval": 8,
    "label": "🧊 Ice Rink Resurfacer Lap"
  }
};
