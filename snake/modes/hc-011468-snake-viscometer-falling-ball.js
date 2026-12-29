// New era handcrafted per-mode rules file, swarm batch 57 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011468-snake-viscometer-falling-ball",
  "label": "✨ Snake Viscometer Falling Ball",
  "family": "viscometer",
  "desc": "Drop the ball, time the fall, mark the lines, name the thickness.",
  "tempo": 0.95,
  "rules": {
    "objective": "A falling-ball viscometer drops a steel ball through oil; the time between two marks, not the splash at the top, gives the viscosity, and a ball hugging the wall falls falsely slow.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D viscometer map geometry in the three.js scene, 6 obstacles, tick 100 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.95, clock 120 s.",
    "special": "VISCOMETER: DROP x1 TIME x2 MARK x1 THICK x1. DROP REFUSED - BALL ON THE WALL. MARK CLAIMED ABOVE THE LINE. TIMED THE SPLASH, NOT THE FALL. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 57 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ball Released Clean",
      "hint": "Ball Released Clean - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Fall Timed Steady",
      "hint": "Fall Timed Steady - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Lower Mark Crossed",
      "hint": "Lower Mark Crossed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Thickness Named True",
      "hint": "Thickness Named True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "viscometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011468-snake-viscometer-falling-ball",
    "✨ Snake Viscometer Falling Ball",
    "Drop the ball, time the fall, mark the lines, name the thickness.",
    100,
    6,
    16,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
