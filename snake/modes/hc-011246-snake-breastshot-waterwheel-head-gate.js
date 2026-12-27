// New era handcrafted per-mode rules file, swarm 2026-12-27 20:36.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011246-snake-breastshot-waterwheel-head-gate",
  "label": "💧 Snake Breastshot Waterwheel Head Gate",
  "family": "breastwheel",
  "desc": "Water strikes the breast, shrouds hold it, the gate meters the head.",
  "tempo": 1.0,
  "rules": {
    "objective": "A breastshot wheel takes water at axle height, where weight and push share the work, but only while the curved breastwork hugs the floats close enough to stop water escaping sideways. Open the head gate too far and the leat drains below the breast; too little and the wheel stalls under load. The second mill grinds heavier stones with a leakier breast.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D breastwheel map geometry in the three.js scene, 4 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Head gate, breastwork clearance and load: meter the water to where the floats can hold it.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:36. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Raise the leat level",
      "hint": "Raise the leat level - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Set breastwork clearance",
      "hint": "Set breastwork clearance - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Open the head gate",
      "hint": "Open the head gate - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Engage the millstones",
      "hint": "Engage the millstones - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Dress the tailrace clear",
      "hint": "Dress the tailrace clear - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "breastwheel",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011246-snake-breastshot-waterwheel-head-gate",
    "💧 Snake Breastshot Waterwheel Head Gate",
    "Water strikes the breast, shrouds hold it, the gate meters the head.",
    108,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
