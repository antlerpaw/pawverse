// New era handcrafted per-mode rules file, swarm 2026-12-27 19:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011243-snake-ropewalk-strand-lay",
  "label": "🪢 Snake Ropewalk Strand Lay",
  "family": "ropewalklay",
  "desc": "Twist strands one way, lay them back the other: torque cancels.",
  "tempo": 1.02,
  "rules": {
    "objective": "A ropewalk lays rope by opposed twists: yarns are twisted into strands one way, then strands are laid together the opposite way, so the stored torque cancels and the rope neither kinks nor unlays under load. Walk the top carriage back too fast and the lay runs long and soft; too slow and it chokes tight and short. Strand tension must match or one strand carries the whole load. The second rope is longer, with a tighter lay.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D ropewalklay map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "Opposed twist torque and lay length: carriage speed and strand tension balance.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 19:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Spin yarns to strand twist",
      "hint": "Spin yarns to strand twist - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Hook strands to the top",
      "hint": "Hook strands to the top - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Walk the carriage back",
      "hint": "Walk the carriage back - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Lay strands against the twist",
      "hint": "Lay strands against the twist - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Serve the ends before cutting",
      "hint": "Serve the ends before cutting - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "ropewalklay",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011243-snake-ropewalk-strand-lay",
    "🪢 Snake Ropewalk Strand Lay",
    "Twist strands one way, lay them back the other: torque cancels.",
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
