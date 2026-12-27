// New era handcrafted per-mode rules file, swarm batch 27 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011289-snake-signal-station-wind-veer",
  "label": "🧭 Snake Signal Station Wind Veer",
  "family": "windveer",
  "desc": "Hoist the signal for the wind as it veers, north east south west.",
  "tempo": 1.04,
  "rules": {
    "objective": "The signal station vane veers round the compass every few seconds and the hoist must match the wind that is blowing now, not the wind that blew when the snake set off across the yard.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D windveer map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "WIND VEER: the wind steps north, east, south, west on a clock. Hoist the pad matching the current wind three times, a wrong hoist drops the signal and resets the streak. Round two veers faster in effect, five hoists.",
    "study": "New mechanic, no variant and no reskin, swarm batch 27 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Vane swinging",
      "hint": "Vane swinging - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Wind read",
      "hint": "Wind read - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Signal hoisted",
      "hint": "Signal hoisted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Course true",
      "hint": "Course true - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "windveer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011289-snake-signal-station-wind-veer",
    "🧭 Snake Signal Station Wind Veer",
    "Hoist the signal for the wind as it veers, north east south west.",
    104,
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
