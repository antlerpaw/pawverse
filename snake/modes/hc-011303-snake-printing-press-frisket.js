// New era handcrafted per-mode rules file, swarm batch 29 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011303-snake-printing-press-frisket",
  "label": "🖨️ Snake Printing Press Frisket",
  "family": "frisketpress",
  "desc": "Ink the forme twice, lay the sheet, pull once, peel the clean proof.",
  "tempo": 1.0,
  "rules": {
    "objective": "The hand press stands with its frisket open and the snake head is the pressman. Ink the forme exactly twice, lay a damp sheet on the tympan, pull the bar once and peel the proof clean, because a third inking blots and a dry pull smudges.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D frisketpress map geometry in the three.js scene, 7 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "FRISKET PRESS: INK builds the film, exactly two inkings is right and a third must be cleaned off back to zero. LAY the sheet, PULL only at two inkings or the sheet smudges and is wasted, then PEEL to bank the clean proof.",
    "study": "New mechanic, no variant and no reskin, swarm batch 29 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Forme inked",
      "hint": "Forme inked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Sheet laid",
      "hint": "Sheet laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Bar pulled",
      "hint": "Bar pulled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Proof peeled",
      "hint": "Proof peeled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "frisketpress",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011303-snake-printing-press-frisket",
    "🖨️ Snake Printing Press Frisket",
    "Ink the forme twice, lay the sheet, pull once, peel the clean proof.",
    100,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
