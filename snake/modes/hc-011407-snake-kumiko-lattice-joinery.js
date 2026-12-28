// New era handcrafted per-mode rules file, swarm batch 47 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011407-snake-kumiko-lattice-joinery",
  "label": "✨ Snake Kumiko Lattice Joinery",
  "family": "kumiko",
  "desc": "Mark the strips, chisel the notches, lace the lattice, pin the frame.",
  "tempo": 1.0,
  "rules": {
    "objective": "Kumiko laces thin cedar strips into geometric lattice with half-lap notches and no nails, every crossing cut to a friction fit, and the snake head is the chisel. Mark three strip groups, chisel the notches, lace the lattice, then pin the frame square. Chiselling unmarked strips wanders off the pattern, and pinning an un-laced frame racks it crooked.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kumiko map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "KUMIKO: MARK tallies one strip group. CHISEL cuts one notch row. LACE needs three chiselled rows or the lattice springs apart. PIN banks a square frame and racks an un-laced one crooked.",
    "study": "New mechanic, no variant and no reskin, swarm batch 47 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Strips marked",
      "hint": "Strips marked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Notches chiselled",
      "hint": "Notches chiselled - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Lattice laced",
      "hint": "Lattice laced - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Frame pinned square",
      "hint": "Frame pinned square - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "kumiko",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011407-snake-kumiko-lattice-joinery",
    "✨ Snake Kumiko Lattice Joinery",
    "Mark the strips, chisel the notches, lace the lattice, pin the frame.",
    100,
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
