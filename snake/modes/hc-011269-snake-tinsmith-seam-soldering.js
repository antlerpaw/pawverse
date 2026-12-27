// New era handcrafted per-mode rules file, swarm 2026-12-27 21:39.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011269-snake-tinsmith-seam-soldering",
  "label": "🔩 Snake Tinsmith Seam Soldering",
  "family": "tinsolder",
  "desc": "Flux, a hot iron in its window, then the seam runs bright.",
  "tempo": 1.04,
  "rules": {
    "objective": "A tinsmith solders a can seam: flux the joint, touch the copper iron only while it glows in its heat window, run the seam while the metal is bright, then let it cool untouched. Iron too cold makes a dry joint, iron too hot burns the flux black, and the deer keep asking for a watering can.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tinsolder map geometry in the three.js scene, 5 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "FLUX first, IRON only inside the heat window, SEAM while bright, COOL last: iron outside the window or seam before flux makes a dry joint and resets the can. Each full cycle solders one seam. Round two solders more seams.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:39. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Flux the joint",
      "hint": "Flux the joint - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Iron in the window",
      "hint": "Iron in the window - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Run the seam bright",
      "hint": "Run the seam bright - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Cool untouched",
      "hint": "Cool untouched - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Can holds water",
      "hint": "Can holds water - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tinsolder",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011269-snake-tinsmith-seam-soldering",
    "🔩 Snake Tinsmith Seam Soldering",
    "Flux, a hot iron in its window, then the seam runs bright.",
    108,
    5,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
