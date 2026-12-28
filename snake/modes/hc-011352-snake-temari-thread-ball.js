// New era handcrafted per-mode rules file, swarm batch 37 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011352-snake-temari-thread-ball",
  "label": "🧵 Snake Temari Thread Ball",
  "family": "temari",
  "desc": "Wrap the core three times, mark the poles, stitch twice, tuck the ends.",
  "tempo": 1.06,
  "rules": {
    "objective": "The snake is the temari maker wrapping a thread ball into a geometric jewel. The core is wrapped three times until it is round, the poles are marked with pins, two stitch bands are worked around the marks, then the thread ends are tucked away. A fourth wrap lumps the ball, a third stitch band crowds the pattern, and stitching before marking tangles the wrap.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D temari map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "TEMARI: WRAP three times, a fourth lumps the ball. MARK needs the round core, re-marking smudges the poles. STITCH twice, a third band crowds it. TUCK only finishes a twice stitched ball.",
    "study": "New mechanic, no variant and no reskin, swarm batch 37 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Core wrapped",
      "hint": "Core wrapped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Poles marked",
      "hint": "Poles marked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Bands stitched",
      "hint": "Bands stitched - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Ends tucked",
      "hint": "Ends tucked - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "temari",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011352-snake-temari-thread-ball",
    "🧵 Snake Temari Thread Ball",
    "Wrap the core three times, mark the poles, stitch twice, tuck the ends.",
    98,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
