// New era handcrafted per-mode rules file, swarm 2026-12-27 15:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011226-snake-cheese-cave-affinage-rind",
  "label": "🧀 Snake Cheese Cave Affinage Rind",
  "family": "affinage",
  "desc": "Wash, turn and vent the rind to maturity.",
  "tempo": 0.96,
  "rules": {
    "objective": "A washed rind matures from the outside in: brine washing feeds the orange rind, turning stops one face going soggy, and venting dumps the ammonia the rind breathes out. Wash without venting and the cave chokes, vent without washing and the rind dries and cracks. Second wheel is younger, wetter and breathes harder.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D affinage map geometry in the three.js scene, 4 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "Coupled rind ecology: washing, turning and venting trade humidity against ammonia and uneven ripening.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wash the rind",
      "hint": "Wash the rind - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Turn the wheel",
      "hint": "Turn the wheel - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Vent the cave",
      "hint": "Vent the cave - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Smell for ammonia",
      "hint": "Smell for ammonia - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Taste at maturity",
      "hint": "Taste at maturity - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "affinage",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011226-snake-cheese-cave-affinage-rind",
    "🧀 Snake Cheese Cave Affinage Rind",
    "Wash, turn and vent the rind to maturity.",
    108,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
