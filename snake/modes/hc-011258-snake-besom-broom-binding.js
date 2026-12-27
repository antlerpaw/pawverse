// New era handcrafted per-mode rules file, swarm 2026-12-27 21:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011258-snake-besom-broom-binding",
  "label": "🧹 Snake Besom Broom Binding",
  "family": "besombind",
  "desc": "Birch twigs bound round the handle, each binding held tighter.",
  "tempo": 1.04,
  "rules": {
    "objective": "A besom is birch twigs tied round a hazel handle in bundles, compressed hard before the binding cord goes on, because a loose besom sheds its twigs on the first yard it sweeps. Each binding must be held compressed longer than the last as the bundle grows fatter and fights back.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D besombind map geometry in the three.js scene, 4 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "Hold to compress, longer each time: stand on BIND and keep the head there while the twigs settle. The first binding holds 0.8 seconds, then 1.2, then 1.6. Leave early and that binding springs loose, but finished bindings stay tied.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cut birch twigs straight",
      "hint": "Cut birch twigs straight - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bundle round the handle",
      "hint": "Bundle round the handle - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Compress the first binding",
      "hint": "Compress the first binding - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Bind tighter, hold longer",
      "hint": "Bind tighter, hold longer - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Trim the besom fan flat",
      "hint": "Trim the besom fan flat - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "besombind",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011258-snake-besom-broom-binding",
    "🧹 Snake Besom Broom Binding",
    "Birch twigs bound round the handle, each binding held tighter.",
    108,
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
