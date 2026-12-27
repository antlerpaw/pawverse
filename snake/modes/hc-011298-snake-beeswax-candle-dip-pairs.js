// New era handcrafted per-mode rules file, swarm batch 28 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011298-snake-beeswax-candle-dip-pairs",
  "label": "🕯️ Snake Beeswax Candle Dip Pairs",
  "family": "candledippairs",
  "desc": "Dip the candle pair in turn, cool between pairs, seal at four layers each.",
  "tempo": 1.04,
  "rules": {
    "objective": "Two wicks hang from one dipping frame over the beeswax pot and they grow layer by layer. Neither candle may lead by more than one layer, the pair must cool after every two dips, and warm wax dipped again runs straight off.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D candledippairs map geometry in the three.js scene, 6 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "DIP PAIRS: LEFT and RIGHT add a layer, never leading by two. After every two dips COOL must set the wax before dipping again. SEAL only closes at four layers each, cooled.",
    "study": "New mechanic, no variant and no reskin, swarm batch 28 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wicks hung",
      "hint": "Wicks hung - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "First layers set",
      "hint": "First layers set - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Pair cooled",
      "hint": "Pair cooled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Candles sealed",
      "hint": "Candles sealed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "candledippairs",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011298-snake-beeswax-candle-dip-pairs",
    "🕯️ Snake Beeswax Candle Dip Pairs",
    "Dip the candle pair in turn, cool between pairs, seal at four layers each.",
    104,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
