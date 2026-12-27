// New era handcrafted per-mode rules file, swarm 2026-12-27 15:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011221-snake-archery-windage-holdover",
  "label": "🏹 Snake Archery Windage Holdover",
  "family": "archerywind",
  "desc": "Aim off for wind, hold over for drop, loose once.",
  "tempo": 1.0,
  "rules": {
    "objective": "An arrow falls the whole flight and the crosswind pushes it sideways the whole flight, so aiming at the gold guarantees a low, downwind miss. Aim into the wind by the drift and hold over by the drop, then loose: both errors add as vectors and neither forgives the other. Second end the wind flips and the range grows, so yesterday's aim point is now wrong on both axes.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D archerywind map geometry in the three.js scene, 4 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Two-axis error budget: wind drift and gravity drop solved together, wind flips and range grows in round two.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Read the flags",
      "hint": "Read the flags - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Aim into the wind",
      "hint": "Aim into the wind - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Hold over the gold",
      "hint": "Hold over the gold - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Settle the bow arm",
      "hint": "Settle the bow arm - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Loose clean",
      "hint": "Loose clean - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "archerywind",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011221-snake-archery-windage-holdover",
    "🏹 Snake Archery Windage Holdover",
    "Aim off for wind, hold over for drop, loose once.",
    104,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
