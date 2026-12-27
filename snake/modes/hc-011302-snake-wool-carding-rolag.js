// New era handcrafted per-mode rules file, swarm batch 29 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011302-snake-wool-carding-rolag",
  "label": "🐑 Snake Wool Carding Rolag",
  "family": "woolcard",
  "desc": "Card the tangles out, draft the rolag, spin three twists, ply it true.",
  "tempo": 0.96,
  "rules": {
    "objective": "The carding bench is buried in raw fleece and the snake head works the hand cards. Card the tangles out until the fibres lie one way, draft the rolag off the teeth, spin the twist in and ply the single back on itself before it overtwists and snaps.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D woolcard map geometry in the three.js scene, 6 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "WOOL CARDING: CARD raises alignment and drops one tangle from three. DRAFT only works at three alignment, earlier drafting tangles the fleece again. SPIN adds twist, a fifth twist snaps the yarn, and PLY banks the skein at three or four twists with no tangles left.",
    "study": "New mechanic, no variant and no reskin, swarm batch 29 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Fleece opened",
      "hint": "Fleece opened - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Rolag drafted",
      "hint": "Rolag drafted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Twist spun",
      "hint": "Twist spun - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Skein plied",
      "hint": "Skein plied - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "woolcard",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011302-snake-wool-carding-rolag",
    "🐑 Snake Wool Carding Rolag",
    "Card the tangles out, draft the rolag, spin three twists, ply it true.",
    104,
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
