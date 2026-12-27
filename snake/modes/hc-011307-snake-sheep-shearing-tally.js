// New era handcrafted per-mode rules file, swarm batch 30 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011307-snake-sheep-shearing-tally",
  "label": "🐑 Snake Sheep Shearing Tally",
  "family": "shearing",
  "desc": "Catch, belly first, long blows, release a whole fleece with no second cuts.",
  "tempo": 1.04,
  "rules": {
    "objective": "The shearing board is lanolin-slick and the snake head guides the handpiece. Catch the sheep, clear the belly wool first, then take long blows down the side. A long blow before the belly is clear makes second cuts that dock the fleece, and release only banks a fleece of four clean blows.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D shearing map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "SHEARING TALLY: CATCH settles the sheep. BELLY must come before any LONG blow or each early blow is a second cut that halves the tally. Four long blows after the belly, then RELEASE banks the whole fleece; releasing early lets the sheep kick free unshorn.",
    "study": "New mechanic, no variant and no reskin, swarm batch 30 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Sheep caught",
      "hint": "Sheep caught - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Belly cleared",
      "hint": "Belly cleared - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Long blows",
      "hint": "Long blows - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Fleece released",
      "hint": "Fleece released - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "shearing",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011307-snake-sheep-shearing-tally",
    "🐑 Snake Sheep Shearing Tally",
    "Catch, belly first, long blows, release a whole fleece with no second cuts.",
    104,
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
