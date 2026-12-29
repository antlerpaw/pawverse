// New era handcrafted per-mode rules file, swarm batch 50 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011429-snake-armillary-ring-alignment",
  "label": "✨ Snake Armillary Ring Alignment",
  "family": "armillary",
  "desc": "Align the meridian, tilt to latitude, spin the sphere, read the hour.",
  "tempo": 0.96,
  "rules": {
    "objective": "An armillary sphere models the sky in brass rings: align the meridian ring north, tilt the axis to your latitude, spin the equatorial ring until the sun pointer sits on the ecliptic, then read the hour off the horizon ring. Spinning before the tilt is set models some other town's sky, and reading an unaligned sphere is astrology with extra steps.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D armillary map geometry in the three.js scene, 4 obstacles, tick 103 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "ARMILLARY: ALIGN sets the meridian twice, TILT needs alignment first, SPIN only counts on a tilted axis, READ banks the hour, two rounds bank 3 bonus points. Spinning flat resets the tilt, reading unaligned resets the stage.",
    "study": "New mechanic, no variant and no reskin, swarm batch 50 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Meridian aligned",
      "hint": "Meridian aligned - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Axis tilted",
      "hint": "Axis tilted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sphere spun",
      "hint": "Sphere spun - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Hour read",
      "hint": "Hour read - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "armillary",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011429-snake-armillary-ring-alignment",
    "✨ Snake Armillary Ring Alignment",
    "Align the meridian, tilt to latitude, spin the sphere, read the hour.",
    103,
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
