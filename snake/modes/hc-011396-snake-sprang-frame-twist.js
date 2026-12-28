// New era handcrafted per-mode rules file, swarm batch 45 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011396-snake-sprang-frame-twist",
  "label": "✨ Snake Sprang Frame Twist",
  "family": "sprangframe",
  "desc": "Warp the frame, interlink the threads, work to the middle, lock the shed.",
  "tempo": 1.04,
  "rules": {
    "objective": "Sprang is warp-only interlinking on a frame: threads stretched between two bars are twisted around each other row by row, and the work grows from both ends toward the middle at once, and the snake head is the sprang worker. Warp three frames, interlink each row, work toward the middle, then lock the final shed with a cord. Locking before the middle is reached leaves a ladder of loose loops, and interlinking an unwarped frame tangles air.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sprangframe map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "SPRANGFRAME: WARP strings one frame. LINK interlinks one row. MIDDLE needs three linked rows or loops ladder loose. LOCK banks a stretchy band and tangles an open shed.",
    "study": "New mechanic, no variant and no reskin, swarm batch 45 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Frame warped",
      "hint": "Frame warped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Threads interlinked",
      "hint": "Threads interlinked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Middle reached",
      "hint": "Middle reached - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Shed locked",
      "hint": "Shed locked - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "sprangframe",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011396-snake-sprang-frame-twist",
    "✨ Snake Sprang Frame Twist",
    "Warp the frame, interlink the threads, work to the middle, lock the shed.",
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
