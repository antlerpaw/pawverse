// New era handcrafted per-mode rules file, swarm batch 48 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011413-snake-cane-webbing-chair-seat",
  "label": "✨ Snake Cane Webbing Chair Seat",
  "family": "caneweb",
  "desc": "Soak the cane, peg the holes, weave six ways, bind the edge.",
  "tempo": 1.0,
  "rules": {
    "objective": "Cane webbing laces rattan strand through drilled chair rails in six directions until hexagonal holes open across the seat, and the snake head is the bodkin. Soak three cane bundles, peg the starter holes, weave the six-way pattern, then bind the edge with spline. Pegging dry cane snaps it in the holes, and binding an unwoven seat pulls the rails inward.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D caneweb map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "CANEWEB: SOAK wets one cane bundle. PEG pins one starter row. WEAVE needs three pegged rows or the hexagon collapses. BIND banks a drum-tight seat and warps an unwoven one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 48 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cane soaked",
      "hint": "Cane soaked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Holes pegged",
      "hint": "Holes pegged - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Six ways woven",
      "hint": "Six ways woven - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Edge bound",
      "hint": "Edge bound - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "caneweb",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011413-snake-cane-webbing-chair-seat",
    "✨ Snake Cane Webbing Chair Seat",
    "Soak the cane, peg the holes, weave six ways, bind the edge.",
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
