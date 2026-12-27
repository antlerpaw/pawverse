// New era handcrafted per-mode rules file, swarm 2026-12-27 20:44.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011253-snake-dovecote-potence-ladder",
  "label": "🕊️ Snake Dovecote Potence Ladder",
  "family": "dovecote",
  "desc": "The potence ladder turns to every nest hole, squabs counted in the dark.",
  "tempo": 0.92,
  "rules": {
    "objective": "Inside the dovecote the potence ladder rotates on a central post so one keeper can reach every nest hole in the round wall without climbing. Spin it carelessly and you sweep birds off ledges; rush a hole and you miss the second squab behind the first. The second round has more holes occupied and one very territorial cock bird.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D dovecote map geometry in the three.js scene, 6 obstacles, tick 118 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.92, clock 120 s.",
    "special": "Dwell, do not dash: each pad must be held, head staying in the ring while the count fills. Leaving early loses the count for that hole.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:44. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Swing the potence ladder round",
      "hint": "Swing the potence ladder round - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Count squabs hole by hole",
      "hint": "Count squabs hole by hole - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Ring the young birds legs",
      "hint": "Ring the young birds legs - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Clean the nest boxes out",
      "hint": "Clean the nest boxes out - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Shut the louvre against hawks",
      "hint": "Shut the louvre against hawks - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "dovecote",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011253-snake-dovecote-potence-ladder",
    "🕊️ Snake Dovecote Potence Ladder",
    "The potence ladder turns to every nest hole, squabs counted in the dark.",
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
