// New era handcrafted per-mode rules file, swarm batch 41 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011375-snake-sgraffito-plaster-scratch",
  "label": "✨ Snake Sgraffito Plaster Scratch",
  "family": "sgraffito",
  "desc": "Lay the dark coat, cover it pale, scratch the design, seal the wall.",
  "tempo": 0.96,
  "rules": {
    "objective": "Two tinted plaster coats wait on the wall and the snake head is the scratching tool. Lay three dark base coats, cover them with pale topcoat while both are still wet, scratch the design through the pale layer so the dark drawing shows, then seal the finished wall. Scratching before three covered coats tears bare brick, and sealing an unscratched wall hides the design forever.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sgraffito map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "SGRAFFITO: LAY spreads one dark base coat. COVER pales one laid coat. SCRATCH needs three covered coats or the tool tears bare brick. SEAL banks a scratched design and buries an unscratched one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 41 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Base laid",
      "hint": "Base laid - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Topcoat covered",
      "hint": "Topcoat covered - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Design scratched",
      "hint": "Design scratched - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Wall sealed",
      "hint": "Wall sealed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "sgraffito",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011375-snake-sgraffito-plaster-scratch",
    "✨ Snake Sgraffito Plaster Scratch",
    "Lay the dark coat, cover it pale, scratch the design, seal the wall.",
    104,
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
