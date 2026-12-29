// New era handcrafted per-mode rules file, swarm batch 55 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011456-snake-pluviometer-rain-gauge",
  "label": "✨ Snake Pluviometer Rain Gauge",
  "family": "pluviometer",
  "desc": "Level the funnel, empty the bottle, catch the rain, measure the depth.",
  "tempo": 0.98,
  "rules": {
    "objective": "A rain gauge collects rain through a sharp funnel of known area into a narrow measuring bottle, so a small depth of rain becomes a tall readable column. If the funnel rim is not level it catches a tilted slice of sky, and yesterday's water left in the bottle is counted twice.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pluviometer map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "PLUVIOMETER: LEVEL sets the funnel rim true twice, EMPTY only drains a level gauge, CATCH opens the collector to the shower, MEASURE banks the depth set true, two rounds bank 3 bonus points. Emptying a tilted gauge spills the sample, measuring before the shower reads yesterday.",
    "study": "New mechanic, no variant and no reskin, swarm batch 55 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Funnel levelled",
      "hint": "Funnel levelled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bottle emptied",
      "hint": "Bottle emptied - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Rain caught",
      "hint": "Rain caught - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Depth measured",
      "hint": "Depth measured - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pluviometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011456-snake-pluviometer-rain-gauge",
    "✨ Snake Pluviometer Rain Gauge",
    "Level the funnel, empty the bottle, catch the rain, measure the depth.",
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
