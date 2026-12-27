// New era handcrafted per-mode rules file, swarm 2026-12-27 20:44.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011251-snake-osier-hurdle-weave-in-out",
  "label": "🧺 Snake Osier Hurdle Weave In Out",
  "family": "hurdleweave",
  "desc": "Withies weave in and out of the sails, butt and tip alternating.",
  "tempo": 0.96,
  "rules": {
    "objective": "A hurdle is woven, not nailed: upright sails stand in a frame and osier withies run in front of one sail and behind the next, butt end then tip end, so thickness evens out along the panel. Weave two courses the same way and the panel bulges; skip a sail and the sheep find it by morning. The second panel is longer and the withies are shorter.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D hurdleweave map geometry in the three.js scene, 5 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "Direction flips every course: weave the pads left to right, then the next course runs right to left, butt and tip alternating like real withies.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:44. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Drive the sail stakes in a row",
      "hint": "Drive the sail stakes in a row - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Start the butt ends thick first",
      "hint": "Start the butt ends thick first - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Weave in front then behind",
      "hint": "Weave in front then behind - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Alternate tip ends each course",
      "hint": "Alternate tip ends each course - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Bind the top edge tight",
      "hint": "Bind the top edge tight - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "hurdleweave",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011251-snake-osier-hurdle-weave-in-out",
    "🧺 Snake Osier Hurdle Weave In Out",
    "Withies weave in and out of the sails, butt and tip alternating.",
    112,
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
