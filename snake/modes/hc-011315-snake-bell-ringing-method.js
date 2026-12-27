// New era handcrafted per-mode rules file, swarm batch 31 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011315-snake-bell-ringing-method",
  "label": "🔔 Snake Bell Ringing Method",
  "family": "bellmethod",
  "desc": "Hunt, dodge, place, in that order every lead, then ring rounds clean.",
  "tempo": 0.98,
  "rules": {
    "objective": "Change ringing is a method, not a tune, and the snake head holds the sally. Every lead runs hunt, dodge, place in that exact order, three clean leads make the method, and rounds banks it. Any pad out of order breaks the method and the lead starts again.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D bellmethod map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "BELL METHOD: the pads must run HUNT then DODGE then PLACE, in order, three leads in a row. A wrong pad breaks the method and resets the lead. ROUNDS banks only after three clean leads, never mid-method.",
    "study": "New mechanic, no variant and no reskin, swarm batch 31 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Hunt led",
      "hint": "Hunt led - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Dodge rung",
      "hint": "Dodge rung - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Place made",
      "hint": "Place made - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Rounds struck",
      "hint": "Rounds struck - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "bellmethod",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011315-snake-bell-ringing-method",
    "🔔 Snake Bell Ringing Method",
    "Hunt, dodge, place, in that order every lead, then ring rounds clean.",
    98,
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
