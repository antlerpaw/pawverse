// New era handcrafted per-mode rules file, swarm batch 54 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011454-snake-treadwheel-crane-lift",
  "label": "✨ Snake Treadwheel Crane Lift",
  "family": "treadwheel",
  "desc": "Climb the wheel, wind the axle, dog the pawl, lower the stone.",
  "tempo": 0.94,
  "rules": {
    "objective": "A treadwheel crane lifts building stone with people walking inside a great wheel: their weight turns the axle the wheel is fixed to, winding the hoist rope and raising the load, while a pawl or brake holds the wheel whenever the walkers rest. Walking the wrong way pays the rope out, and lowering without the brake lets the stone run away.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D treadwheel map geometry in the three.js scene, 5 obstacles, tick 103 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 120 s.",
    "special": "TREADWHEEL: TREAD walks the wheel three turns, WIND coils the hoist rope on the axle, PAWL only dogs a wound axle, LOWER banks the stone set true, two rounds bank 3 bonus points. Winding before treading coils slack, lowering undogged lets the stone run away.",
    "study": "New mechanic, no variant and no reskin, swarm batch 54 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wheel trodden",
      "hint": "Wheel trodden - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Axle wound",
      "hint": "Axle wound - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Pawl dogged",
      "hint": "Pawl dogged - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Stone lowered",
      "hint": "Stone lowered - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "treadwheel",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011454-snake-treadwheel-crane-lift",
    "✨ Snake Treadwheel Crane Lift",
    "Climb the wheel, wind the axle, dog the pawl, lower the stone.",
    103,
    5,
    32,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
