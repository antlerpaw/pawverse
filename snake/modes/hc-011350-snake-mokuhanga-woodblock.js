// New era handcrafted per-mode rules file, swarm batch 37 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011350-snake-mokuhanga-woodblock",
  "label": "🪵 Snake Mokuhanga Woodblock",
  "family": "mokuhanga",
  "desc": "Carve the block twice, ink the ridge, register the sheet, press the print.",
  "tempo": 0.98,
  "rules": {
    "objective": "The snake is the mokuhanga woodblock printer working water based pigment. The block is carved twice so the lines stand as ridges, pigment is brushed on the ridge, the sheet is registered in the kento corner marks, then pressed with the baren. A third carving cuts through the ridge, pressing off register misprints and wastes the pigment, and inking before carving fills the grain.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D mokuhanga map geometry in the three.js scene, 6 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "MOKUHANGA: CARVE twice, a third cut goes through. INK needs both carvings, early ink fills the grain. REGISTER seats the sheet in the kento marks. PRESS off register misprints and wastes the pigment.",
    "study": "New mechanic, no variant and no reskin, swarm batch 37 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Block carved",
      "hint": "Block carved - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Ridge inked",
      "hint": "Ridge inked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sheet registered",
      "hint": "Sheet registered - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Print pressed",
      "hint": "Print pressed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "mokuhanga",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011350-snake-mokuhanga-woodblock",
    "🪵 Snake Mokuhanga Woodblock",
    "Carve the block twice, ink the ridge, register the sheet, press the print.",
    108,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
