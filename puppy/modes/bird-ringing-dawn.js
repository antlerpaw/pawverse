// New era handcrafted per-mode rules file (rewrite batch 22, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bird-ringing-dawn",
  "name": "🐦 Bird Ringing Dawn",
  "desc": "Mist nets up before the chorus, ribbons on the logbook. Golden bones in the reedbed, collect 14.",
  "family": "bird-ringing-dawn",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.4
  },
  "rules": {
    "objective": "Collect bones in the bird-ringing-dawn arena while 6 deer defend the meadow and the special system below keeps changing the route. Mist nets up before the chorus, ribbons on the logbook. Golden bones in the reedbed, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D reedbed at dawn: mist net poles and fine net lines between reed walls, ringing table with logbook, ribbons and small ring tins, golden light over the boardwalk. 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Golden bones in the reedbed: every ten seconds the chorus swells and a bird hits the net, stand in a boardwalk ring to free it gently and your dash returns. Rush the net from the reed side and the bird tangles, so approach from the boardwalk. Fourteen bones, golden ones worth three, deer watching the logbook.",
    "phases": [
      "nets up",
      "first bird",
      "logbook ribbons"
    ],
    "props": [
      "mist nets",
      "reed walls",
      "ringing table",
      "logbook"
    ]
  },
  "system": {
    "kind": "bird-ringing-dawn",
    "interval": 10,
    "label": "🐦 Bird Ringing Dawn"
  }
};
