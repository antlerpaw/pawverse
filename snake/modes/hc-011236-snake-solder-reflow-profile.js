// New era handcrafted per-mode rules file, swarm 2026-12-27 18:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011236-snake-solder-reflow-profile",
  "label": "🔌 Snake Solder Reflow Profile",
  "family": "solderreflow",
  "desc": "Ramp, soak, peak, cool: joints or tombstones.",
  "tempo": 1.04,
  "rules": {
    "objective": "A reflow oven walks a board through ramp, soak, peak and cooldown: ramp too fast and components crack or tombstone, soak too short and flux never activates, peak too low leaves grainy cold joints, peak too high cooks the board, and slow cooling grows brittle grain. The second board is lead-free with a higher, tighter peak.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D solderreflow map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "Thermal profile: ramp rate, soak, peak height and cooldown each fail a different way.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 18:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ramp without shock",
      "hint": "Ramp without shock - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Soak the flux awake",
      "hint": "Soak the flux awake - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Hit the liquidus peak",
      "hint": "Hit the liquidus peak - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Hold for wetting",
      "hint": "Hold for wetting - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Cool to fine grain",
      "hint": "Cool to fine grain - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "solderreflow",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011236-snake-solder-reflow-profile",
    "🔌 Snake Solder Reflow Profile",
    "Ramp, soak, peak, cool: joints or tombstones.",
    102,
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
