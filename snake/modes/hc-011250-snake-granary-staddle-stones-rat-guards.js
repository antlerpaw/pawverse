// New era handcrafted per-mode rules file, swarm 2026-12-27 20:36.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011250-snake-granary-staddle-stones-rat-guards",
  "label": "🌾 Snake Granary Staddle Stones Rat Guards",
  "family": "staddlestones",
  "desc": "Mushroom stones lift the granary, rats cannot climb the cap.",
  "tempo": 0.92,
  "rules": {
    "objective": "A granary on staddle stones floats above damp and rats: each stone post wears a mushroom cap wider than the shaft, and a rat climbing the post meets an overhang it cannot pass. Set a cap askew and the building rocks; let sacks lean against a post and you build the rats a ladder; store damp grain and the floor sweats from inside. The second harvest is bigger and the rats have read the plans.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D staddlestones map geometry in the three.js scene, 6 obstacles, tick 118 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.92, clock 120 s.",
    "special": "Cap overhang, level posts and no ladders: isolation is the whole defence.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:36. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Set the stone posts plumb",
      "hint": "Set the stone posts plumb - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Seat mushroom caps level",
      "hint": "Seat mushroom caps level - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Raise the granary frame",
      "hint": "Raise the granary frame - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Check no sack leans a post",
      "hint": "Check no sack leans a post - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Sweep the undercroft clear",
      "hint": "Sweep the undercroft clear - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "staddlestones",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011250-snake-granary-staddle-stones-rat-guards",
    "🌾 Snake Granary Staddle Stones Rat Guards",
    "Mushroom stones lift the granary, rats cannot climb the cap.",
    118,
    6,
    0,
    1,
    1,
    0,
    120,
    13,
    0
  ]
};
