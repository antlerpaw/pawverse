// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011108-snake-beehive-pollination",
  "label": "🐝 Snake Beehive Pollination",
  "family": "pollinate",
  "desc": "Carry pollen flower to flower, then bring the load home to the hive.",
  "tempo": 1.04,
  "rules": {
    "objective": "A beehive hangs over the north edge and three giant flowers bloom around the map. Touch a flower to load pollen, carry it to a different flower to pollinate it, and after two pollinations bring the load home to the hive ring. Visiting the same flower twice in a row does nothing, bees have standards. Reach 12 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the pollinate layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pollinate map geometry in the three.js scene, 5 obstacles, tick 92 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 90 s.",
    "special": "A delivery route with memory: flower, other flower, other flower, hive, and the efficient line changes as apples spawn across your route. The pollen load is visible on your head, the herd of deer is not invited, and dropping the route to chase a golden apple is a choice the hive will remember.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011108-snake-beehive-pollination",
    "🐝 Snake Beehive Pollination",
    "Carry pollen flower to flower, then bring the load home to the hive.",
    92,
    5,
    16,
    1,
    1,
    0,
    90,
    12,
    0
  ]
};
