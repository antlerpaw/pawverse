// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011168-snake-avalanche-probe-search",
  "label": "🏔️ Snake Avalanche Probe Search",
  "family": "avalanche",
  "desc": "Probe the snow grid, read warmer or colder, dig only on the exact cell.",
  "tempo": 0.96,
  "rules": {
    "objective": "A buried beacon pulses somewhere under a four by four snow grid. Steer onto a cell to probe it: the probe reports the Manhattan distance to the beacon, warmer or colder than your last probe, never the direction. Narrow the search like a rescue team, then dig on the exact cell. Digging a wrong cell collapses your probe line and the beacon relocates. Find two beacons. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the avalanche layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D avalanche map geometry in the three.js scene, 4 obstacles, tick 105 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 110 s.",
    "special": "Hot and cold search with distance-only feedback: every probe is information, the optimal line is a narrowing argument, and the dig is a commitment you make only when the logic closes.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011168-snake-avalanche-probe-search",
    "🏔️ Snake Avalanche Probe Search",
    "Probe the snow grid, read warmer or colder, dig only on the exact cell.",
    105,
    4,
    2,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
