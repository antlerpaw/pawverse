// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011110-snake-subway-switchyard",
  "label": "🚇 Snake Subway Switchyard",
  "family": "switchyard",
  "desc": "Throw the switches so the train reaches the lit platform.",
  "tempo": 1.0,
  "rules": {
    "objective": "A little subway train loops the yard on a schedule, and two switch levers decide which platform it serves. The lit platform sign shows the target: throw switches with your head before the train arrives so the route matches, and the arrival pays. Wrong route, the train serves the dark platform and everyone pretends not to notice. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the switchyard layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D switchyard map geometry in the three.js scene, 6 obstacles, tick 94 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 90 s.",
    "special": "Route planning under a timetable: each lever toggles one junction, the target platform changes every arrival, and the levers are far enough apart that you cannot camp both. Your body across the tracks is scenery, the train is polite, the tail still kills you though.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011110-snake-subway-switchyard",
    "🚇 Snake Subway Switchyard",
    "Throw the switches so the train reaches the lit platform.",
    94,
    6,
    32,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
