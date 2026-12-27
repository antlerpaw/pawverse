// New era handcrafted per-mode rules file, swarm batch 34 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011332-snake-mycelium-brick-mould",
  "label": "🧱 Snake Mycelium Brick Mould",
  "family": "mycebrick",
  "desc": "Inoculate the straw, pack the mould thrice, incubate twice, demould it.",
  "tempo": 0.96,
  "rules": {
    "objective": "The snake is the brick grower. Chopped straw is inoculated with mycelium, packed into the mould in three firm layers, then incubated until white threads bind the whole block. A fourth packed layer bursts the mould seams, a third incubation overgrows into fuzzy fruiting and must be cut back, and a brick demoulded early crumbles.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D mycebrick map geometry in the three.js scene, 6 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "MYCEBRICK: INOCULATE first. PACK needs inoculated straw, a fourth layer bursts the mould. INCUBATE needs three layers, a third incubation overgrows and resets. DEMOULD banks after two incubations.",
    "study": "New mechanic, no variant and no reskin, swarm batch 34 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Straw inoculated",
      "hint": "Straw inoculated - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Mould packed thrice",
      "hint": "Mould packed thrice - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Brick incubated twice",
      "hint": "Brick incubated twice - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Brick demoulded",
      "hint": "Brick demoulded - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "mycebrick",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011332-snake-mycelium-brick-mould",
    "🧱 Snake Mycelium Brick Mould",
    "Inoculate the straw, pack the mould thrice, incubate twice, demould it.",
    110,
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
