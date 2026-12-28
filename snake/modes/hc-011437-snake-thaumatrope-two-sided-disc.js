// New era handcrafted per-mode rules file, swarm batch 52 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011437-snake-thaumatrope-two-sided-disc",
  "label": "✨ Snake Thaumatrope Two-Sided Disc",
  "family": "thaumatrope",
  "desc": "Draw the bird, draw the cage, string the disc, spin the pair into one.",
  "tempo": 1.06,
  "rules": {
    "objective": "A thaumatrope is a disc with one drawing on each side and strings through opposite edges: twist the strings, let go, and the disc spins so fast that persistence of vision fuses both drawings into one picture, the bird inside the cage. The two drawings must line up when flipped, because a misaligned back puts the bird beside the cage, and the strings must be wound evenly or the disc wobbles and the fusion breaks.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D thaumatrope map geometry in the three.js scene, 4 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "THAUMATROPE: FRONT draws the first picture, BACK draws its flipped twin, STRING only winds a disc drawn on both sides, SPIN banks the fused image, two rounds bank 3 bonus points. Stringing a blank side resets the drawing, spinning an unwound disc shows two pictures.",
    "study": "New mechanic, no variant and no reskin, swarm batch 52 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Front drawn",
      "hint": "Front drawn - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Back drawn",
      "hint": "Back drawn - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Strings wound",
      "hint": "Strings wound - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Image fused",
      "hint": "Image fused - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "thaumatrope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011437-snake-thaumatrope-two-sided-disc",
    "✨ Snake Thaumatrope Two-Sided Disc",
    "Draw the bird, draw the cage, string the disc, spin the pair into one.",
    96,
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
