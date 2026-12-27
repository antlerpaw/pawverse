// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011166-snake-wildfire-firebreak-backburn",
  "label": "🔥 Snake Wildfire Firebreak Backburn",
  "family": "firebreak",
  "desc": "Light the windward firebreak line before the fire front reaches it.",
  "tempo": 1.12,
  "rules": {
    "objective": "A fire front crawls south toward the village and the wind picks one of three lines as the only line that will hold. Race to that line pad and light the backburn before the front reaches it: the blackened strip starves the fire and stops it cold. Lighting any other line just wastes the moment while the front keeps crawling, and if the front crosses the windward line the village scorches and the wind shifts. Hold two fronts. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the firebreak layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D firebreak map geometry in the three.js scene, 4 obstacles, tick 97 ms, flags 9 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.12, clock 95 s.",
    "special": "Preemptive line defence against a moving front: the correct line is chosen by wind, the deadline is spatial, and wrong lines do not pause the fire.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011166-snake-wildfire-firebreak-backburn",
    "🔥 Snake Wildfire Firebreak Backburn",
    "Light the windward firebreak line before the fire front reaches it.",
    97,
    4,
    9,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
