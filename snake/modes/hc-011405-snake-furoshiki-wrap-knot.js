// New era handcrafted per-mode rules file, swarm batch 46 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011405-snake-furoshiki-wrap-knot",
  "label": "✨ Snake Furoshiki Wrap Knot",
  "family": "furoshiki",
  "desc": "Lay the cloth, fold the corners, knot it square, tuck the ends.",
  "tempo": 0.96,
  "rules": {
    "objective": "Furoshiki wraps a parcel in one square cloth by folding opposite corners over the load and tying a flat square knot that carries without slipping, and the snake head is the cloth corner. Lay three parcels on the cloth, fold the corners over, knot it square, then tuck the ends. Knotting unfolded corners spills the load, and tucking a loose knot undoes the carry.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D furoshiki map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "FUROSHIKI: LAY centres one parcel. FOLD brings one corner over. KNOT needs three folded corners or the load spills. TUCK banks a carried parcel and undoes a loose knot.",
    "study": "New mechanic, no variant and no reskin, swarm batch 46 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Parcel laid",
      "hint": "Parcel laid - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Corners folded",
      "hint": "Corners folded - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Square knot tied",
      "hint": "Square knot tied - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Ends tucked",
      "hint": "Ends tucked - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "furoshiki",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011405-snake-furoshiki-wrap-knot",
    "✨ Snake Furoshiki Wrap Knot",
    "Lay the cloth, fold the corners, knot it square, tuck the ends.",
    104,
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
