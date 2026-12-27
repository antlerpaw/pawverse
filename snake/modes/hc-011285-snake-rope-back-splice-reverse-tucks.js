// New era handcrafted per-mode rules file, swarm batch 26 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011285-snake-rope-back-splice-reverse-tucks",
  "label": "🪢 Snake Rope Back Splice Reverse Tucks",
  "family": "backsplice",
  "desc": "Back splice tucks run against the lay: four, three, two, one, then roll.",
  "tempo": 0.96,
  "rules": {
    "objective": "A rigger finishes a rope end with a back splice, tucking each strand against the lay in reverse order so the crown locks. Tucking in plain order unravels the crown the moment it is rolled.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D backsplice map geometry in the three.js scene, 4 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "REVERSE TUCKS FOUR THREE TWO ONE, then ROLL the splice smooth underfoot. The pads sit in counting order, your route must not. A wrong tuck unravels the crown. Round two splices more rope ends.",
    "study": "New mechanic, no variant and no reskin, swarm batch 26 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Crown formed",
      "hint": "Crown formed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Reverse tucks done",
      "hint": "Reverse tucks done - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Rolled smooth",
      "hint": "Rolled smooth - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "End whipped",
      "hint": "End whipped - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "backsplice",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011285-snake-rope-back-splice-reverse-tucks",
    "🪢 Snake Rope Back Splice Reverse Tucks",
    "Back splice tucks run against the lay: four, three, two, one, then roll.",
    96,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
