// New era handcrafted per-mode rules file, swarm batch 27 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011290-snake-canal-paddle-pairs",
  "label": "🌊 Snake Canal Paddle Pairs",
  "family": "canalpaddles",
  "desc": "Open canal paddles in opposite pairs, one with four, two with three.",
  "tempo": 1.0,
  "rules": {
    "objective": "Four ground paddles feed the canal lock and the water surges if the wrong pair opens together. Opposite paddles balance the flow, one with four and two with three, in either order inside a pair.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D canalpaddles map geometry in the three.js scene, 6 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "PADDLE PAIRS: open ONE then FOUR, or FOUR then ONE, and TWO with THREE the same way. Crossing the pairs sends a surge through the lock and shuts every paddle. Both pairs open fills the lock.",
    "study": "New mechanic, no variant and no reskin, swarm batch 27 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Paddles shut",
      "hint": "Paddles shut - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "First pair open",
      "hint": "First pair open - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Flow balanced",
      "hint": "Flow balanced - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Lock full",
      "hint": "Lock full - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "canalpaddles",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011290-snake-canal-paddle-pairs",
    "🌊 Snake Canal Paddle Pairs",
    "Open canal paddles in opposite pairs, one with four, two with three.",
    100,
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
