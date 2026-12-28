// New era handcrafted per-mode rules file, swarm batch 37 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011349-snake-gyotaku-fish-print",
  "label": "🐟 Snake Gyotaku Fish Print",
  "family": "gyotaku",
  "desc": "Ink the fish twice, lay the paper, rub three times, peel the print.",
  "tempo": 1.04,
  "rules": {
    "objective": "The snake is the gyotaku printer taking a direct print from a real fish. Ink is dabbed on the fish twice, paper is laid over the scales, rubbed three times so every fin prints, then peeled away. A third inking floods the scales, a fourth rub smears the print, and rubbing before the paper is laid just inks your own head.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D gyotaku map geometry in the three.js scene, 8 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "GYOTAKU: INK twice, a third inking floods the scales. LAY needs both inkings. RUB three times, a fourth smears it. PEEL only lifts a thrice rubbed print. Rubbing bare paper wastes the ink.",
    "study": "New mechanic, no variant and no reskin, swarm batch 37 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Fish inked",
      "hint": "Fish inked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Paper laid",
      "hint": "Paper laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Print rubbed",
      "hint": "Print rubbed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Print peeled",
      "hint": "Print peeled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "gyotaku",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011349-snake-gyotaku-fish-print",
    "🐟 Snake Gyotaku Fish Print",
    "Ink the fish twice, lay the paper, rub three times, peel the print.",
    100,
    8,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
