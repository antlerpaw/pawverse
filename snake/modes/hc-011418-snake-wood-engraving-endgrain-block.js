// New era handcrafted per-mode rules file, swarm batch 48 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011418-snake-wood-engraving-endgrain-block",
  "label": "✨ Snake Wood Engraving Endgrain Block",
  "family": "woodengrave",
  "desc": "Blacken the block, engrave white lines, proof the cut, edition the print.",
  "tempo": 1.06,
  "rules": {
    "objective": "Wood engraving cuts white lines with a burin into the end grain of boxwood, across the grain so the finest cross-hatching holds, and the snake head is the burin. Blacken three block faces, engrave the white lines, proof the cut, then edition the print run. Engraving unblackened wood hides every cut, and editioning an unproofed block repeats the same slipped line forever.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D woodengrave map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "WOODENGRAVE: BLACKEN inks one block face. ENGRAVE cuts one white-line passage. PROOF needs three engraved passages or the proof shows bare wood. EDITION banks a numbered run and repeats an unproofed slip.",
    "study": "New mechanic, no variant and no reskin, swarm batch 48 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Block blackened",
      "hint": "Block blackened - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Lines engraved",
      "hint": "Lines engraved - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Cut proofed",
      "hint": "Cut proofed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Edition printed",
      "hint": "Edition printed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "woodengrave",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011418-snake-wood-engraving-endgrain-block",
    "✨ Snake Wood Engraving Endgrain Block",
    "Blacken the block, engrave white lines, proof the cut, edition the print.",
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
