// New era handcrafted per-mode rules file, swarm batch 43 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011383-snake-brick-mould-clamp",
  "label": "✨ Snake Brick Mould Clamp",
  "family": "brickmould",
  "desc": "Temper the clay, strike the mould, hack the greens, fire the clamp.",
  "tempo": 1.0,
  "rules": {
    "objective": "Wet clay is tempered with sand, struck into a wooden mould, turned out to dry in hacks, then stacked into a clamp kiln, and the snake head is the brickmaker. Temper three measures of clay until it leaves the hand clean, strike each measure into the mould and level it with a strike board, hack the green bricks under cover to dry, then fire the clamp slow. Firing green wet bricks bursts them with steam, and moulding untempered clay slumps flat.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D brickmould map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "BRICK MOULD: TEMPER makes one clay measure. STRIKE moulds one measure. HACK needs three struck bricks or the greens slump. FIRE banks a fired clamp and bursts wet greens.",
    "study": "New mechanic, no variant and no reskin, swarm batch 43 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Clay tempered",
      "hint": "Clay tempered - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Mould struck",
      "hint": "Mould struck - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Greens hacked",
      "hint": "Greens hacked - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Clamp fired",
      "hint": "Clamp fired - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "brickmould",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011383-snake-brick-mould-clamp",
    "✨ Snake Brick Mould Clamp",
    "Temper the clay, strike the mould, hack the greens, fire the clamp.",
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
