// New era handcrafted per-mode rules file, swarm batch 46 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011401-snake-intarsia-wood-inlay",
  "label": "✨ Snake Intarsia Wood Inlay",
  "family": "intarsia",
  "desc": "Saw the veneer, dry-fit the picture, glue it down, scrape it flush.",
  "tempo": 1.0,
  "rules": {
    "objective": "Intarsia cuts contrasting wood veneers into a picture that sits flush in a ground board, each piece sawn to its neighbour with no gap and no overlap, and the snake head is the fret saw. Saw three veneer pieces, dry-fit them edge to edge, glue the picture down, then scrape it flush. Gluing an untested fit traps a gap forever, and scraping wet glue tears the grain up.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D intarsia map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "INTARSIA: SAW cuts one veneer piece. FIT dry-fits one piece edge to edge. GLUE needs three fitted pieces or a gap gets trapped. SCRAPE banks a flush picture and tears wet grain.",
    "study": "New mechanic, no variant and no reskin, swarm batch 46 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Veneer sawn",
      "hint": "Veneer sawn - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Picture dry-fitted",
      "hint": "Picture dry-fitted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Inlay glued",
      "hint": "Inlay glued - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Surface scraped flush",
      "hint": "Surface scraped flush - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "intarsia",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011401-snake-intarsia-wood-inlay",
    "✨ Snake Intarsia Wood Inlay",
    "Saw the veneer, dry-fit the picture, glue it down, scrape it flush.",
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
