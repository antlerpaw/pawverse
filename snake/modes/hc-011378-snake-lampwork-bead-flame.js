// New era handcrafted per-mode rules file, swarm batch 42 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011378-snake-lampwork-bead-flame",
  "label": "✨ Snake Lampwork Bead Flame",
  "family": "lampwork",
  "desc": "Wind the bead, dot the colour, rake the dots, anneal it slow.",
  "tempo": 1.04,
  "rules": {
    "objective": "A torch flame heats glass rods and the snake head is the mandrel. Wind three wraps of molten glass into a bead, dot colour onto the hot surface, rake the dots into feathers while they still move, then anneal the bead slow so it does not crack. Raking before three dots tears bare glass, and skipping the anneal leaves a bead that cracks on the mandrel.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D lampwork map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "LAMPWORK: WIND wraps one measure. DOT needs a wound wrap. RAKE needs three dots or it tears bare glass. ANNEAL banks a raked bead and cracks an unraked one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 42 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bead wound",
      "hint": "Bead wound - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Dots melted",
      "hint": "Dots melted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Feathers raked",
      "hint": "Feathers raked - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Bead annealed",
      "hint": "Bead annealed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "lampwork",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011378-snake-lampwork-bead-flame",
    "✨ Snake Lampwork Bead Flame",
    "Wind the bead, dot the colour, rake the dots, anneal it slow.",
    98,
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
