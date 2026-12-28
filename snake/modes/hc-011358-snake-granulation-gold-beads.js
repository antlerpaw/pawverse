// New era handcrafted per-mode rules file, swarm batch 38 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011358-snake-granulation-gold-beads",
  "label": "✨ Snake Granulation Gold Beads",
  "family": "granulation",
  "desc": "Make the gold beads, place them one by one, fuse without solder, quench.",
  "tempo": 1.06,
  "rules": {
    "objective": "Gold dust and a charcoal block wait and the snake head rolls each bead. Make three tiny beads, place them one by one on the pendant, fuse them to the surface with heat alone, and quench. Fusing fewer than three beads melts them into one blob, and quenching unfused beads cracks them off.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D granulation map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "GRANULATION: MAKE rolls a bead, PLACE sets one made bead on the pendant. FUSE needs three placed beads or they melt into a blob and are lost. QUENCH banks a fused pendant and cracks an unfused one clean.",
    "study": "New mechanic, no variant and no reskin, swarm batch 38 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Beads made",
      "hint": "Beads made - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Beads placed",
      "hint": "Beads placed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Fused solderless",
      "hint": "Fused solderless - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Quenched bright",
      "hint": "Quenched bright - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "granulation",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011358-snake-granulation-gold-beads",
    "✨ Snake Granulation Gold Beads",
    "Make the gold beads, place them one by one, fuse without solder, quench.",
    106,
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
