// New era handcrafted per-mode rules file, swarm batch 29 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011304-snake-butter-churn-dash",
  "label": "🧈 Snake Butter Churn Dash",
  "family": "butterchurn",
  "desc": "Dash the churn, rest the splash, wash the grains, salt the butter.",
  "tempo": 1.06,
  "rules": {
    "objective": "The dash churn stands in the dairy and the snake head works the plunger. Dash until the butter grains gather, rest before the splash throws the cream out, wash the buttermilk from the grains and salt the finished butter while it is still cool.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D butterchurn map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "BUTTER CHURN: CHURN gathers one grain of butter and raises the splash, four splash throws a grain back into the cream. REST settles the splash by two, WASH only works at four grains, and SALT banks the butter once it is washed and settled.",
    "study": "New mechanic, no variant and no reskin, swarm batch 29 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cream dashed",
      "hint": "Cream dashed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Grains gathered",
      "hint": "Grains gathered - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Butter washed",
      "hint": "Butter washed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Butter salted",
      "hint": "Butter salted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "butterchurn",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011304-snake-butter-churn-dash",
    "🧈 Snake Butter Churn Dash",
    "Dash the churn, rest the splash, wash the grains, salt the butter.",
    106,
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
