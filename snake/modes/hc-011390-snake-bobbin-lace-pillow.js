// New era handcrafted per-mode rules file, swarm batch 44 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011390-snake-bobbin-lace-pillow",
  "label": "✨ Snake Bobbin Lace Pillow",
  "family": "bobbinlace",
  "desc": "Prick the pattern, cross the pairs, twist them back, pin the picots.",
  "tempo": 1.04,
  "rules": {
    "objective": "Bobbin lace is woven, not knotted: pairs of bobbins cross and twist around pins on a pricked pattern card, and the snake head is the lacemaker. Prick three pattern cards, cross the bobbin pairs over each other, twist each pair back, then pin the picot edge to hold the mesh. Crossing without a pricked pattern wanders, and pinning before the twist locks a hole where cloth should be.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D bobbinlace map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "BOBBIN LACE: PRICK marks one pattern card. CROSS swaps one bobbin pair. TWIST needs three crossed pairs or the mesh slips. PIN banks picot lace and tears loose mesh.",
    "study": "New mechanic, no variant and no reskin, swarm batch 44 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Pattern pricked",
      "hint": "Pattern pricked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Pairs crossed",
      "hint": "Pairs crossed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Pairs twisted",
      "hint": "Pairs twisted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Picots pinned",
      "hint": "Picots pinned - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "bobbinlace",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011390-snake-bobbin-lace-pillow",
    "✨ Snake Bobbin Lace Pillow",
    "Prick the pattern, cross the pairs, twist them back, pin the picots.",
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
