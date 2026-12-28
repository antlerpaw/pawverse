// New era handcrafted per-mode rules file, swarm batch 47 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011410-snake-trapunto-quilt-relief",
  "label": "✨ Snake Trapunto Quilt Relief",
  "family": "trapunto",
  "desc": "Stitch the motif, slit the backing, stuff it plump, seal the slit.",
  "tempo": 1.02,
  "rules": {
    "objective": "Trapunto quilts a motif in outline, then slits the backing and stuffs each channel so the pattern rises in relief, and the snake head is the stuffing bodkin. Stitch three motif channels, slit the backing, stuff it plump, then seal the slit. Slitting unstitched cloth spills the wadding, and sealing flat channels irons the relief out.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D trapunto map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "TRAPUNTO: STITCH outlines one motif channel. SLIT opens one backing channel. STUFF needs three slit channels or the wadding spills. SEAL banks a plump relief and irons flat channels out.",
    "study": "New mechanic, no variant and no reskin, swarm batch 47 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Motif stitched",
      "hint": "Motif stitched - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Backing slit",
      "hint": "Backing slit - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Relief stuffed",
      "hint": "Relief stuffed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Slit sealed",
      "hint": "Slit sealed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "trapunto",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011410-snake-trapunto-quilt-relief",
    "✨ Snake Trapunto Quilt Relief",
    "Stitch the motif, slit the backing, stuff it plump, seal the slit.",
    99,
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
