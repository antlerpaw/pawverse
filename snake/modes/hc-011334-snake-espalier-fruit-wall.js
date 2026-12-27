// New era handcrafted per-mode rules file, swarm batch 34 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011334-snake-espalier-fruit-wall",
  "label": "🍐 Snake Espalier Fruit Wall",
  "family": "espalier",
  "desc": "Train the pear, tie three arms, prune one tie away, fruit on the wall.",
  "tempo": 1.0,
  "rules": {
    "objective": "The snake is the wall gardener training a pear flat against warm brick. The leader is trained along the wires, three arms are tied in, then pruning cuts one tie away with the spare shoot, so the tree must still hold two ties after the cut or the fruiting arm tears loose. A fourth tie girdles the bark and all ties must be redone.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D espalier map geometry in the three.js scene, 8 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "ESPALIER: TRAIN first. TIE needs a trained leader, a fourth tie girdles the bark. PRUNE needs two or more ties and cuts one tie away. FRUIT banks only when pruned with two ties still holding.",
    "study": "New mechanic, no variant and no reskin, swarm batch 34 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Leader trained",
      "hint": "Leader trained - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Arms tied thrice",
      "hint": "Arms tied thrice - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Spare shoot pruned",
      "hint": "Spare shoot pruned - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Fruit on the wall",
      "hint": "Fruit on the wall - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "espalier",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011334-snake-espalier-fruit-wall",
    "🍐 Snake Espalier Fruit Wall",
    "Train the pear, tie three arms, prune one tie away, fruit on the wall.",
    102,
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
