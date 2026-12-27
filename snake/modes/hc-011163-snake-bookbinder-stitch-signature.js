// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011163-snake-bookbinder-stitch-signature",
  "label": "📚 Snake Bookbinder Stitch Signature",
  "family": "bookbinder",
  "desc": "Sew the signature in and out, reversing direction at each row end.",
  "tempo": 0.94,
  "rules": {
    "objective": "Sew the folded signature through eight holes: across the top row left to right, then back along the bottom row right to left, boustrophedon style, like an ox ploughing. The glowing hole is always the next stitch and the thread follows your head. One wrong hole tangles the thread and the whole signature unpicks. Finish the full stitch path to bind the book. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the bookbinder layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D bookbinder map geometry in the three.js scene, 3 obstacles, tick 100 ms, flags 33 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 105 s.",
    "special": "Boustrophedon stitch path: direction reverses at every row end, so a memorised left to right sweep fails on the return row.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011163-snake-bookbinder-stitch-signature",
    "📚 Snake Bookbinder Stitch Signature",
    "Sew the signature in and out, reversing direction at each row end.",
    100,
    3,
    33,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
