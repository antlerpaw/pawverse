// New era handcrafted per-mode rules file, swarm batch 51 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011433-snake-kaleidoscope-mirror-chamber",
  "label": "✨ Snake Kaleidoscope Mirror Chamber",
  "family": "kaleidoscope",
  "desc": "Load the shards, turn the tube, catch the light, view the mandala.",
  "tempo": 1.08,
  "rules": {
    "objective": "A kaleidoscope is two or three mirrors in a tube with loose coloured shards in a cell at the far end: every turn tumbles the shards into a new pattern and the mirrors multiply it into a mandala. Load the cell first, turn slowly so the shards settle instead of flying, and hold the cell to the light, because a dark cell shows only grey glass.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kaleidoscope map geometry in the three.js scene, 5 obstacles, tick 95 ms, flags 4 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "KALEIDOSCOPE: LOAD fills the shard cell three times, TURN tumbles the tube twice, LIGHT only works on a settled pattern, VIEW banks the mandala, two rounds bank 3 bonus points. Turning an empty cell resets the load, viewing in the dark shows grey glass.",
    "study": "New mechanic, no variant and no reskin, swarm batch 51 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cell loaded",
      "hint": "Cell loaded - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Tube turned",
      "hint": "Tube turned - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Light caught",
      "hint": "Light caught - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Mandala viewed",
      "hint": "Mandala viewed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "kaleidoscope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011433-snake-kaleidoscope-mirror-chamber",
    "✨ Snake Kaleidoscope Mirror Chamber",
    "Load the shards, turn the tube, catch the light, view the mandala.",
    95,
    5,
    4,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
