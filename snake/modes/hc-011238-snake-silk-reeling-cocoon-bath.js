// New era handcrafted per-mode rules file, swarm 2026-12-27 18:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011238-snake-silk-reeling-cocoon-bath",
  "label": "🧵 Snake Silk Reeling Cocoon Bath",
  "family": "silkreeling",
  "desc": "Warm bath, find the end, reel many cocoons as one.",
  "tempo": 0.96,
  "rules": {
    "objective": "A silk cocoon is one filament glued with sericin: a warm bath softens the gum, brushing finds the true end, and several cocoons reel together into one thread whose thickness is just the count of filaments feeding it. Bath too hot and filaments break, too cool and sericin will not release, and a dropped cocoon thins the thread until replaced. The second batch reels finer thread from fewer cocoons.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D silkreeling map geometry in the three.js scene, 3 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "Filament count: bath temperature and live cocoon count set thread thickness and breaks.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 18:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Soften the sericin",
      "hint": "Soften the sericin - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Brush for the true end",
      "hint": "Brush for the true end - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Join the filaments",
      "hint": "Join the filaments - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Reel at even tension",
      "hint": "Reel at even tension - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Replace dropped cocoons",
      "hint": "Replace dropped cocoons - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "silkreeling",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011238-snake-silk-reeling-cocoon-bath",
    "🧵 Snake Silk Reeling Cocoon Bath",
    "Warm bath, find the end, reel many cocoons as one.",
    110,
    3,
    0,
    1,
    1,
    0,
    120,
    13,
    0
  ]
};
