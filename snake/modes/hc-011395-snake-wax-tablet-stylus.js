// New era handcrafted per-mode rules file, swarm batch 45 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011395-snake-wax-tablet-stylus",
  "label": "✨ Snake Wax Tablet Stylus",
  "family": "waxtablet",
  "desc": "Smooth the wax, scratch the note, read it back, erase it flat.",
  "tempo": 1.0,
  "rules": {
    "objective": "A wax tablet is a wooden leaf recessed and filled with beeswax, written with the sharp end of a stylus and erased with the flat end, and the snake head is the scribe. Smooth three tablets, scratch a note on each, read the notes back, then erase them flat for reuse. Reading an unwritten tablet finds nothing, and erasing before reading loses the message for good.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D waxtablet map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "WAXTABLET: SMOOTH levels one tablet. WRITE scratches one note. READ needs three written tablets or the wax is blank. ERASE banks a clean leaf and wipes unread notes.",
    "study": "New mechanic, no variant and no reskin, swarm batch 45 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wax smoothed",
      "hint": "Wax smoothed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Note scratched",
      "hint": "Note scratched - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Note read back",
      "hint": "Note read back - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Leaf erased flat",
      "hint": "Leaf erased flat - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "waxtablet",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011395-snake-wax-tablet-stylus",
    "✨ Snake Wax Tablet Stylus",
    "Smooth the wax, scratch the note, read it back, erase it flat.",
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
