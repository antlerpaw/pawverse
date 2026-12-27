// New era handcrafted per-mode rules file, night swarm 2026-12-27 14:55.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011204-snake-mycelium-nutrient-trade",
  "label": "🍄 Snake Mycelium Nutrient Trade",
  "family": "mycelium",
  "desc": "Feed the hungry tree through the fungal network and take phosphorus back along another thread.",
  "tempo": 1.04,
  "rules": {
    "objective": "Three trees share one underground fungal network and each glows with what it lacks. Carry sugar from the sunny tree to the shaded one by standing on its root pad, then carry phosphorus from the old stump back to the sapling: the network only moves a nutrient along a thread you have walked, and your own body is the thread. Deliver to the wrong tree and the fungus rejects the trade. Complete the three-way exchange twice, the second time with the sunny tree changed, to bank the layer. Reach 13 points before the 125 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D mycelium map geometry in the three.js scene, 4 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 125 s.",
    "special": "Directed exchange graph: pick up one resource, deliver to a specific node, return with another.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27 14:55. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011204-snake-mycelium-nutrient-trade",
    "🍄 Snake Mycelium Nutrient Trade",
    "Feed the hungry tree through the fungal network and take phosphorus back along another thread.",
    98,
    4,
    0,
    1,
    1,
    0,
    125,
    13,
    0
  ]
};
