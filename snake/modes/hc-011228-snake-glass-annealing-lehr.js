// New era handcrafted per-mode rules file, swarm 2026-12-27 17:17.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011228-snake-glass-annealing-lehr",
  "label": "🔥 Snake Glass Annealing Lehr",
  "family": "annealing",
  "desc": "Soak, then cool slowly or stress cracks it.",
  "tempo": 0.94,
  "rules": {
    "objective": "Hot glass must soak at the annealing point until stress relaxes, then cool through the strain range slowly enough that surface and core shrink together. Rush the ramp and invisible stress waits for the first knock, soak too long and the piece slumps. The second piece is thicker, so its safe ramp is slower and its soak longer.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D annealing map geometry in the three.js scene, 5 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 120 s.",
    "special": "Thermal stress budget: soak time, ramp rate and thickness interact, and damage is hidden until the polariscope check at the end.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 17:17. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Load the lehr",
      "hint": "Load the lehr - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Soak at annealing point",
      "hint": "Soak at annealing point - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Start the slow ramp",
      "hint": "Start the slow ramp - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Hold through strain range",
      "hint": "Hold through strain range - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Polariscope check",
      "hint": "Polariscope check - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "annealing",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011228-snake-glass-annealing-lehr",
    "🔥 Snake Glass Annealing Lehr",
    "Soak, then cool slowly or stress cracks it.",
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
