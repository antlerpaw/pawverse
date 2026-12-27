// New era handcrafted per-mode rules file, swarm batch 30 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011310-snake-windpump-sucker-rod",
  "label": "💨 Snake Windpump Sucker Rod",
  "family": "windpump",
  "desc": "Prime the pump, stroke with the wind, mind the tank, draw before it spills.",
  "tempo": 1.06,
  "rules": {
    "objective": "The farm windpump creaks over the borehole and the snake head rides the sucker rod. Prime the leathers first, stroke to lift water into the tank, and draw water off before the tank spills. Stroking an unprimed pump lifts nothing, and a full tank left undrawn wastes the whole lift.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D windpump map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "WINDPUMP: PRIME once, then each STROKE lifts one tank level and wears the prime away after three strokes. TANK at five spills and empties. DRAW banks the water only at three or more levels, so prime, stroke, watch the level, draw in time.",
    "study": "New mechanic, no variant and no reskin, swarm batch 30 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Pump primed",
      "hint": "Pump primed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Rod stroking",
      "hint": "Rod stroking - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Tank filling",
      "hint": "Tank filling - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Water drawn",
      "hint": "Water drawn - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "windpump",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011310-snake-windpump-sucker-rod",
    "💨 Snake Windpump Sucker Rod",
    "Prime the pump, stroke with the wind, mind the tank, draw before it spills.",
    106,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
