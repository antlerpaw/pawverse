// New era handcrafted per-mode rules file, swarm batch 58 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011476-snake-tensiometer-ring-pull",
  "label": "✨ Snake Tensiometer Ring Pull",
  "family": "tensiometer",
  "desc": "Level the ring, touch the surface, pull it slow, break the film.",
  "tempo": 1.1,
  "rules": {
    "objective": "A tensiometer pulls a platinum ring through a liquid surface and weighs the film that clings to it; a tilted ring breaks one side first and halves the reading.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tensiometer map geometry in the three.js scene, 7 obstacles, tick 90 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 120 s.",
    "special": "TENSIOMETER: LEVEL x1 TOUCH x2 PULL x1 FILM x1. LEVEL REFUSED - RING TILTED. FILM CLAIMED ON ONE SIDE. WEIGHED THE TILT, NOT THE FILM. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 58 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ring Levelled True",
      "hint": "Ring Levelled True - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Surface Touched Gentle",
      "hint": "Surface Touched Gentle - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Film Stretching Even",
      "hint": "Film Stretching Even - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Surface Tension Weighed True",
      "hint": "Surface Tension Weighed True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tensiometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011476-snake-tensiometer-ring-pull",
    "✨ Snake Tensiometer Ring Pull",
    "Level the ring, touch the surface, pull it slow, break the film.",
    90,
    7,
    64,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
