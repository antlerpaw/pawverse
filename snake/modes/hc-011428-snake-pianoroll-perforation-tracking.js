// New era handcrafted per-mode rules file, swarm batch 50 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011428-snake-pianoroll-perforation-tracking",
  "label": "✨ Snake Piano Roll Perforation Tracking",
  "family": "pianoroll",
  "desc": "Punch the holes, track the roll, set the tempo, rewind clean.",
  "tempo": 1.02,
  "rules": {
    "objective": "A player piano roll is a paper score: holes punched in columns open tracker bar valves and the notes sound as the roll winds past. The paper must track dead straight or every hole drifts half a column sharp, the tempo lever sets the wind motor speed, and rewinding a mistracked roll tears the perforations.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pianoroll map geometry in the three.js scene, 6 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "PIANOROLL: PUNCH cuts four note holes, TRACK consumes them one pass at a time and needs the full set, TEMPO locks only on a tracked roll, REWIND banks the tune, two rounds bank 3 bonus points. Rewinding mistracked tears the paper and resets the stage.",
    "study": "New mechanic, no variant and no reskin, swarm batch 50 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Holes punched",
      "hint": "Holes punched - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Roll tracked",
      "hint": "Roll tracked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Tempo set",
      "hint": "Tempo set - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Roll rewound",
      "hint": "Roll rewound - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pianoroll",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011428-snake-pianoroll-perforation-tracking",
    "✨ Snake Piano Roll Perforation Tracking",
    "Punch the holes, track the roll, set the tempo, rewind clean.",
    99,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
