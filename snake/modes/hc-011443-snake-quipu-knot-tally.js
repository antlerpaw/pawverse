// New era handcrafted per-mode rules file, swarm batch 53 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011443-snake-quipu-knot-tally",
  "label": "✨ Snake Quipu Knot Tally",
  "family": "quipu",
  "desc": "Hang the main cord, tie the digit knots, leave the zero gap, read the tally.",
  "tempo": 1.04,
  "rules": {
    "objective": "A quipu records numbers in knotted pendant cords hanging from one main cord: position down a pendant is the decimal place, a cluster of simple knots is the digit, and a bare gap is zero, so 407 is four knots, an empty space, then seven. The count only reads true when every pendant hangs from the same main cord in order, because a loose cord has no place value at all.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D quipu map geometry in the three.js scene, 4 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "QUIPU: CORD hangs the main cord twice, KNOTS ties three digit clusters down the pendants, GAP leaves the zero space bare, READ banks the tally, two rounds bank 3 bonus points. Knotting before the cord hangs drops the clusters, reading before the gap closes turns 407 into 47.",
    "study": "New mechanic, no variant and no reskin, swarm batch 53 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Main cord hung",
      "hint": "Main cord hung - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Digit knots tied",
      "hint": "Digit knots tied - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Zero gap left",
      "hint": "Zero gap left - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Tally read back",
      "hint": "Tally read back - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "quipu",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011443-snake-quipu-knot-tally",
    "✨ Snake Quipu Knot Tally",
    "Hang the main cord, tie the digit knots, leave the zero gap, read the tally.",
    97,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
