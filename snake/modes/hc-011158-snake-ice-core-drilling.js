// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011158-snake-ice-core-drilling",
  "label": "🧊 Snake Ice Core Drilling",
  "family": "icecore",
  "desc": "Hold the drill to sink, stop inside the target ice layer, extract.",
  "tempo": 0.94,
  "rules": {
    "objective": "Stand on the drill pad and the auger sinks through coloured ice layers. Leave the pad to stop inside the glowing target layer, then go to the extract pad to lift the core out whole. Drill past the layer and the core cracks, extract too shallow and it crumbles. Two whole cores and the climate record is read. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the icecore layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D icecore map geometry in the three.js scene, 4 obstacles, tick 103 ms, flags 3 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 110 s.",
    "special": "Hold-to-sink depth control with a stop band and a separate extract step.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011158-snake-ice-core-drilling",
    "🧊 Snake Ice Core Drilling",
    "Hold the drill to sink, stop inside the target ice layer, extract.",
    103,
    4,
    3,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
