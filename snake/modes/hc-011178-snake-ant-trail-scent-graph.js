// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011178-snake-ant-trail-scent-graph",
  "label": "🐜 Snake Ant Trail Scent Graph",
  "family": "anttrail",
  "desc": "Follow the strongest pheromone at each fork to walk the graph from nest to food.",
  "tempo": 0.94,
  "rules": {
    "objective": "A graph of scent nodes spreads over the 3D ground from the nest mound to a food crumb. At each fork, three candidate nodes glow with pheromone strength, shown by ring brightness, and only the strongest scent continues the true trail to the food. Steer onto a node to commit to it. The right node lays fresh scent and the next fork lights up. A wrong node is a faded side trail: its scent evaporates, you are sent back to the fork, and the remaining scents dim a little, so brute force guessing erases the signal. Walk the full trail from nest to food twice, with the trail re-routed between walks. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the anttrail layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D anttrail map geometry in the three.js scene, 6 obstacles, tick 106 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 115 s.",
    "special": "Gradient following on a graph with signal decay: each step is a local strongest-signal choice, and wrong choices degrade the very signal you need for the next choice.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011178-snake-ant-trail-scent-graph",
    "🐜 Snake Ant Trail Scent Graph",
    "Follow the strongest pheromone at each fork to walk the graph from nest to food.",
    106,
    6,
    16,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
