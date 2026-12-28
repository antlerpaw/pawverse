// New era handcrafted per-mode rules file, swarm batch 49 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011424-snake-monotype-ghost-print",
  "label": "✨ Snake Monotype Ghost Print",
  "family": "monotype",
  "desc": "Paint the plate, lay the damp sheet, crank the press, chase the ghost.",
  "tempo": 1.02,
  "rules": {
    "objective": "Monotype paints once on a smooth plate and prints a single image, leaving only a faint ghost for a second pull. Paint three wet passages, lay the damp sheet without shifting, crank the press in one steady pass, then chase the ghost. Cranking a dry plate prints nothing, and rewetting the ghost drowns it.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D monotype map geometry in the three.js scene, 4 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "MONOTYPE: PAINT starts the work. LAY needs three paint plays first. CRANK only counts after three lay plays, wrong order resets the stage. GHOST banks the round, two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 49 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Plate painted",
      "hint": "Plate painted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Sheet laid",
      "hint": "Sheet laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Press cranked",
      "hint": "Press cranked - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Ghost chased",
      "hint": "Ghost chased - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "monotype",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011424-snake-monotype-ghost-print",
    "✨ Snake Monotype Ghost Print",
    "Paint the plate, lay the damp sheet, crank the press, chase the ghost.",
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
