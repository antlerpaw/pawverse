// New era handcrafted per-mode rules file, swarm 2026-12-27 20:44.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011256-snake-rabbit-warren-pillow-mound",
  "label": "🐇 Snake Rabbit Warren Pillow Mound",
  "family": "warrenmound",
  "desc": "Pillow mounds drain dry, burrows graded, ferrets work the nets.",
  "tempo": 1.0,
  "rules": {
    "objective": "A managed warren is farming, not hunting: pillow mounds keep burrows dry above wet ground, ditches drain the mound, and the warrener grades every hole by fresh spoil before ferreting into purse nets. Net a hole twice and you waste the ferret; miss the back door and the rabbits watch you work. The second mound is older and riddled with extra bolt holes.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D warrenmound map geometry in the three.js scene, 6 obstacles, tick 114 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Any order, never twice: visit all four pads in any order you like, but stepping on an already netted pad wastes the ferret and restarts the mound.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:44. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Raise the pillow mound dry",
      "hint": "Raise the pillow mound dry - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Cut the drainage ditch round",
      "hint": "Cut the drainage ditch round - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Set purse nets on holes",
      "hint": "Set purse nets on holes - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Grade burrows by fresh spoil",
      "hint": "Grade burrows by fresh spoil - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Count the take at dusk",
      "hint": "Count the take at dusk - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "warrenmound",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011256-snake-rabbit-warren-pillow-mound",
    "🐇 Snake Rabbit Warren Pillow Mound",
    "Pillow mounds drain dry, burrows graded, ferrets work the nets.",
    114,
    6,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
