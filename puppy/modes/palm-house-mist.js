// New era handcrafted per-mode rules file (rewrite batch 31, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "palm-house-mist",
  "name": "🌴 Palm House Mist",
  "desc": "The herd has claimed the palm house mist and the banana leaf arch is now a deer throne. Collect 15 bones while 8 deer charge past the fern spiral.",
  "family": "palm-house-mist",
  "params": {
    "deer": 8,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.35,
    "playerSpeed": 1.1,
    "deerSpeed": 0.9,
    "chargeEvery": 1.0,
    "chargeSpeed": 0.95,
    "telegraph": 1.0,
    "invuln": 2.3,
    "goldenValue": 3,
    "goldenChance": 0,
    "night": true
  },
  "rules": {
    "objective": "Collect 15 bones in the palm-house-mist arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the palm house mist and the banana leaf arch is now a deer throne. Collect 15 bones while 8 deer charge past the fern spiral.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D palm house at night: glasshouse ribs in mist, banana leaf arches, fern spirals and a warm misting pipe overhead. 5 bones on the field, dash cooldown 1.35 seconds and deer charge telegraph 1 seconds, night over the glass.",
    "special": "Catch the mist: every ten seconds the misting nozzles hiss and the fronds drip, stand in a fern ring to log the humidity and your dash returns. Fifteen bones, six hearts, and the whole house breathing mist at night.",
    "phases": [
      "nozzles hissing",
      "fronds dripping",
      "humidity logged"
    ],
    "props": [
      "palm trunks",
      "banana leaves",
      "fern spirals",
      "misting pipe"
    ]
  },
  "system": {
    "kind": "palm-house-mist",
    "interval": 10,
    "label": "🌴 Palm House Mist"
  }
};
