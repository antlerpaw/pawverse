// New era handcrafted per-mode rules file, swarm batch 32 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011319-snake-flint-knapping-core",
  "label": "🔪 Snake Flint Knapping Core",
  "family": "flintknap",
  "desc": "Prepare the platform, strike three blades, retouch the edge, haft it fast.",
  "tempo": 1.06,
  "rules": {
    "objective": "The flint core rests on the knapper knee and the snake head is the hammerstone. Prepare a striking platform, strike three clean blades off the core, retouch the edge with pressure flakes, then haft the blade fast. A fourth strike shatters the core.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D flintknap map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "FLINT: PLATFORM prepares the core face. STRIKE detaches a blade, three from one core and a fourth shatters it. RETOUCH needs at least two blades struck. HAFT banks only three blades with a retouched edge.",
    "study": "New mechanic, no variant and no reskin, swarm batch 32 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Platform prepared",
      "hint": "Platform prepared - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Blades struck",
      "hint": "Blades struck - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Edge retouched",
      "hint": "Edge retouched - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Blade hafted",
      "hint": "Blade hafted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "flintknap",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011319-snake-flint-knapping-core",
    "🔪 Snake Flint Knapping Core",
    "Prepare the platform, strike three blades, retouch the edge, haft it fast.",
    106,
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
