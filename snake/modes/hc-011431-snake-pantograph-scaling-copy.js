// New era handcrafted per-mode rules file, swarm batch 51 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011431-snake-pantograph-scaling-copy",
  "label": "✨ Snake Pantograph Scaling Copy",
  "family": "pantograph",
  "desc": "Pin the fulcrum, set the ratio, trace the original, draw the copy.",
  "tempo": 1.04,
  "rules": {
    "objective": "A pantograph is a parallelogram of four jointed bars: pin the fulcrum, set the ratio by sliding the pivots, then walk the tracing point around the original and the pen draws the same shape scaled, because the linkage keeps pen, tracer and fulcrum on one straight line. Tracing before the ratio is set copies at whatever scale the bars fell into, and lifting the pen mid-line leaves the copy open.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pantograph map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "PANTOGRAPH: RATIO slides the pivots twice to set the scale, TRACE walks the original three times, PEN only draws a fully traced shape, LIFT banks the copy, two rounds bank 3 bonus points. Tracing before the ratio resets the walk, lifting early leaves the copy open.",
    "study": "New mechanic, no variant and no reskin, swarm batch 51 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Fulcrum pinned",
      "hint": "Fulcrum pinned - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Ratio set",
      "hint": "Ratio set - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Original traced",
      "hint": "Original traced - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Copy lifted",
      "hint": "Copy lifted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pantograph",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011431-snake-pantograph-scaling-copy",
    "✨ Snake Pantograph Scaling Copy",
    "Pin the fulcrum, set the ratio, trace the original, draw the copy.",
    97,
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
