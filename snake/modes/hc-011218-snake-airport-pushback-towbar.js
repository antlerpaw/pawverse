// New era handcrafted per-mode rules file, swarm 2026-12-27 15:29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011218-snake-airport-pushback-towbar",
  "label": "✈️ Snake Airport Pushback Towbar",
  "family": "pushback",
  "desc": "Push the jet back on the line without jackknifing the towbar.",
  "tempo": 0.94,
  "rules": {
    "objective": "The tug pushes, the jet rolls backward, and the towbar between them has a hard angle limit: exceed it and the shear pin snaps. Steering the tug changes towbar angle, the jet nose gear lags and then swings, so corrections must be small and early. Push straight back, then swing the tail onto the taxiway centreline and stop on the mark. Second push is a heavier jet with slower nose gear response.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pushback map geometry in the three.js scene, 6 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 130 s.",
    "special": "Articulated towbar angle limit with lagging nose gear, small early corrections beat big late ones.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Connect towbar and pin",
      "hint": "Connect towbar and pin - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Push straight back slow",
      "hint": "Push straight back slow - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Watch towbar angle grow",
      "hint": "Watch towbar angle grow - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Swing tail to centreline",
      "hint": "Swing tail to centreline - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Stop on the mark",
      "hint": "Stop on the mark - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pushback",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011218-snake-airport-pushback-towbar",
    "✈️ Snake Airport Pushback Towbar",
    "Push the jet back on the line without jackknifing the towbar.",
    108,
    6,
    0,
    1,
    1,
    0,
    130,
    14,
    0
  ]
};
