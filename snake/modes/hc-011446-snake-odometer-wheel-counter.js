// New era handcrafted per-mode rules file, swarm batch 53 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011446-snake-odometer-wheel-counter",
  "label": "✨ Snake Odometer Wheel Counter",
  "family": "odometer",
  "desc": "Fit the road wheel, mesh the gear train, watch the carry, read the miles.",
  "tempo": 1.1,
  "rules": {
    "objective": "A mechanical odometer counts distance with gears: the road wheel turns a worm, the worm creeps a train of numbered drums, and each drum carries to the next only when it rolls from 9 back to 0, so the hundreds drum moves once for every full turn of the tens. Mesh the train in the wrong order and the carry fires early, inventing miles the wheel never travelled.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D odometer map geometry in the three.js scene, 5 obstacles, tick 94 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 120 s.",
    "special": "ODOMETER: WHEEL fits the road wheel, GEARS meshes three drums in order, CARRY only rolls over a meshed train, COUNT banks the miles, two rounds bank 3 bonus points. Meshing before the wheel drives nothing, counting before the carry drops the hundreds.",
    "study": "New mechanic, no variant and no reskin, swarm batch 53 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Road wheel fitted",
      "hint": "Road wheel fitted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Gear drums meshed",
      "hint": "Gear drums meshed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Carry rolled over",
      "hint": "Carry rolled over - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Miles counted",
      "hint": "Miles counted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "odometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011446-snake-odometer-wheel-counter",
    "✨ Snake Odometer Wheel Counter",
    "Fit the road wheel, mesh the gear train, watch the carry, read the miles.",
    94,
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
