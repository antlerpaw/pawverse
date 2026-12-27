// New era handcrafted per-mode rules file, swarm 2026-12-27 21:24.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011264-snake-flax-retting-pond",
  "label": "🌾 Snake Flax Retting Pond",
  "family": "flaxretting",
  "desc": "Flax bundles sink under weights in the retting pond, lifted when the fibre slips.",
  "tempo": 0.98,
  "rules": {
    "objective": "Flax retting rots the pectin that glues fibre to stem: bundles are laid in the pond, weighted down with turves so they stay under, and lifted days later when a stem bends and the fibre slips free. Lift too early and the fibre will not separate, too late and it rots weak, while deer drink at the pond edge and muddy the water.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D flaxretting map geometry in the three.js scene, 4 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "SINK a bundle, WEIGHT it down, then LIFT only when the slip test pad has been touched since the sinking: SINK, WEIGHT, TEST, LIFT in that order per bundle. Lifting untested snaps the fibre and resets the bundle. Round two rets more bundles.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:24. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Lay the bundles",
      "hint": "Lay the bundles - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Sink under water",
      "hint": "Sink under water - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Weight with turves",
      "hint": "Weight with turves - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Slip test a stem",
      "hint": "Slip test a stem - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Lift the retted flax",
      "hint": "Lift the retted flax - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "flaxretting",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011264-snake-flax-retting-pond",
    "🌾 Snake Flax Retting Pond",
    "Flax bundles sink under weights in the retting pond, lifted when the fibre slips.",
    112,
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
