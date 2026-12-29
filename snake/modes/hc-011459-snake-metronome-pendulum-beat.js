// New era handcrafted per-mode rules file, swarm batch 55 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011459-snake-metronome-pendulum-beat",
  "label": "✨ Snake Metronome Pendulum Beat",
  "family": "metronome",
  "desc": "Wind the spring, slide the weight, release the rod, hold the tempo.",
  "tempo": 1.12,
  "rules": {
    "objective": "A metronome is an inverted pendulum with a sliding weight: weight high on the rod swings slow, weight low swings fast, and an escapement ticks each pass so the beat stays even. Release the rod before winding and it dies in a few beats, faster every swing.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D metronome map geometry in the three.js scene, 4 obstacles, tick 92 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.12, clock 120 s.",
    "special": "METRONOME: WIND tensions the spring three turns, WEIGHT only slides true on a wound rod, RELEASE frees the pendulum, TEMPO banks the even beat set true, two rounds bank 3 bonus points. Sliding the weight unwound sets a tempo nothing can hold, holding unreleased counts silence.",
    "study": "New mechanic, no variant and no reskin, swarm batch 55 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Spring wound",
      "hint": "Spring wound - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Weight slid",
      "hint": "Weight slid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Rod released",
      "hint": "Rod released - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Tempo held",
      "hint": "Tempo held - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "metronome",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011459-snake-metronome-pendulum-beat",
    "✨ Snake Metronome Pendulum Beat",
    "Wind the spring, slide the weight, release the rod, hold the tempo.",
    92,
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
