// New era handcrafted per-mode rules file, swarm batch 27 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011287-snake-blackwork-counted-stitch",
  "label": "🧵 Snake Blackwork Counted Stitch",
  "family": "blackwork",
  "desc": "Count blackwork stitches by twos and threes to the exact row total.",
  "tempo": 0.98,
  "rules": {
    "objective": "A blackwork row is counted thread by thread over linen, and the snake head is the needle. Stitch pads add two, add three or unpick one, and the row only closes on the exact total shown, never one thread over.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D blackwork map geometry in the three.js scene, 4 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "COUNTED STITCH: PLUS2 and PLUS3 add stitches, UNPICK removes one but never below zero. Land exactly on the row total to close it, overshoot and the row is unpicked back to zero. Round two counts longer rows.",
    "study": "New mechanic, no variant and no reskin, swarm batch 27 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Linen hooped",
      "hint": "Linen hooped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Threads counted",
      "hint": "Threads counted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Row exact",
      "hint": "Row exact - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pattern true",
      "hint": "Pattern true - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "blackwork",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011287-snake-blackwork-counted-stitch",
    "🧵 Snake Blackwork Counted Stitch",
    "Count blackwork stitches by twos and threes to the exact row total.",
    98,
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
