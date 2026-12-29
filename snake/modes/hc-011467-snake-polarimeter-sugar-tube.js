// New era handcrafted per-mode rules file, swarm batch 57 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011467-snake-polarimeter-sugar-tube",
  "label": "✨ Snake Polarimeter Sugar Tube",
  "family": "polarimeter",
  "desc": "Fill the tube, turn the analyzer, find extinction, read the sugar.",
  "tempo": 1.05,
  "rules": {
    "objective": "A polarimeter passes polarized light through a sugar solution that rotates the plane; the analyzer is turned until the field goes dark again, and that rotation angle measures the sugar.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D polarimeter map geometry in the three.js scene, 5 obstacles, tick 95 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.05, clock 120 s.",
    "special": "POLARIMETER: FILL x1 TURN x2 DARK x1 SUGAR x1. FILL REFUSED - BUBBLE IN THE TUBE. DARK CLAIMED IN BRIGHT FIELD. READ THE LAMP ANGLE, NOT SUGAR. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 57 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Tube Filled Clear",
      "hint": "Tube Filled Clear - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Analyzer Turning Slow",
      "hint": "Analyzer Turning Slow - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Field Gone Dark",
      "hint": "Field Gone Dark - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Sugar Angle Read",
      "hint": "Sugar Angle Read - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "polarimeter",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011467-snake-polarimeter-sugar-tube",
    "✨ Snake Polarimeter Sugar Tube",
    "Fill the tube, turn the analyzer, find extinction, read the sugar.",
    95,
    5,
    1,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
