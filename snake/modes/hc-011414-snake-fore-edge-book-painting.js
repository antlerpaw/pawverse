// New era handcrafted per-mode rules file, swarm batch 48 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011414-snake-fore-edge-book-painting",
  "label": "✨ Snake Fore-Edge Book Painting",
  "family": "foredge",
  "desc": "Fan the pages, paint the scene, gild the edge, close the book.",
  "tempo": 1.04,
  "rules": {
    "objective": "Fore-edge painting hides a watercolour on the fanned page edges of a book so it vanishes when the volume closes under gilt, and the snake head is the brush. Fan three page blocks, paint the hidden scene, gild the closed edge, then shelve the book shut. Painting un-fanned pages bleeds through the leaves, and shelving an ungilded edge rubs the scene away.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D foredge map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "FOREDGE: FAN spreads one page block. PAINT lays one scene band. GILD needs three painted bands or the gold seals blank paper. CLOSE banks a secret picture and rubs an ungilded one bare.",
    "study": "New mechanic, no variant and no reskin, swarm batch 48 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Pages fanned",
      "hint": "Pages fanned - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Scene painted",
      "hint": "Scene painted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Edge gilded",
      "hint": "Edge gilded - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Book closed",
      "hint": "Book closed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "foredge",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011414-snake-fore-edge-book-painting",
    "✨ Snake Fore-Edge Book Painting",
    "Fan the pages, paint the scene, gild the edge, close the book.",
    99,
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
