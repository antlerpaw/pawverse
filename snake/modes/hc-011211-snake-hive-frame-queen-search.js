// New era handcrafted per-mode rules file, swarm 2026-12-27 15:15.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011211-snake-hive-frame-queen-search",
  "label": "🐝 Snake Hive Frame Queen Search",
  "family": "hiveframe",
  "desc": "Inspect frames in order, smoke little, find the queen before the hive boils.",
  "tempo": 0.96,
  "rules": {
    "objective": "Six hive frames stand in a row and the queen hides on one. Inspect frames in order from the outside in; each puff of smoke calms the bees but too much smoke drives the queen one frame deeper. Agitation rises with every frame lifted. Find the queen twice, the second hive hotter, to bank the layer. Reach 13 points before the 125 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D hiveframe map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 125 s.",
    "special": "Search with a resource that moves the target: smoke calms but relocates the queen.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:15. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011211-snake-hive-frame-queen-search",
    "🐝 Snake Hive Frame Queen Search",
    "Inspect frames in order, smoke little, find the queen before the hive boils.",
    106,
    5,
    0,
    1,
    1,
    0,
    125,
    13,
    0
  ]
};
