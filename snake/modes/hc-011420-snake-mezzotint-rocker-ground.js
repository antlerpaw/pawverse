// New era handcrafted per-mode rules file, swarm batch 49 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011420-snake-mezzotint-rocker-ground",
  "label": "✨ Snake Mezzotint Rocker Ground",
  "family": "mezzotint",
  "desc": "Rock the ground dark, scrape the lights, burnish the highlights, print from black.",
  "tempo": 0.99,
  "rules": {
    "objective": "Mezzotint works dark to light: a rocker pits the whole plate so it would print solid black, then scraper and burnisher smooth areas back toward white. Rock three ground passes, scrape the mid lights, burnish only the highlights, then print. Scraping an unrocked plate makes grey scratches, and burnishing everything erases the night.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D mezzotint map geometry in the three.js scene, 6 obstacles, tick 101 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.99, clock 120 s.",
    "special": "MEZZOTINT: ROCK starts the work. SCRAPE needs three rock plays first. BURNISH only counts after three scrape plays, wrong order resets the stage. PRINT banks the round, two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 49 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ground rocked",
      "hint": "Ground rocked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Lights scraped",
      "hint": "Lights scraped - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Highlights burnished",
      "hint": "Highlights burnished - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Black printed",
      "hint": "Black printed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "mezzotint",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011420-snake-mezzotint-rocker-ground",
    "✨ Snake Mezzotint Rocker Ground",
    "Rock the ground dark, scrape the lights, burnish the highlights, print from black.",
    101,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
