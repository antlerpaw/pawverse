// New era handcrafted per-mode rules file, swarm batch 32 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011322-snake-sundial-gnomon-align",
  "label": "☀️ Snake Sundial Gnomon Align",
  "family": "sundialalign",
  "desc": "Level the plate, set the gnomon, turn it north twice, read the shadow true.",
  "tempo": 1.04,
  "rules": {
    "objective": "The stone sundial plate waits in the garden and the snake head is the dial maker. Level the plate first, set the gnomon at the latitude angle, turn the plate north twice until the style points at the pole, then read the shadow true. A third turn overshoots north and the alignment is lost.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sundialalign map geometry in the three.js scene, 6 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "SUNDIAL: LEVEL beds the plate flat. GNOMON only sets on a level plate. NORTH turns the plate, twice to true north and a third turn overshoots. READ banks the hour only at true north.",
    "study": "New mechanic, no variant and no reskin, swarm batch 32 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Plate levelled",
      "hint": "Plate levelled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Gnomon set",
      "hint": "Gnomon set - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Plate turned north",
      "hint": "Plate turned north - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Shadow read",
      "hint": "Shadow read - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "sundialalign",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011322-snake-sundial-gnomon-align",
    "☀️ Snake Sundial Gnomon Align",
    "Level the plate, set the gnomon, turn it north twice, read the shadow true.",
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
