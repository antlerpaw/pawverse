// New era handcrafted per-mode rules file, swarm batch 52 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011438-snake-phenakistoscope-mirror-disc",
  "label": "✨ Snake Phenakistoscope Mirror Disc",
  "family": "phenakistoscope",
  "desc": "Paint the ring of frames, cut the slits, face the mirror, spin and watch.",
  "tempo": 1.1,
  "rules": {
    "objective": "A phenakistoscope is a disc with a ring of drawings around its edge and slits cut between them: hold it facing a mirror, spin it, and look through the passing slits at the reflection, where each slit flash freezes the next drawing so the ring dances. The slits must match the frame count exactly, because one extra slit makes the figure drift backwards, and it only works in the mirror, never by looking at the disc itself.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D phenakistoscope map geometry in the three.js scene, 5 obstacles, tick 94 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 120 s.",
    "special": "PHENAKISTOSCOPE: PAINT fills the frame ring four times, SLIT cuts the matching slits twice, MIRROR only faces a finished disc, VIEW banks the dance, two rounds bank 3 bonus points. Cutting slits into an unpainted ring resets the painting, viewing without the mirror shows a blur.",
    "study": "New mechanic, no variant and no reskin, swarm batch 52 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Frames painted",
      "hint": "Frames painted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Slits cut",
      "hint": "Slits cut - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Mirror faced",
      "hint": "Mirror faced - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Dance viewed",
      "hint": "Dance viewed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "phenakistoscope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011438-snake-phenakistoscope-mirror-disc",
    "✨ Snake Phenakistoscope Mirror Disc",
    "Paint the ring of frames, cut the slits, face the mirror, spin and watch.",
    94,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
