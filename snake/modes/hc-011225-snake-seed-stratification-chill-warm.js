// New era handcrafted per-mode rules file, swarm 2026-12-27 15:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011225-snake-seed-stratification-chill-warm",
  "label": "🌱 Snake Seed Stratification Chill Warm",
  "family": "seedstrat",
  "desc": "Cold weeks first, then warmth, moisture in window.",
  "tempo": 0.94,
  "rules": {
    "objective": "Some seeds refuse spring until they have counted winter: cold moist weeks break dormancy, and warmth before the chill is finished just rots them. Too dry and the chill does not register, too wet and mould wins. Chill first, keep moisture in the window, then warm and sow. Second species needs a longer chill and a drier bed.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D seedstrat map geometry in the three.js scene, 3 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 120 s.",
    "special": "Ordered dormancy breaking: chill must precede warmth, moisture window gates whether chill counts at all.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Moisten the medium",
      "hint": "Moisten the medium - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Chill the weeks",
      "hint": "Chill the weeks - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Check for mould",
      "hint": "Check for mould - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Warm the tray",
      "hint": "Warm the tray - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Sow at first root",
      "hint": "Sow at first root - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "seedstrat",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011225-snake-seed-stratification-chill-warm",
    "🌱 Snake Seed Stratification Chill Warm",
    "Cold weeks first, then warmth, moisture in window.",
    110,
    3,
    0,
    1,
    1,
    0,
    120,
    13,
    0
  ]
};
