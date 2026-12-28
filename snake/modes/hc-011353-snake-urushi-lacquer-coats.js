// New era handcrafted per-mode rules file, swarm batch 38 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011353-snake-urushi-lacquer-coats",
  "label": "🏺 Snake Urushi Lacquer Coats",
  "family": "urushi",
  "desc": "Coat thin, cure in the damp box, sand flat, polish only a three-coat skin.",
  "tempo": 1.0,
  "rules": {
    "objective": "The lacquer box is warm and damp and the snake head carries the brush. Lay a thin coat, cure it before the next, sand the cured skin flat after two coats, and polish only a sanded three-coat piece. A coat laid on wet lacquer runs and sags, and a fourth coat buries the work.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D urushi map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "URUSHI: COAT lays a layer and makes it wet. CURE hardens a wet coat, coating while wet sags and loses a layer. SAND only works on two or more cured coats, POLISH banks a sanded piece of three coats, never fewer.",
    "study": "New mechanic, no variant and no reskin, swarm batch 38 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Coat laid",
      "hint": "Coat laid - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Cured damp",
      "hint": "Cured damp - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sanded flat",
      "hint": "Sanded flat - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Polished deep",
      "hint": "Polished deep - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "urushi",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011353-snake-urushi-lacquer-coats",
    "🏺 Snake Urushi Lacquer Coats",
    "Coat thin, cure in the damp box, sand flat, polish only a three-coat skin.",
    100,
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
