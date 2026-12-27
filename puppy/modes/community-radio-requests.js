// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "community-radio-requests",
  "name": "📻 Community Radio Requests",
  "desc": "Request hour for the whole village. Intern teleports a bone every 9s, collect 13.",
  "family": "community-radio-requests",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3,
    "internEvery": 9
  },
  "rules": {
    "objective": "Collect bones in the community-radio-requests arena while 6 deer defend the meadow and the special system below keeps changing the route. Request hour for the whole village. Intern teleports a bone every 9s, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D community-radio-requests map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Request hour for the whole village, and the intern keeps teleporting bones between dedications. The studio booth glows at the north edge, request rings mark the phone-in spots, and every nine seconds a bone vanishes to somewhere the intern thinks is funnier. Be in a request ring when the jingle plays and the host returns your dash on air, name and all. Thirteen bones, one microphone, and a herd that has requested the stampede song four times."
  },
  "system": {
    "kind": "community-radio-requests",
    "interval": 9,
    "label": "📻 Community Radio Requests"
  }
};
