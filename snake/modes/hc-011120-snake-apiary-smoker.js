// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011120-snake-apiary-smoker",
  "label": "🐝 Snake Apiary Smoker",
  "family": "smoker",
  "desc": "Puff the smoker pads to calm the hive, then take the honey ring.",
  "tempo": 1.02,
  "rules": {
    "objective": "The hive hums angry at the north fence. Visit the smoker pads to lay down calming puffs, then enter the honey ring while the calm meter lasts. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the smoker layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D smoker map geometry in the three.js scene, 5 obstacles, tick 92 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 90 s.",
    "special": "Calm is a decaying meter you top up at pads: too few puffs and the honey ring refuses you, too many and the clock eats the run. Resource decay, apiary edition.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011120-snake-apiary-smoker",
    "🐝 Snake Apiary Smoker",
    "Puff the smoker pads to calm the hive, then take the honey ring.",
    92,
    5,
    16,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
