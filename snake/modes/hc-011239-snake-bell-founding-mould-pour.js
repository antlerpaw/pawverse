// New era handcrafted per-mode rules file, swarm 2026-12-27 19:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011239-snake-bell-founding-mould-pour",
  "label": "🔔 Snake Bell Founding Mould Pour",
  "family": "bellfounding",
  "desc": "Dry the mould, pour bronze in one breath, tune the partials.",
  "tempo": 0.98,
  "rules": {
    "objective": "A bell is cast upside down in a loam mould: core inside, cope outside, and the gap between them is the bell wall. The mould must be baked dry or trapped steam blows the casting apart, the bronze must pour in one unbroken stream or cold shuts scar the wall, and after cooling the founder tunes five partials - hum, prime, tierce, quint, nominal - by shaving metal from inside zones, each cut shifting its own partial most. The second bell is thinner and less forgiving.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D bellfounding map geometry in the three.js scene, 4 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Mould moisture, pour continuity and partial tuning: steam, cold shuts and shaving zones.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 19:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bake the loam mould dry",
      "hint": "Bake the loam mould dry - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Set core and cope gap",
      "hint": "Set core and cope gap - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Melt the bell bronze",
      "hint": "Melt the bell bronze - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pour in one unbroken stream",
      "hint": "Pour in one unbroken stream - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Shave the five partials true",
      "hint": "Shave the five partials true - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "bellfounding",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011239-snake-bell-founding-mould-pour",
    "🔔 Snake Bell Founding Mould Pour",
    "Dry the mould, pour bronze in one breath, tune the partials.",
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
