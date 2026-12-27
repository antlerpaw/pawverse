// New era handcrafted per-mode rules file, swarm 2026-12-27 21:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011262-snake-saddlery-two-needle-stitch",
  "label": "🐴 Snake Saddlery Two Needle Stitch",
  "family": "saddlestitch",
  "desc": "Two needles, one awl hole, waxed thread crossed in the leather.",
  "tempo": 1.0,
  "rules": {
    "objective": "Saddle stitching passes two needles through the same awl hole from opposite sides, waxed thread crossing inside the leather, so a broken thread never unzips the seam. The awl goes first, then left needle, then right, hole after hole along the strap, and the deer keep sitting on the finished reins.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D saddlestitch map geometry in the three.js scene, 5 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Awl, left, right, repeat: AWL opens the hole, LEFT and RIGHT needles must both pass before the next hole. Sending the same needle twice jams the hole and the stitch is pulled out; the awl pad only counts at the start of each hole.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Mark the stitch line",
      "hint": "Mark the stitch line - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Awl the first hole",
      "hint": "Awl the first hole - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Left needle through",
      "hint": "Left needle through - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Right needle crosses",
      "hint": "Right needle crosses - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Pull the seam tight",
      "hint": "Pull the seam tight - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "saddlestitch",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011262-snake-saddlery-two-needle-stitch",
    "🐴 Snake Saddlery Two Needle Stitch",
    "Two needles, one awl hole, waxed thread crossed in the leather.",
    108,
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
