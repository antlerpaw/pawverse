// New era handcrafted per-mode rules file, swarm batch 56 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011464-snake-refractometer-prism-drop",
  "label": "✨ Snake Refractometer Prism Drop",
  "family": "refractometer",
  "desc": "Clean the prism, lay the drop, close the lid, read the shadow line.",
  "tempo": 0.96,
  "rules": {
    "objective": "A refractometer measures how much a drop of liquid bends light at a glass prism boundary; the shadow line where total internal reflection begins gives the refractive index, but a dirty prism or a bubble in the drop moves that line and lies.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D refractometer map geometry in the three.js scene, 4 obstacles, tick 100 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "REFRACTOMETER: CLEAN x2 DROP x1 LID x1 SHADOW x1. CLEAN REFUSED - OLD SAMPLE DRY. LID CLOSED ON A BUBBLE. READ THE BUBBLE AS SUGAR. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 56 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Prism Face Clean",
      "hint": "Prism Face Clean - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Drop Spread Without Bubbles",
      "hint": "Drop Spread Without Bubbles - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Lid Closed Even",
      "hint": "Lid Closed Even - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Shadow Line Read True",
      "hint": "Shadow Line Read True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "refractometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011464-snake-refractometer-prism-drop",
    "✨ Snake Refractometer Prism Drop",
    "Clean the prism, lay the drop, close the lid, read the shadow line.",
    100,
    4,
    16,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
