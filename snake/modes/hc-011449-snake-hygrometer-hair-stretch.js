// New era handcrafted per-mode rules file, swarm batch 54 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011449-snake-hygrometer-hair-stretch",
  "label": "✨ Snake Hygrometer Hair Stretch",
  "family": "hygrometer",
  "desc": "Degrease the hair, tension the bundle, calibrate the dial, read the damp.",
  "tempo": 1.0,
  "rules": {
    "objective": "A hair hygrometer reads damp air with a strand of human hair: degreased hair lengthens as it absorbs moisture and shortens as it dries, and a lever and pointer magnify that tiny stretch across a dial. Grease left on the hair seals it against the air, and a bundle tensioned before degreasing reads the oil, not the weather.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D hygrometer map geometry in the three.js scene, 4 obstacles, tick 99 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1, clock 120 s.",
    "special": "HYGROMETER: HAIR degreases the strand twice, TENSION hangs the counterweight, CALIBRATE only sets the dial over a tensioned bundle, READ banks the dampness, two rounds bank 3 bonus points. Tensioning greasy hair seals the strand, reading before calibrating reports the workshop, not the air.",
    "study": "New mechanic, no variant and no reskin, swarm batch 54 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Hair degreased",
      "hint": "Hair degreased - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bundle tensioned",
      "hint": "Bundle tensioned - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Dial calibrated",
      "hint": "Dial calibrated - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Dampness read",
      "hint": "Dampness read - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "hygrometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011449-snake-hygrometer-hair-stretch",
    "✨ Snake Hygrometer Hair Stretch",
    "Degrease the hair, tension the bundle, calibrate the dial, read the damp.",
    99,
    4,
    2,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
