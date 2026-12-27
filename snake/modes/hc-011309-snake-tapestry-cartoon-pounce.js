// New era handcrafted per-mode rules file, swarm batch 30 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011309-snake-tapestry-cartoon-pounce",
  "label": "🧶 Snake Tapestry Cartoon Pounce",
  "family": "pouncecartoon",
  "desc": "Prick the cartoon, pounce the charcoal, weave two rows, beat them home.",
  "tempo": 1.02,
  "rules": {
    "objective": "The warp is stretched on the high loom and the snake head carries the pricking wheel. Prick the cartoon outline, dust charcoal through the holes with the pounce bag, weave weft rows over the transferred lines, and beat every second row home or the weave gaps and the picture drifts.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pouncecartoon map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "POUNCE CARTOON: PRICK three holes before POUNCE will transfer the cartoon. WEAVE lays a row, but a third row without BEAT gaps the weave and loses a row. BEAT after exactly two rows locks them; six beaten rows finish the tapestry panel.",
    "study": "New mechanic, no variant and no reskin, swarm batch 30 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cartoon pricked",
      "hint": "Cartoon pricked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Charcoal pounced",
      "hint": "Charcoal pounced - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Weft woven",
      "hint": "Weft woven - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Rows beaten",
      "hint": "Rows beaten - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pouncecartoon",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011309-snake-tapestry-cartoon-pounce",
    "🧶 Snake Tapestry Cartoon Pounce",
    "Prick the cartoon, pounce the charcoal, weave two rows, beat them home.",
    102,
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
