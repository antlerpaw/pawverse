// New era handcrafted per-mode rules file, swarm batch 50 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011425-snake-sextant-sight-reduction",
  "label": "✨ Snake Sextant Sight Reduction",
  "family": "sextant",
  "desc": "Swing the arc, rock the horizon, read the vernier, plot the fix.",
  "tempo": 1.0,
  "rules": {
    "objective": "A sextant measures the angle between a star and the horizon: swing the index arm until the reflected star kisses the sea line, rock the frame side to side to find the true lowest point, read degrees and minutes off the vernier, then plot the position line. Reading before the rock settles bakes the error into the fix, and plotting an unread sight is dead reckoning in a fancy hat.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sextant map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "SEXTANT: SWING sets the arm, ROCK must follow each swing to settle the horizon, alternating twice. READ only counts with two settled swings, PLOT banks the fix, two rounds bank 3 bonus points. Two swings in a row without rocking drift the index error and reset the stage.",
    "study": "New mechanic, no variant and no reskin, swarm batch 50 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Arm swung",
      "hint": "Arm swung - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Horizon rocked",
      "hint": "Horizon rocked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Vernier read",
      "hint": "Vernier read - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Fix plotted",
      "hint": "Fix plotted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "sextant",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011425-snake-sextant-sight-reduction",
    "✨ Snake Sextant Sight Reduction",
    "Swing the arc, rock the horizon, read the vernier, plot the fix.",
    100,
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
