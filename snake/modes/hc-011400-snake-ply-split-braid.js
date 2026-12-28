// New era handcrafted per-mode rules file, swarm batch 45 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011400-snake-ply-split-braid",
  "label": "✨ Snake Ply Split Braid",
  "family": "plysplit",
  "desc": "Twist the cords, split the ply, pass it through, snug the braid.",
  "tempo": 1.06,
  "rules": {
    "objective": "Ply-split braiding twists cords first, then passes each cord through the split plies of its neighbour so the braid locks without any weaving, and the snake head is the braider. Twist three cords, split a ply open, pass the next cord through, then snug the braid down. Passing through an unsplit cord just shoves it aside, and snugging a loose braid locks the slack in forever.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D plysplit map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "PLYSPLIT: TWIST cords one length. SPLIT opens one ply. PASS needs three split plies or the cord shoves aside. SNUG banks a camel girth and locks loose slack in.",
    "study": "New mechanic, no variant and no reskin, swarm batch 45 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cord twisted",
      "hint": "Cord twisted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Ply split",
      "hint": "Ply split - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Cord passed through",
      "hint": "Cord passed through - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Braid snugged",
      "hint": "Braid snugged - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "plysplit",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011400-snake-ply-split-braid",
    "✨ Snake Ply Split Braid",
    "Twist the cords, split the ply, pass it through, snug the braid.",
    97,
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
