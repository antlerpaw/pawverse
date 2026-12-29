// New era handcrafted per-mode rules file, swarm batch 55 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011455-snake-anemometer-cup-rotor",
  "label": "✨ Snake Anemometer Cup Rotor",
  "family": "anemometer",
  "desc": "Free the cups, face the vane, time the turns, read the wind.",
  "tempo": 1.04,
  "rules": {
    "objective": "A cup anemometer spins three hollow cups on arms around a vertical spindle; the wind pushes the open side harder than the rounded back, so the rotor turns at a rate tied to wind speed, and counting turns over a timed run gives the speed. A seized bearing or a vane left across the wind makes the count lie low.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D anemometer map geometry in the three.js scene, 4 obstacles, tick 97 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "ANEMOMETER: CUPS frees and oils the three cups, VANE only swings true once the rotor turns, TIME starts the counting window, READ banks the turn count set true, two rounds bank 3 bonus points. Timing before the vane settles counts a gust, reading untimed guesses the wind.",
    "study": "New mechanic, no variant and no reskin, swarm batch 55 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cups freed",
      "hint": "Cups freed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Vane faced",
      "hint": "Vane faced - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Turns timed",
      "hint": "Turns timed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Wind read",
      "hint": "Wind read - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "anemometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011455-snake-anemometer-cup-rotor",
    "✨ Snake Anemometer Cup Rotor",
    "Free the cups, face the vane, time the turns, read the wind.",
    97,
    4,
    2,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
