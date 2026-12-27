// New era handcrafted per-mode rules file, swarm 2026-12-27 20:44.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011252-snake-salt-pan-brine-gradient",
  "label": "🧂 Snake Salt Pan Brine Gradient",
  "family": "saltpan",
  "desc": "Brine walks pan to pan, each step saltier, harvest only when it crusts.",
  "tempo": 0.94,
  "rules": {
    "objective": "Seawater enters the first pan weak and leaves the last as crust: each pan is shallower, warmer and saltier than the one before, and moving brine too early dilutes the whole staircase. Rain undoes a week in an hour, and harvesting wet salt rots the store. The second tide brings weaker water and a hotter sun.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D saltpan map geometry in the three.js scene, 4 obstacles, tick 116 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 120 s.",
    "special": "Sun window: pads only count while the sun phase is high, shown by the judge line. Step in shade and the brine is too weak, wait for the window.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:44. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Flood the intake pan shallow",
      "hint": "Flood the intake pan shallow - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Warm the brine under sun",
      "hint": "Warm the brine under sun - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Move it pan to pan saltier",
      "hint": "Move it pan to pan saltier - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Wait for the crust to form",
      "hint": "Wait for the crust to form - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Rake the crystals dry",
      "hint": "Rake the crystals dry - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "saltpan",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011252-snake-salt-pan-brine-gradient",
    "🧂 Snake Salt Pan Brine Gradient",
    "Brine walks pan to pan, each step saltier, harvest only when it crusts.",
    116,
    4,
    0,
    1,
    1,
    0,
    120,
    13,
    0
  ]
};
