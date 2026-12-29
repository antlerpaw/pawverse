// New era handcrafted per-mode rules file, swarm batch 53 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011444-snake-barograph-pressure-trace",
  "label": "✨ Snake Barograph Pressure Trace",
  "family": "barograph",
  "desc": "Wrap the chart, stack the capsules, ink the pen, trace the falling pressure.",
  "tempo": 0.98,
  "rules": {
    "objective": "A barograph writes air pressure by itself: a stack of partly evacuated aneroid capsules squeezes and swells as pressure changes, a lever multiplies that tiny motion, and a pen draws it on paper wrapped round a clockwork drum turning once a week. The trace only means anything if the chart is wrapped before the pen touches it and the drum is already turning, else the line piles into one ink blot.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D barograph map geometry in the three.js scene, 5 obstacles, tick 101 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "BAROGRAPH: CHART wraps the drum twice, CAPSULE stacks the aneroid cells, PEN only inks over a turning chart, TRACE banks the week of weather, two rounds bank 3 bonus points. Inking an unwrapped drum blots the brass, tracing before the pen drops records a flat lie.",
    "study": "New mechanic, no variant and no reskin, swarm batch 53 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Chart wrapped",
      "hint": "Chart wrapped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Capsules stacked",
      "hint": "Capsules stacked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Pen inked",
      "hint": "Pen inked - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pressure traced",
      "hint": "Pressure traced - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "barograph",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011444-snake-barograph-pressure-trace",
    "✨ Snake Barograph Pressure Trace",
    "Wrap the chart, stack the capsules, ink the pen, trace the falling pressure.",
    101,
    5,
    2,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
