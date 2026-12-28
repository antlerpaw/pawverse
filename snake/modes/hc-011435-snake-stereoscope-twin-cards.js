// New era handcrafted per-mode rules file, swarm batch 51 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011435-snake-stereoscope-twin-cards",
  "label": "✨ Snake Stereoscope Twin Cards",
  "family": "stereoscope",
  "desc": "Mount the left card, mount the right, focus the lenses, fuse the depth.",
  "tempo": 1.0,
  "rules": {
    "objective": "A stereoscope shows each eye a slightly different photograph of the same scene, taken a head-width apart, and the brain fuses the pair into one image with real depth. The left card must go to the left eye and the right to the right, because swapping them inverts the depth, and the lenses focus only once both cards sit in the holder.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D stereoscope map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "STEREOSCOPE: LEFT mounts the left card, RIGHT mounts its twin, FOCUS only sharpens a full holder twice, FUSE banks the depth, two rounds bank 3 bonus points. Focusing an empty holder resets the mount, fusing swapped cards inverts the scene.",
    "study": "New mechanic, no variant and no reskin, swarm batch 51 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Left card mounted",
      "hint": "Left card mounted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Right card mounted",
      "hint": "Right card mounted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Lenses focused",
      "hint": "Lenses focused - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Depth fused",
      "hint": "Depth fused - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "stereoscope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011435-snake-stereoscope-twin-cards",
    "✨ Snake Stereoscope Twin Cards",
    "Mount the left card, mount the right, focus the lenses, fuse the depth.",
    99,
    5,
    8,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
