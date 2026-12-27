// New era handcrafted per-mode rules file, swarm 2026-12-27 19:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011240-snake-tidal-fish-weir-ebb",
  "label": "🐟 Snake Tidal Fish Weir Ebb",
  "family": "fishweir",
  "desc": "V fences on the flats: fish enter on flood, the ebb strands them.",
  "tempo": 1.0,
  "rules": {
    "objective": "A tidal fish weir is a V of woven fences on the mudflats with a trap at the point. On the flood, fish swim over the fence tops into the arms; on the ebb the falling water strands them and the fences guide them down to the trap - but only if the fence is high enough to hold them yet low enough to let them in, and only if you empty the trap before the next flood frees the catch. The second tide runs higher and faster.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D fishweir map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Tide height against fence height: entry on flood, guiding on ebb, trap emptied in time.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 19:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Weave the V fence arms",
      "hint": "Weave the V fence arms - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Set fence height to the tide",
      "hint": "Set fence height to the tide - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Let the flood carry fish in",
      "hint": "Let the flood carry fish in - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Guide the ebb to the trap",
      "hint": "Guide the ebb to the trap - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Empty before the next flood",
      "hint": "Empty before the next flood - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "fishweir",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011240-snake-tidal-fish-weir-ebb",
    "🐟 Snake Tidal Fish Weir Ebb",
    "V fences on the flats: fish enter on flood, the ebb strands them.",
    106,
    5,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
