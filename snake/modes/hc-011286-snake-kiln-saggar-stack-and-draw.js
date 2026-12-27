// New era handcrafted per-mode rules file, swarm batch 26 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011286-snake-kiln-saggar-stack-and-draw",
  "label": "🏺 Snake Kiln Saggar Stack And Draw",
  "family": "saggarstack",
  "desc": "Stack three saggars, fire, then draw them back off in reverse. No fourth.",
  "tempo": 1.0,
  "rules": {
    "objective": "A kiln setter stacks ware in saggars three high, fires the kiln, then draws the saggars back off top first. A fourth saggar crushes the stack, and drawing before firing wastes the ware.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D saggarstack map geometry in the three.js scene, 7 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "STACK THREE, FIRE, DRAW THREE: last on is first off, and stacking a fourth cracks the pile. Drawing before the fire is refused with the reason. Round two sets more kiln loads.",
    "study": "New mechanic, no variant and no reskin, swarm batch 26 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Saggars stacked",
      "hint": "Saggars stacked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Kiln fired",
      "hint": "Kiln fired - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Drawn top first",
      "hint": "Drawn top first - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Ware glazed",
      "hint": "Ware glazed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "saggarstack",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011286-snake-kiln-saggar-stack-and-draw",
    "🏺 Snake Kiln Saggar Stack And Draw",
    "Stack three saggars, fire, then draw them back off in reverse. No fourth.",
    100,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
