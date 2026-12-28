// New era handcrafted per-mode rules file, swarm batch 49 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011423-snake-collagraph-plate-build",
  "label": "✨ Snake Collagraph Plate Build",
  "family": "collagraph",
  "desc": "Cut the board, glue the textures, seal the surface, ink and print the relief.",
  "tempo": 1.06,
  "rules": {
    "objective": "A collagraph plate is built, not cut into: cardboard, fabric, grit and string are glued to a board, sealed so ink cannot soak in, then inked intaglio and relief at once. Cut three board shapes, glue the textures down, seal every thirsty edge, then print. Printing unsealed board drinks the ink and tears under the press.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D collagraph map geometry in the three.js scene, 7 obstacles, tick 94 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "COLLAGRAPH: CUT starts the work. GLUE needs three cut plays first. SEAL only counts after three glue plays, wrong order resets the stage. PRINT banks the round, two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 49 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Board cut",
      "hint": "Board cut - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Textures glued",
      "hint": "Textures glued - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Surface sealed",
      "hint": "Surface sealed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Relief printed",
      "hint": "Relief printed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "collagraph",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011423-snake-collagraph-plate-build",
    "✨ Snake Collagraph Plate Build",
    "Cut the board, glue the textures, seal the surface, ink and print the relief.",
    94,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
