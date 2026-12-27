// New era handcrafted per-mode rules file, swarm 2026-12-27 21:39.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011271-snake-water-gilding-leaf-laying",
  "label": "✨ Snake Water Gilding Leaf Laying",
  "family": "watergild",
  "desc": "Gold leaf laid on wet bole, only while the air is still.",
  "tempo": 1.0,
  "rules": {
    "objective": "A gilder lays gold leaf on red bole wetted with gilder water, floating each leaf down only while the air in the workshop is perfectly still, then burnishing with an agate once two leaves overlap. A breath at the wrong moment folds the leaf, and the deer are holding theirs.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D watergild map geometry in the three.js scene, 5 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "BOLE, WET, then LEAF twice, each leaf only inside the still-air window, then BURNISH: leaf in a draught folds and resets the panel, burnishing after one leaf tears it. Round two gilds more panels.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:39. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Red bole coat",
      "hint": "Red bole coat - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Wet the panel",
      "hint": "Wet the panel - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Leaf in still air",
      "hint": "Leaf in still air - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Second leaf overlaps",
      "hint": "Second leaf overlaps - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Agate burnish",
      "hint": "Agate burnish - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "watergild",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011271-snake-water-gilding-leaf-laying",
    "✨ Snake Water Gilding Leaf Laying",
    "Gold leaf laid on wet bole, only while the air is still.",
    110,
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
