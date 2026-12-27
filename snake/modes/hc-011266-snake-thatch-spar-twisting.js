// New era handcrafted per-mode rules file, swarm 2026-12-27 21:24.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011266-snake-thatch-spar-twisting",
  "label": "🏠 Snake Thatch Spar Twisting",
  "family": "thatchspar",
  "desc": "Hazel spars are twisted to a point and driven to pin the thatch coat.",
  "tempo": 1.0,
  "rules": {
    "objective": "Thatch is pinned with spars: hazel rods split, twisted in the middle so the fibres lock, bent into a staple and driven through the coat into the battens below. The twist must alternate direction spar by spar or the row creeps sideways, and every spar is driven home before the next is twisted, deer nibbling the loose reed at the eaves.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D thatchspar map geometry in the three.js scene, 4 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "TWIST LEFT and TWIST RIGHT must alternate, and DRIVE must follow every twist before the next spar starts. Two twists the same way creep the row and reset it. Round two pins a longer row of spars.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:24. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Split the hazel",
      "hint": "Split the hazel - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Twist the first spar",
      "hint": "Twist the first spar - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Drive it home",
      "hint": "Drive it home - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Twist the other way",
      "hint": "Twist the other way - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Pin the whole row",
      "hint": "Pin the whole row - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "thatchspar",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011266-snake-thatch-spar-twisting",
    "🏠 Snake Thatch Spar Twisting",
    "Hazel spars are twisted to a point and driven to pin the thatch coat.",
    108,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
