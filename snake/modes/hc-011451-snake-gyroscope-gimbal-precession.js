// New era handcrafted per-mode rules file, swarm batch 54 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011451-snake-gyroscope-gimbal-precession",
  "label": "✨ Snake Gyroscope Gimbal Precession",
  "family": "gyroscope",
  "desc": "Spin the rotor, free the gimbals, tilt the frame, watch it precess.",
  "tempo": 1.1,
  "rules": {
    "objective": "A gyroscope keeps its spin axis pointing one way: a heavy rotor spun fast inside nested gimbal rings resists being turned, and a torque applied to the frame makes the axis precess at right angles to the push instead of toppling. A slow rotor has no stiffness to hold, and locked gimbals turn the whole instrument into a plain top.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D gyroscope map geometry in the three.js scene, 4 obstacles, tick 93 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 120 s.",
    "special": "GYROSCOPE: SPIN winds the rotor three times, GIMBAL frees the nested rings, TILT only torques a spinning freed rotor, PRECESS banks the right angle drift, two rounds bank 3 bonus points. Freeing gimbals before spin drops a dead wheel, tilting a slow rotor just topples it.",
    "study": "New mechanic, no variant and no reskin, swarm batch 54 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Rotor spun",
      "hint": "Rotor spun - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Gimbals freed",
      "hint": "Gimbals freed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Frame tilted",
      "hint": "Frame tilted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Precession watched",
      "hint": "Precession watched - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "gyroscope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011451-snake-gyroscope-gimbal-precession",
    "✨ Snake Gyroscope Gimbal Precession",
    "Spin the rotor, free the gimbals, tilt the frame, watch it precess.",
    93,
    4,
    8,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
