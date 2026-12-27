// New era handcrafted per-mode rules file, swarm 2026-12-27 17:17.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011229-snake-lunar-distance-sight",
  "label": "🌙 Snake Lunar Distance Sight",
  "family": "lunardistance",
  "desc": "Moon to star angle gives Greenwich time.",
  "tempo": 1.0,
  "rules": {
    "objective": "Measure the angle between the Moon limb and a star, clear it of parallax and refraction, and the almanac turns that cleared distance into Greenwich time. Read the near limb when the table wants the centre and every sight is half a degree wrong, skip clearing and the Moon being close bends the answer. The second sight uses a fainter star low in haze.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D lunardistance map geometry in the three.js scene, 4 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Sight reduction chain: limb correction, parallax clearing and almanac interpolation must all happen in order or the longitude drifts.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 17:17. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bring Moon to star",
      "hint": "Bring Moon to star - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Read the limb",
      "hint": "Read the limb - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Clear parallax",
      "hint": "Clear parallax - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Enter the almanac",
      "hint": "Enter the almanac - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Fix longitude",
      "hint": "Fix longitude - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "lunardistance",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011229-snake-lunar-distance-sight",
    "🌙 Snake Lunar Distance Sight",
    "Moon to star angle gives Greenwich time.",
    106,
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
