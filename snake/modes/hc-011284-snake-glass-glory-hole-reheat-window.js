// New era handcrafted per-mode rules file, swarm batch 26 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011284-snake-glass-glory-hole-reheat-window",
  "label": "🔥 Snake Glass Glory Hole Reheat Window",
  "family": "reheatwindow",
  "desc": "Reheat only while the glory hole breathes hot, shape between heats.",
  "tempo": 1.08,
  "rules": {
    "objective": "A glassblower reheats the gather at the glory hole and shapes it on the marver between heats. The hole breathes in a cycle: reheating while it draws cold chills the glass and it cracks.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D reheatwindow map geometry in the three.js scene, 5 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "HEAT WINDOW: REHEAT only counts while the glory hole glows hot in its breathing cycle, then SHAPE once before the next heat. Three heats finish a piece. A cold reheat is refused, never a silent lock. Round two blows more pieces.",
    "study": "New mechanic, no variant and no reskin, swarm batch 26 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Gather gathered",
      "hint": "Gather gathered - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Reheated hot",
      "hint": "Reheated hot - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Shaped on marver",
      "hint": "Shaped on marver - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Piece annealed",
      "hint": "Piece annealed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "reheatwindow",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011284-snake-glass-glory-hole-reheat-window",
    "🔥 Snake Glass Glory Hole Reheat Window",
    "Reheat only while the glory hole breathes hot, shape between heats.",
    108,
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
