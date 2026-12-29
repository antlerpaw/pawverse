// New era handcrafted per-mode rules file, swarm batch 54 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011450-snake-manometer-liquid-column",
  "label": "✨ Snake Manometer Liquid Column",
  "family": "manometer",
  "desc": "Fill the U tube, zero the meniscus, open the tap, read the height.",
  "tempo": 1.06,
  "rules": {
    "objective": "A liquid manometer measures pressure with a U tube: gas pressure pushes one liquid surface down and the other up, and the difference in height between the two menisci is the pressure, read against a scale. Air bubbles trapped in the bend fake the reading, and opening the tap before zeroing leaves no baseline to measure from.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D manometer map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "MANOMETER: FILL charges the U tube, ZERO levels both menisci twice, TAP only admits pressure over a zeroed column, READ banks the height difference, two rounds bank 3 bonus points. Zeroing an empty tube levels air, reading before the tap opens reports yesterday pressure.",
    "study": "New mechanic, no variant and no reskin, swarm batch 54 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "U tube filled",
      "hint": "U tube filled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Meniscus zeroed",
      "hint": "Meniscus zeroed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Tap opened",
      "hint": "Tap opened - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Height read",
      "hint": "Height read - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "manometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011450-snake-manometer-liquid-column",
    "✨ Snake Manometer Liquid Column",
    "Fill the U tube, zero the meniscus, open the tap, read the height.",
    96,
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
