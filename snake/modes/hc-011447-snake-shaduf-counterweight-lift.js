// New era handcrafted per-mode rules file, swarm batch 53 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011447-snake-shaduf-counterweight-lift",
  "label": "✨ Snake Shaduf Counterweight Lift",
  "family": "shaduf",
  "desc": "Raise the frame, hang the clay weight, dip the bucket, pour the channel.",
  "tempo": 0.96,
  "rules": {
    "objective": "A shaduf lifts river water with balance, not muscle: a long pole pivots on a frame, a bucket hangs from the long end and a lump of clay counterweight from the short end, so the weight does most of the lifting and the operator only guides the swing. Hang the bucket before the counterweight and the full load stays in the river, because nothing is there to raise it.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D shaduf map geometry in the three.js scene, 4 obstacles, tick 102 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "SHADUF: FRAME raises the pivot twice, WEIGHT hangs the clay lump, BUCKET only dips under a balanced pole, POUR banks the channel water, two rounds bank 3 bonus points. Weighting a frameless pole drops it in the mud, pouring before the dip empties air.",
    "study": "New mechanic, no variant and no reskin, swarm batch 53 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Frame raised",
      "hint": "Frame raised - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Counterweight hung",
      "hint": "Counterweight hung - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Bucket dipped",
      "hint": "Bucket dipped - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Channel poured",
      "hint": "Channel poured - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "shaduf",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011447-snake-shaduf-counterweight-lift",
    "✨ Snake Shaduf Counterweight Lift",
    "Raise the frame, hang the clay weight, dip the bucket, pour the channel.",
    102,
    4,
    1,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
