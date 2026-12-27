// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011111-snake-volcano-vent-glider",
  "label": "🌋 Snake Volcano Vent Glider",
  "family": "vent",
  "desc": "Ride the thermal vents in rising order to reach the summit ring.",
  "tempo": 1.12,
  "rules": {
    "objective": "A volcano cone dominates the map with three thermal vents on its slopes, low, middle and high, each marked by a rising smoke column and a ring. Cross the vent rings in rising order while each vent is blowing and the thermals carry you to the summit ring. Out of order, the mountain shrugs and the sequence resets. Reach 12 points before the 85 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the vent layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D vent map geometry in the three.js scene, 5 obstacles, tick 86 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.12, clock 85 s.",
    "special": "Altitude as a sequence: the vents blow in a rolling pattern, so the route is a climb timed against the mountain breathing. The summit ring only pays right after the high vent, and your tail coiled on the slope is still a hazard with a view.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011111-snake-volcano-vent-glider",
    "🌋 Snake Volcano Vent Glider",
    "Ride the thermal vents in rising order to reach the summit ring.",
    86,
    5,
    32,
    1,
    1,
    0,
    85,
    12,
    0
  ]
};
