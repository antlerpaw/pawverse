// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011170-snake-roundabout-gap-yield",
  "label": "🔄 Snake Roundabout Gap Yield",
  "family": "roundabout",
  "desc": "Yield at the entry, take the gap, exit opposite without cutting a car.",
  "tempo": 1.08,
  "rules": {
    "objective": "Deer cars circulate the 3D roundabout and never stop. Wait at the south entry, judge the gap, then cross the circulating lane to the island and out the north exit. Entering while a car bears down on your crossing cuts it off and sends you back to the entry with the traffic denser. A clean entry, island touch and north exit is one lap of the junction. Drive two clean crossings. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the roundabout layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D roundabout map geometry in the three.js scene, 5 obstacles, tick 95 ms, flags 9 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 95 s.",
    "special": "Gap acceptance against continuous traffic: the hazard is a moving stream with holes in it, and the decision is when to commit, not where to stand.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011170-snake-roundabout-gap-yield",
    "🔄 Snake Roundabout Gap Yield",
    "Yield at the entry, take the gap, exit opposite without cutting a car.",
    95,
    5,
    9,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
