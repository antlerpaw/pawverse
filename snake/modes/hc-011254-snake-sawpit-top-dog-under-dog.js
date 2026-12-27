// New era handcrafted per-mode rules file, swarm 2026-12-27 20:44.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011254-snake-sawpit-top-dog-under-dog",
  "label": "🪚 Snake Sawpit Top Dog Under Dog",
  "family": "sawpit",
  "desc": "Top dog steers, under dog pulls: the pit saw only cuts on the down stroke.",
  "tempo": 1.02,
  "rules": {
    "objective": "A pit saw needs two sawyers and one rhythm: the top dog stands on the log steering the blade to the chalk line, the under dog in the pit pulls the cutting stroke and eats the sawdust. Push when you should pull and the blade buckles; wander off the line and the plank tapers. The second log is oak, longer, and the line is finer.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sawpit map geometry in the three.js scene, 4 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "Two ends only: alternate TOP and UNDER pads stroke by stroke. Hitting the same end twice buckles the blade and resets the stroke count.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:44. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Chalk the line on the log",
      "hint": "Chalk the line on the log - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Top dog sets the saw teeth",
      "hint": "Top dog sets the saw teeth - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Under dog pulls the stroke",
      "hint": "Under dog pulls the stroke - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Steer back to the chalk",
      "hint": "Steer back to the chalk - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Wedge the kerf open",
      "hint": "Wedge the kerf open - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "sawpit",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011254-snake-sawpit-top-dog-under-dog",
    "🪚 Snake Sawpit Top Dog Under Dog",
    "Top dog steers, under dog pulls: the pit saw only cuts on the down stroke.",
    104,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
