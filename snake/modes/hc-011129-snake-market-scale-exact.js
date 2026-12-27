// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011129-snake-market-scale-exact",
  "label": "⚖️ Snake Market Scale Exact",
  "family": "marketscale",
  "desc": "Load weights to hit the target exactly, no more, no less.",
  "tempo": 0.98,
  "rules": {
    "objective": "The market scale wants an exact weight. Three weight pads add 1, 2 and 4, the target changes each round, and overshooting empties the pan. Reach 11 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the marketscale layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D marketscale map geometry in the three.js scene, 4 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 95 s.",
    "special": "Exact-sum puzzle: subset sums with your body as the delivery cart, greedy loading overshoots, plan the combination before you move.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011129-snake-market-scale-exact",
    "⚖️ Snake Market Scale Exact",
    "Load weights to hit the target exactly, no more, no less.",
    100,
    4,
    0,
    1,
    1,
    0,
    95,
    11,
    0
  ]
};
