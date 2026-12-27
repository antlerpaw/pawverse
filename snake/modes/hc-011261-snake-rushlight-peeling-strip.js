// New era handcrafted per-mode rules file, swarm 2026-12-27 21:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011261-snake-rushlight-peeling-strip",
  "label": "🕯️ Snake Rushlight Peeling Strip",
  "family": "rushlight",
  "desc": "Rush peeled to one green strip, dipped in tallow, never snapped.",
  "tempo": 1.08,
  "rules": {
    "objective": "A rushlight is a rush stem peeled down to its pith leaving exactly one strip of green rind to hold it together, then drawn through hot tallow. Peel the last strip off and the pith falls apart; leave two and it will not burn even. One strip, all the way down, is the whole skill.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D rushlight map geometry in the three.js scene, 4 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "One strip left: alternate PEEL and TURN, but every fourth step must be DIP to set the tallow before the pith dries. Peel twice without turning and the strip tears; dip early and the rush goes soggy and the count restarts.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Gather straight rushes",
      "hint": "Gather straight rushes - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Peel down to the pith",
      "hint": "Peel down to the pith - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Leave one green strip",
      "hint": "Leave one green strip - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Draw through hot tallow",
      "hint": "Draw through hot tallow - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Dry the rushlights straight",
      "hint": "Dry the rushlights straight - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "rushlight",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011261-snake-rushlight-peeling-strip",
    "🕯️ Snake Rushlight Peeling Strip",
    "Rush peeled to one green strip, dipped in tallow, never snapped.",
    104,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
