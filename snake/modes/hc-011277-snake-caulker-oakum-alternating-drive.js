// New era handcrafted per-mode rules file, swarm 2026-12-27 21:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011277-snake-caulker-oakum-alternating-drive",
  "label": "🚢 Snake Caulker Oakum Alternating Drive",
  "family": "oakumdrive",
  "desc": "Drive oakum left, right, left, right, then pay the seam with pitch.",
  "tempo": 0.98,
  "rules": {
    "objective": "A caulker drives tarred oakum into a hull seam alternating sides so the fibre packs even, then pays the seam with hot pitch. Driving one side only rolls the oakum out, pitching early seals a hollow seam, and the deer keep launching the boat.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D oakumdrive map geometry in the three.js scene, 6 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "LEFT, RIGHT, LEFT, RIGHT, then PITCH: four alternating drives pack the seam, a repeated side rolls the oakum out and resets it, pitch before four drives seals a hollow. Round two caulks more seams.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Seam raked clean",
      "hint": "Seam raked clean - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Oakum strand laid",
      "hint": "Oakum strand laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Driving alternating",
      "hint": "Driving alternating - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Seam packed even",
      "hint": "Seam packed even - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Pitch paid smooth",
      "hint": "Pitch paid smooth - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "oakumdrive",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011277-snake-caulker-oakum-alternating-drive",
    "🚢 Snake Caulker Oakum Alternating Drive",
    "Drive oakum left, right, left, right, then pay the seam with pitch.",
    112,
    6,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
