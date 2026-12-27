// New era handcrafted per-mode rules file, swarm 2026-12-27 20:36.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011245-snake-dry-stone-walling-batter-through",
  "label": "🧱 Snake Dry Stone Walling Batter Through",
  "family": "drystone",
  "desc": "Batter both faces, heart the middle, through-stones tie the wall.",
  "tempo": 0.96,
  "rules": {
    "objective": "A dry stone wall stands without mortar because both faces lean inward with batter, the middle is packed tight with hearting, and long through-stones tie face to face at intervals. Build one face straight and it bellies out; skimp the hearting and the core settles; skip a through-stone and the two skins part like curtains. The second wall is taller, on a slope, with wind worrying the cope stones.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D drystone map geometry in the three.js scene, 5 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "Batter, hearting and through-stones: two leaning faces, a packed core, ties through the wall.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:36. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Dig the foundation trench",
      "hint": "Dig the foundation trench - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Lay battered face stones",
      "hint": "Lay battered face stones - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Pack the hearting tight",
      "hint": "Pack the hearting tight - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Set through-stones level",
      "hint": "Set through-stones level - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Cope the top with uprights",
      "hint": "Cope the top with uprights - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "drystone",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011245-snake-dry-stone-walling-batter-through",
    "🧱 Snake Dry Stone Walling Batter Through",
    "Batter both faces, heart the middle, through-stones tie the wall.",
    112,
    5,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
