// New era handcrafted per-mode rules file, swarm batch 42 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011377-snake-millefiori-cane-bundle",
  "label": "✨ Snake Millefiori Cane Bundle",
  "family": "millefiori",
  "desc": "Pull the cane, bundle the flowers, fuse the slice, polish the bloom.",
  "tempo": 1.0,
  "rules": {
    "objective": "Coloured glass rods are gathered into a flower cane and the snake head is the puller. Pull three canes thin so the pattern shrinks but stays true, bundle the flower canes tight, fuse the bundle until the slices marry, then cut and polish the bloom. Fusing before three canes are bundled shatters the pattern, and polishing a loose bundle grinds the flowers to dust.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D millefiori map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "MILLEFIORI: PULL draws one cane. BUNDLE packs one pulled cane. FUSE needs three bundled canes or the pattern shatters. POLISH banks a fused bloom and grinds a loose one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 42 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cane pulled",
      "hint": "Cane pulled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Flowers bundled",
      "hint": "Flowers bundled - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Slices fused",
      "hint": "Slices fused - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Bloom polished",
      "hint": "Bloom polished - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "millefiori",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011377-snake-millefiori-cane-bundle",
    "✨ Snake Millefiori Cane Bundle",
    "Pull the cane, bundle the flowers, fuse the slice, polish the bloom.",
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
