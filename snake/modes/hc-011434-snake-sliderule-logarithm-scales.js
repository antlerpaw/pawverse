// New era handcrafted per-mode rules file, swarm batch 51 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011434-snake-sliderule-logarithm-scales",
  "label": "✨ Snake Slide Rule Logarithm Scales",
  "family": "sliderule",
  "desc": "Set the slide, align the cursor, read the product, check the decade.",
  "tempo": 1.1,
  "rules": {
    "objective": "A slide rule multiplies by adding lengths: the C and D scales are logarithmic, so sliding one against the other adds the logs and the cursor hairline reads the product where the scales meet. Set the slide twice for two factors, align the cursor exactly on the mark, and check the decade by rough arithmetic, because the rule gives digits but never the decimal point.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sliderule map geometry in the three.js scene, 4 obstacles, tick 94 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 120 s.",
    "special": "SLIDERULE: SLIDE sets the two factors, CURSOR aligns the hairline, READ only reads an aligned cursor, DECADE banks the product, two rounds bank 3 bonus points. Reading an unaligned cursor resets the slide, skipping the decade check misplaces the point.",
    "study": "New mechanic, no variant and no reskin, swarm batch 51 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Slide set",
      "hint": "Slide set - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Cursor aligned",
      "hint": "Cursor aligned - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Product read",
      "hint": "Product read - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Decade checked",
      "hint": "Decade checked - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "sliderule",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011434-snake-sliderule-logarithm-scales",
    "✨ Snake Slide Rule Logarithm Scales",
    "Set the slide, align the cursor, read the product, check the decade.",
    94,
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
