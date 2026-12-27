// New era handcrafted per-mode rules file, swarm 2026-12-27 21:39.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011272-snake-sailmaker-boltrope-sewing",
  "label": "⛵ Snake Sailmaker Boltrope Sewing",
  "family": "boltrope",
  "desc": "Boltrope sewn to the sail edge, three stitches then a serving.",
  "tempo": 1.06,
  "rules": {
    "objective": "A sailmaker sews the boltrope to the edge of the sail with a needle palm, stretching the canvas taut, taking three stitches, then serving the rope with twine before the next stretch. The rope must neither pucker nor slacken, and the deer want a sail for the pond.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D boltrope map geometry in the three.js scene, 6 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "STRETCH once, SEW exactly three stitches, SERVE once, repeat: serving early puckers the edge and sewing a fourth stitch slackens it, both reset the stretch. Round two sews more stretches.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:39. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Stretch the canvas",
      "hint": "Stretch the canvas - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Three stitches",
      "hint": "Three stitches - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Serve the rope",
      "hint": "Serve the rope - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Edge runs fair",
      "hint": "Edge runs fair - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Sail bends on",
      "hint": "Sail bends on - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "boltrope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011272-snake-sailmaker-boltrope-sewing",
    "⛵ Snake Sailmaker Boltrope Sewing",
    "Boltrope sewn to the sail edge, three stitches then a serving.",
    106,
    6,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
