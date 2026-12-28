// New era handcrafted per-mode rules file, swarm batch 39 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011360-snake-niello-black-inlay",
  "label": "✨ Snake Niello Black Inlay",
  "family": "niello",
  "desc": "Engrave the silver, fill with niello, fire it black, scrape it flush.",
  "tempo": 1.04,
  "rules": {
    "objective": "A silver plaque and black niello powder wait and the snake head is the graver. Engrave three grooves, fill them with the sulphur mix, fire until it melts black into the cuts, and scrape the surface flush. Firing unfilled grooves oxidises them shut, and scraping unfired powder wipes the design away.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D niello map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "NIELLO: ENGRAVE cuts one groove, FILL packs one cut groove. FIRE needs three filled grooves or the heat seals the rest empty. SCRAPE banks fired niello and wipes unfired powder clean off.",
    "study": "New mechanic, no variant and no reskin, swarm batch 39 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Grooves engraved",
      "hint": "Grooves engraved - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Grooves filled",
      "hint": "Grooves filled - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Fired black",
      "hint": "Fired black - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Scraped flush",
      "hint": "Scraped flush - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "niello",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011360-snake-niello-black-inlay",
    "✨ Snake Niello Black Inlay",
    "Engrave the silver, fill with niello, fire it black, scrape it flush.",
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
