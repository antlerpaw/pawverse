// New era handcrafted per-mode rules file, swarm batch 39 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011359-snake-filigree-wire-scrolls",
  "label": "✨ Snake Filigree Wire Scrolls",
  "family": "filigree",
  "desc": "Draw the wire, curl three scrolls, solder the frame, pickle bright.",
  "tempo": 1.0,
  "rules": {
    "objective": "Fine silver wire and a charcoal block wait and the snake head is the drawplate. Draw the wire thin, curl three scrolls into the frame, solder only where scrolls touch, and pickle the piece bright. Soldering fewer than three scrolls floods the openwork, and pickling unsoldered scrolls springs them loose.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D filigree map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "FILIGREE: DRAW thins one wire length, CURL bends one scroll. SOLDER needs three curled scrolls or the solder floods and they are lost. PICKLE banks a soldered frame and springs an unsoldered one apart.",
    "study": "New mechanic, no variant and no reskin, swarm batch 39 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wire drawn",
      "hint": "Wire drawn - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Scrolls curled",
      "hint": "Scrolls curled - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Frame soldered",
      "hint": "Frame soldered - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pickled bright",
      "hint": "Pickled bright - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "filigree",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011359-snake-filigree-wire-scrolls",
    "✨ Snake Filigree Wire Scrolls",
    "Draw the wire, curl three scrolls, solder the frame, pickle bright.",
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
