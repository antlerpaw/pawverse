// New era handcrafted per-mode rules file, swarm batch 28 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011296-snake-ice-skate-edge-figures",
  "label": "⛸️ Snake Ice Skate Edge Figures",
  "family": "skateedges",
  "desc": "Skate the figure alternating feet, cross over on every fourth push.",
  "tempo": 1.08,
  "rules": {
    "objective": "The figure is traced on clean ice one push at a time and the snake body is the line left behind. Feet must alternate, inside and outside edges both count, and every fourth push must be an outside-edge crossover or the figure breaks.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D skateedges map geometry in the three.js scene, 6 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "EDGE FIGURE: push L-IN, L-OUT, R-IN or R-OUT. The same foot twice is a toe-pick trip and resets the figure, push four and eight must be an OUT edge crossover, eight clean pushes close the figure.",
    "study": "New mechanic, no variant and no reskin, swarm batch 28 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Edges set",
      "hint": "Edges set - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "First lobe traced",
      "hint": "First lobe traced - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Crossover clean",
      "hint": "Crossover clean - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Figure closed",
      "hint": "Figure closed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "skateedges",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011296-snake-ice-skate-edge-figures",
    "⛸️ Snake Ice Skate Edge Figures",
    "Skate the figure alternating feet, cross over on every fourth push.",
    108,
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
