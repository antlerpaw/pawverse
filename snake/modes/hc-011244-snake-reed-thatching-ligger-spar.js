// New era handcrafted per-mode rules file, swarm 2026-12-27 19:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011244-snake-reed-thatching-ligger-spar",
  "label": "🏠 Snake Reed Thatching Ligger Spar",
  "family": "reedthatching",
  "desc": "Yealms up the roof, liggers pinned by spars: water runs stem to stem.",
  "tempo": 0.98,
  "rules": {
    "objective": "Water reed thatch sheds rain because every stem points down the pitch and water runs stem to stem off the eaves - but only at a steep enough pitch, only with the butt ends dressed even, and only while hazel liggers pinned by twisted spars hold each course against wind lift. Lay a course too thin and the fixings show; dress it uneven and water finds the steps. The second roof is steeper and windier.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D reedthatching map geometry in the three.js scene, 4 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Pitch, course thickness and spar fixing: stem alignment sheds water, wind tests the liggers.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 19:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Sort reed into yealms",
      "hint": "Sort reed into yealms - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Lay the eaves course",
      "hint": "Lay the eaves course - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Dress butts even with the legget",
      "hint": "Dress butts even with the legget - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pin liggers with twisted spars",
      "hint": "Pin liggers with twisted spars - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Cap the ridge and trim",
      "hint": "Cap the ridge and trim - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "reedthatching",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011244-snake-reed-thatching-ligger-spar",
    "🏠 Snake Reed Thatching Ligger Spar",
    "Yealms up the roof, liggers pinned by spars: water runs stem to stem.",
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
