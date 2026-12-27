// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011139-snake-fallow-field-rotation",
  "label": "🌾 Snake Fallow Field Rotation",
  "family": "fallow",
  "desc": "Harvest rested fields only, tired soil spoils the streak.",
  "tempo": 1.0,
  "rules": {
    "objective": "Four fields ring the farmyard. Harvesting a rested field banks progress but tires that soil for the next two harvests, so you must rotate across the farm instead of camping the nearest plot. Harvesting tired soil spoils the streak and rests everything. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the fallow layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D fallow map geometry in the three.js scene, 3 obstacles, tick 98 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 100 s.",
    "special": "Rest-cooldown scheduling: every harvest changes which fields are legal next, the greedy nearest field is usually the wrong one.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011139-snake-fallow-field-rotation",
    "🌾 Snake Fallow Field Rotation",
    "Harvest rested fields only, tired soil spoils the streak.",
    98,
    3,
    1,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};
