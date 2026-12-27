// New era handcrafted per-mode rules file, swarm batch 31 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011313-snake-slate-quarry-split",
  "label": "🪨 Snake Slate Quarry Split",
  "family": "slatesplit",
  "desc": "Drive two wedges, tap the grain, split the block, dress the slate true.",
  "tempo": 1.0,
  "rules": {
    "objective": "The quarry block shows its grain and the snake head carries the wedges. Drive two wedges along the grain line, tap once to start the split running, split the block open, then dress the rough slate to size. A third tap shatters the block into roofing gravel.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D slatesplit map geometry in the three.js scene, 7 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "SLATE SPLIT: WEDGE drives a wedge, two are needed. TAP starts the grain, a third tap shatters the block. SPLIT opens it only with two wedges and at least one tap. DRESS banks a finished slate only from a clean split.",
    "study": "New mechanic, no variant and no reskin, swarm batch 31 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wedges driven",
      "hint": "Wedges driven - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Grain tapped",
      "hint": "Grain tapped - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Block split",
      "hint": "Block split - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Slate dressed",
      "hint": "Slate dressed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "slatesplit",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011313-snake-slate-quarry-split",
    "🪨 Snake Slate Quarry Split",
    "Drive two wedges, tap the grain, split the block, dress the slate true.",
    100,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
