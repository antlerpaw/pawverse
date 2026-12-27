// New era handcrafted per-mode rules file, swarm 2026-12-27 21:24.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011263-snake-cooper-adze-hollowing",
  "label": "🪓 Snake Cooper Adze Hollowing",
  "family": "cooperadze",
  "desc": "The adze hollows the trough inside, then trims outside, never twice the same face.",
  "tempo": 1.02,
  "rules": {
    "objective": "A cooper hollows a trough with the adze, swinging inside the curve to scoop the belly, then stepping outside to trim the wall true, checking thickness with knuckles between passes. Two cuts on the same face dig a thin spot that splits when the trough fills, so the faces strictly alternate while the deer use the shavings as bedding.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D cooperadze map geometry in the three.js scene, 5 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "INSIDE scoops, OUTSIDE trims: the two faces must strictly alternate, and every third pair needs a KNOCK thickness check before the next scoop. Repeating a face gouges a thin spot and the count resets. Round two wants more pairs before the trough holds water.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:24. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Mark the belly line",
      "hint": "Mark the belly line - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "First inside scoop",
      "hint": "First inside scoop - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Trim the outside wall",
      "hint": "Trim the outside wall - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Knock for thickness",
      "hint": "Knock for thickness - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Trough holds water",
      "hint": "Trough holds water - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "cooperadze",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011263-snake-cooper-adze-hollowing",
    "🪓 Snake Cooper Adze Hollowing",
    "The adze hollows the trough inside, then trims outside, never twice the same face.",
    110,
    5,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
