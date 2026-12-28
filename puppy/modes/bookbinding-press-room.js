// New era handcrafted per-mode rules file (rewrite batch 38, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bookbinding-press-room",
  "name": "📚 Bookbinding Press Room",
  "desc": "The herd is pressing itself into the bookbinding press room like flowers in a book. Collect 17 bones while 8 deer charge past the sewing frame cord.",
  "family": "bookbinding-press-room",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 7,
    "dashCd": 1.25,
    "playerSpeed": 1,
    "deerSpeed": 0.97,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.03,
    "telegraph": 0.92,
    "invuln": 2,
    "internEvery": 7
  },
  "rules": {
    "objective": "Collect 17 bones in the bookbinding-press-room arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd is pressing itself into the bookbinding press room like flowers in a book. Collect 17 bones while 8 deer charge past the sewing frame cord.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bookbinding press room: a cast iron nipping press with its great screw, a sewing frame strung with linen cord, stacks of folded signatures and a glue pot warming by the window. 7 bones on the field, dash cooldown 1.25 seconds, deer charge telegraph 0.92 seconds and the intern moving a bone every 7 seconds.",
    "special": "Press dwell: every eight seconds a glued spine comes off the sewing frame and must go under the nipping press before the glue skins over, stand in a press ring to spin the screw down and hold the dwell, and your dash returns while the herd waits politely for the book to set. Seventeen bones, eight hearts, and the intern teleports a bone every seven seconds, usually into the signature stack.",
    "phases": [
      "glue skinning",
      "screw spun down",
      "spine pressed"
    ],
    "props": [
      "nipping press",
      "sewing frame",
      "signature stacks",
      "glue pot"
    ]
  },
  "system": {
    "kind": "bookbinding-press-room",
    "interval": 8,
    "label": "📚 Bookbinding Press Room"
  }
};
