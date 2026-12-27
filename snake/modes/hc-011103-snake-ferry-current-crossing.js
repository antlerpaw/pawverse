// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011103-snake-ferry-current-crossing",
  "label": "⛴️ Snake Ferry Current Crossing",
  "family": "current",
  "desc": "Three current lanes push sideways. Cross on the ferry bell.",
  "tempo": 1.0,
  "rules": {
    "objective": "A river cuts the 3D map into two banks with three current lanes flowing in alternating directions, marked by drifting foam rings. The ferry bell rings on a schedule: cross from the south dock ring to the north dock ring while the bell window is open and the crossing counts. Outside the window the far dock is just wet wood. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the current layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D current map geometry in the three.js scene, 4 obstacles, tick 92 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 90 s.",
    "special": "The lanes are honest about their push: foam rings drift the way the current flows, fast lane in the middle, slow lanes at the edges. You steer the snake, the river edits your line. Crossing against the middle lane is possible and stupid; crossing with it is fast and lands you near your own tail.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011103-snake-ferry-current-crossing",
    "⛴️ Snake Ferry Current Crossing",
    "Three current lanes push sideways. Cross on the ferry bell.",
    92,
    4,
    1,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
