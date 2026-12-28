// New era handcrafted per-mode rules file, swarm batch 38 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011355-snake-marquetry-veneer-picture",
  "label": "🪵 Snake Marquetry Veneer Picture",
  "family": "marquetry",
  "desc": "Cut each veneer, fit it to the picture, glue the packet, press it flat.",
  "tempo": 1.04,
  "rules": {
    "objective": "Veneer leaves in six woods cover the bench and the snake head guides the knife. Cut a piece, fit it into the picture before cutting the next, glue the assembled packet, and press it flat. Two loose cuts curl and confuse the picture, and pressing unglued pieces shifts every seam.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D marquetry map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "MARQUETRY: CUT then FIT, alternating, three fitted pieces complete the picture. A second CUT before FIT curls the loose piece away. GLUE only on a complete picture, PRESS banks the glued packet and refuses an unglued one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 38 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Veneer cut",
      "hint": "Veneer cut - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Piece fitted",
      "hint": "Piece fitted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Packet glued",
      "hint": "Packet glued - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pressed flat",
      "hint": "Pressed flat - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "marquetry",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011355-snake-marquetry-veneer-picture",
    "🪵 Snake Marquetry Veneer Picture",
    "Cut each veneer, fit it to the picture, glue the packet, press it flat.",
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
