// New era handcrafted per-mode rules file, swarm batch 48 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011415-snake-verre-eglomise-glass-gilding",
  "label": "✨ Snake Verre Eglomise Glass Gilding",
  "family": "eglomise",
  "desc": "Clean the glass, paint in reverse, gild the back, seal the panel.",
  "tempo": 0.98,
  "rules": {
    "objective": "Verre eglomise paints and gilds the back of glass so the image reads through the front in reverse order, highlights first, and the snake head is the gilder tip. Clean three glass panes, paint the reverse layers, lay gold leaf behind, then seal the panel. Painting dirty glass lifts in flakes, and sealing ungilded paint leaves it to tarnish black.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D eglomise map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "EGLOMISE: CLEAN polishes one pane. PAINT lays one reverse layer. GILD needs three painted layers or leaf sticks to bare glass. SEAL banks a mirror-bright panel and tarnishes an ungilded one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 48 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Glass cleaned",
      "hint": "Glass cleaned - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Reverse painted",
      "hint": "Reverse painted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Back gilded",
      "hint": "Back gilded - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Panel sealed",
      "hint": "Panel sealed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "eglomise",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011415-snake-verre-eglomise-glass-gilding",
    "✨ Snake Verre Eglomise Glass Gilding",
    "Clean the glass, paint in reverse, gild the back, seal the panel.",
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
