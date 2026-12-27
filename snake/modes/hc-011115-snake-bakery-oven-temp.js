// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011115-snake-bakery-oven-temp",
  "label": "🍞 Snake Bakery Oven Temp",
  "family": "oven",
  "desc": "Charge in the hot ring, bank in the cool ring before you overheat.",
  "tempo": 1.06,
  "rules": {
    "objective": "The bakery oven glows at the north wall. Stand in the hot ring to charge the loaf, then carry the heat to the cool rack ring and bank it before the timer burns. Reach 11 points before the 85 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the oven layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D oven map geometry in the three.js scene, 5 obstacles, tick 90 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 85 s.",
    "special": "Heat is a carried resource with a decay clock: greedy charging overheats and resets, timid trips waste the clock. The snake is the oven mitt, the loaf and the risk.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011115-snake-bakery-oven-temp",
    "🍞 Snake Bakery Oven Temp",
    "Charge in the hot ring, bank in the cool ring before you overheat.",
    90,
    5,
    16,
    1,
    1,
    0,
    85,
    11,
    0
  ]
};
