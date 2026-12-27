// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011196-snake-sail-tacking-upwind",
  "label": "⛵ Snake Sail Tacking Upwind",
  "family": "tacking",
  "desc": "Zigzag upwind through alternating gates, tack on the pad and trim the sail to the wind.",
  "tempo": 1.02,
  "rules": {
    "objective": "The wind blows straight down the 3D course, so the boat cannot sail at the finish: it must zigzag upwind through alternating left and right gates. The boat sails itself on its current tack; stand on TACK to flip to the other board, too early and you miss the gate, too late and you hit the shore shallows. Stand on TRIM to cycle the sail setting, because the wind strength changes and only the matching trim gives full speed, the wrong trim wallows. Clear three gates and cross the windward line to bank the layer. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tacking map geometry in the three.js scene, 4 obstacles, tick 99 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 115 s.",
    "special": "Upwind tacking geometry: progress to the goal is made by sailing away from it at an angle, with tack timing and sail trim as separate controls.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011196-snake-sail-tacking-upwind",
    "⛵ Snake Sail Tacking Upwind",
    "Zigzag upwind through alternating gates, tack on the pad and trim the sail to the wind.",
    99,
    4,
    2,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
