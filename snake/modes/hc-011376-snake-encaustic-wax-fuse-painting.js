// New era handcrafted per-mode rules file, swarm batch 41 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011376-snake-encaustic-wax-fuse-painting",
  "label": "✨ Snake Encaustic Wax Fuse Painting",
  "family": "encaustic",
  "desc": "Melt the wax, lay the pigment, fuse the layers, scrape it back.",
  "tempo": 1.06,
  "rules": {
    "objective": "Beeswax and resin melt on the hot palette and the snake head is the heated brush. Melt three measures of medium, lay pigmented wax in layers while it stays workable, fuse each layer into the one below with heat, then scrape the surface back to reveal the buried colour. Fusing before three pigment layers blisters the panel, and scraping unfused wax tears the painting off in sheets.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D encaustic map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "ENCAUSTIC: MELT liquefies one measure. PIGMENT lays one melted layer. FUSE needs three layers or the panel blisters. SCRAPE banks a fused painting and tears an unfused one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 41 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wax melted",
      "hint": "Wax melted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Pigment laid",
      "hint": "Pigment laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Layers fused",
      "hint": "Layers fused - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Surface scraped",
      "hint": "Surface scraped - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "encaustic",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011376-snake-encaustic-wax-fuse-painting",
    "✨ Snake Encaustic Wax Fuse Painting",
    "Melt the wax, lay the pigment, fuse the layers, scrape it back.",
    97,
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
