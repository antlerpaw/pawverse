// New era handcrafted per-mode rules file, swarm 2026-12-27 20:44.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011255-snake-smokehouse-kipper-hang",
  "label": "🐟 Snake Smokehouse Kipper Hang",
  "family": "kipperhang",
  "desc": "Split herring hang head down, smoke cold and slow, never hot.",
  "tempo": 0.98,
  "rules": {
    "objective": "Kippers are cold smoked, never cooked: herring split flat, briefly salted, hung head down on tenterhooks while oak smoke drifts cool for hours. Let the fire flare and the fish cooks, drips and spoils; hang them touching and the smoke never reaches the middle. The second batch is bigger and the wind keeps worrying the flue.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kipperhang map geometry in the three.js scene, 5 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Strict order, no mercy: one wrong pad sends the whole batch back to SPLIT, like a flared fire ruining the hang.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:44. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Split the herring butterfly flat",
      "hint": "Split the herring butterfly flat - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Salt the flesh side briefly",
      "hint": "Salt the flesh side briefly - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Hang head down on tenters",
      "hint": "Hang head down on tenters - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Light the cold smoke low",
      "hint": "Light the cold smoke low - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Rest the kippers overnight",
      "hint": "Rest the kippers overnight - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "kipperhang",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011255-snake-smokehouse-kipper-hang",
    "🐟 Snake Smokehouse Kipper Hang",
    "Split herring hang head down, smoke cold and slow, never hot.",
    110,
    5,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
