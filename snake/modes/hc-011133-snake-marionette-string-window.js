// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011133-snake-marionette-string-window",
  "label": "🎎 Snake Marionette String Window",
  "family": "marionette",
  "desc": "Touch all three string pads inside one six second window.",
  "tempo": 1.1,
  "rules": {
    "objective": "Three marionette strings hang over the stage. Touch all three pads inside a single six second window, any order, and the puppet bows. Reach 12 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the marionette layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D marionette map geometry in the three.js scene, 4 obstacles, tick 90 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 90 s.",
    "special": "Simultaneous window, not sequence: order is free but the clock is not, so the route is a triangle you must close before it expires.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011133-snake-marionette-string-window",
    "🎎 Snake Marionette String Window",
    "Touch all three string pads inside one six second window.",
    90,
    4,
    8,
    1,
    1,
    0,
    90,
    12,
    0
  ]
};
