// New era handcrafted per-mode rules file, swarm batch 39 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011363-snake-pietra-dura-stone-picture",
  "label": "✨ Snake Pietra Dura Stone Picture",
  "family": "pietradura",
  "desc": "Cut the stones, fit the picture, glue the slate, polish the seams.",
  "tempo": 1.06,
  "rules": {
    "objective": "Coloured hard stones and a slate slab wait and the snake head is the saw. Cut three stone pieces to the drawing, fit them edge to edge with no gaps, glue the picture to the slate, and polish until the seams vanish. Gluing a gappy fit locks the gaps forever, and polishing unglued pieces scatters them.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pietradura map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "PIETRA DURA: CUT shapes one stone, FIT seats one cut piece. GLUE needs three fitted pieces or it locks the gaps in. POLISH banks a glued picture and scatters an unglued one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 39 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Stones cut",
      "hint": "Stones cut - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Picture fitted",
      "hint": "Picture fitted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Glued to slate",
      "hint": "Glued to slate - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Seams polished",
      "hint": "Seams polished - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pietradura",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011363-snake-pietra-dura-stone-picture",
    "✨ Snake Pietra Dura Stone Picture",
    "Cut the stones, fit the picture, glue the slate, polish the seams.",
    106,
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
