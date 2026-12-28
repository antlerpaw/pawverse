// New era handcrafted per-mode rules file, swarm batch 38 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011356-snake-scrimshaw-dot-shading",
  "label": "🦴 Snake Scrimshaw Dot Shading",
  "family": "scrimshaw",
  "desc": "Outline the ship, prick the shading dots, ink them, wipe the surface clean.",
  "tempo": 0.96,
  "rules": {
    "objective": "The polished bone plaque is clamped and the snake head holds the scribe. Outline the ship first, prick rows of shading dots inside the lines, rub ink into the pricks, and wipe the surface so only the dots stay dark. Ink before dots floods the plaque and wiping uninked work erases the shading.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D scrimshaw map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "SCRIMSHAW: OUTLINE first, DOT pricks shading up to three rows and only inside an outline. INK needs two dot rows or it floods and clears them. WIPE banks an inked plaque, wiping before ink rubs the dots away.",
    "study": "New mechanic, no variant and no reskin, swarm batch 38 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ship outlined",
      "hint": "Ship outlined - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Dots pricked",
      "hint": "Dots pricked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Ink rubbed",
      "hint": "Ink rubbed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Surface wiped",
      "hint": "Surface wiped - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "scrimshaw",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011356-snake-scrimshaw-dot-shading",
    "🦴 Snake Scrimshaw Dot Shading",
    "Outline the ship, prick the shading dots, ink them, wipe the surface clean.",
    96,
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
