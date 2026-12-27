// New era handcrafted per-mode rules file, swarm batch 36 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011346-snake-tatting-lace-ring",
  "label": "🧶 Snake Tatting Lace Ring",
  "family": "tatting",
  "desc": "Loop the thread, knot twice, raise a picot, close the lace ring.",
  "tempo": 1.04,
  "rules": {
    "objective": "The snake is the tatting lacemaker knotting thread with a shuttle. The thread is looped around the hand, two double knots are flipped onto the loop, a picot loop is raised for the next join, then the ring is pulled closed. A third knot jams the ring shut too early, and starting a fresh loop mid-ring tangles every knot.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tatting map geometry in the three.js scene, 7 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "TATTING: LOOP first. KNOT twice, a third knot jams the ring. PICOT needs both knots. CLOSE only rings a picot. A fresh loop mid-ring tangles it.",
    "study": "New mechanic, no variant and no reskin, swarm batch 36 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Thread looped",
      "hint": "Thread looped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Two knots flipped",
      "hint": "Two knots flipped - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Picot raised",
      "hint": "Picot raised - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Ring closed",
      "hint": "Ring closed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tatting",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011346-snake-tatting-lace-ring",
    "🧶 Snake Tatting Lace Ring",
    "Loop the thread, knot twice, raise a picot, close the lace ring.",
    100,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
