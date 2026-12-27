// New era handcrafted per-mode rules file, swarm batch 34 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011330-snake-vermicompost-worm-bin",
  "label": "🪱 Snake Vermicompost Worm Bin",
  "family": "vermibin",
  "desc": "Lay the bedding, feed the worms twice, moisten the bin, harvest castings.",
  "tempo": 0.98,
  "rules": {
    "objective": "The snake is the worm keeper. Shredded bedding goes in first, then two feedings of scraps, then moisture so the worms work the whole bin instead of hiding in one corner. A third feeding before harvest breeds mites and the scraps must be scraped out, and dry castings cannot be harvested at all.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D vermibin map geometry in the three.js scene, 5 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "VERMIBIN: BEDDING first. FEED needs bedding, a third feeding breeds mites and resets the scraps. MOISTEN needs at least one feeding. HARVEST needs two feedings and a moist bin.",
    "study": "New mechanic, no variant and no reskin, swarm batch 34 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bedding laid",
      "hint": "Bedding laid - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Worms fed twice",
      "hint": "Worms fed twice - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Bin moistened",
      "hint": "Bin moistened - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Castings harvested",
      "hint": "Castings harvested - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "vermibin",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011330-snake-vermicompost-worm-bin",
    "🪱 Snake Vermicompost Worm Bin",
    "Lay the bedding, feed the worms twice, moisten the bin, harvest castings.",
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
