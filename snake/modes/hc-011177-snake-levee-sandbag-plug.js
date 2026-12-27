// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011177-snake-levee-sandbag-plug",
  "label": "🌊 Snake Levee Sandbag Plug",
  "family": "levee",
  "desc": "Leaks spring along the levee in sequence, plug each before its timer bursts.",
  "tempo": 1.12,
  "rules": {
    "objective": "A levee wall runs across the 3D arena with a river rising behind it. Leaks spring at marked points along the wall one at a time, each with its own countdown ring shrinking as the jet strengthens. Steer your head onto a leak to sandbag it shut. If a countdown empties, the leak bursts, the river level jumps, and the next leak springs faster. The order is forced by the timers, so the skill is route planning along the wall while your own tail blocks the towpath. Plug six leaks before the river tops the wall. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the levee layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D levee map geometry in the three.js scene, 4 obstacles, tick 95 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.12, clock 95 s.",
    "special": "Deadline queue service: jobs arrive along a line with individual expiry timers, and a missed deadline makes every later job harder, unlike a static target set.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011177-snake-levee-sandbag-plug",
    "🌊 Snake Levee Sandbag Plug",
    "Leaks spring along the levee in sequence, plug each before its timer bursts.",
    95,
    4,
    32,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
