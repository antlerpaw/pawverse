// New era handcrafted per-mode rules file, night swarm 2026-12-27 14:55.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011206-snake-falconry-lure-recall",
  "label": "🦅 Snake Falconry Lure Recall",
  "family": "falconry",
  "desc": "Swing the lure in widening circles and call the falcon down only on the low pass.",
  "tempo": 1.1,
  "rules": {
    "objective": "A falcon circles high and your head swings a lure on a cord. Stand on SWING to widen the lure circle and draw the bird lower, stand on STILL to let it climb again. The falcon stoops only when the lure passes low and slow in front of it: call on CALL during that window and it lands on the glove, call while it is high and it ignores you and climbs. Three clean recalls, each from a higher circle, bank the layer. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D falconry map geometry in the three.js scene, 2 obstacles, tick 94 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 115 s.",
    "special": "Orbit phase window: control a circling lure radius, then trigger inside a moving window.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27 14:55. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011206-snake-falconry-lure-recall",
    "🦅 Snake Falconry Lure Recall",
    "Swing the lure in widening circles and call the falcon down only on the low pass.",
    94,
    2,
    0,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
