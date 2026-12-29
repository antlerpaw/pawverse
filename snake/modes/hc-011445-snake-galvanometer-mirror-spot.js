// New era handcrafted per-mode rules file, swarm batch 53 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011445-snake-galvanometer-mirror-spot",
  "label": "✨ Snake Galvanometer Mirror Spot",
  "family": "galvanometer",
  "desc": "Wind the coil, hang the mirror, shunt the excess, read the light spot.",
  "tempo": 1.08,
  "rules": {
    "objective": "A mirror galvanometer measures a whisper of current: the current through a coil turns a tiny suspended mirror, and a lamp beam reflected off that mirror throws a spot of light across a distant scale, so a twist too small to see becomes a spot travelling centimetres. Too much current slams the spot off the scale, which is why a shunt resistor first diverts most of it around the coil.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D galvanometer map geometry in the three.js scene, 4 obstacles, tick 95 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "GALVANOMETER: COIL winds the turns twice, MIRROR hangs on its fibre, SHUNT only guards a hung mirror, READ banks the spot position, two rounds bank 3 bonus points. Hanging the mirror before the coil turns nothing, reading unshunted slams the spot off the scale.",
    "study": "New mechanic, no variant and no reskin, swarm batch 53 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Coil wound",
      "hint": "Coil wound - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Mirror hung",
      "hint": "Mirror hung - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Shunt fitted",
      "hint": "Shunt fitted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Spot read",
      "hint": "Spot read - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "galvanometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011445-snake-galvanometer-mirror-spot",
    "✨ Snake Galvanometer Mirror Spot",
    "Wind the coil, hang the mirror, shunt the excess, read the light spot.",
    95,
    4,
    16,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
