// New era handcrafted per-mode rules file, swarm batch 56 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011461-snake-theremin-antenna-field",
  "label": "✨ Snake Theremin Antenna Field",
  "family": "theremin",
  "desc": "Warm the tubes, raise the pitch hand, close the volume loop, sing untouched.",
  "tempo": 1.04,
  "rules": {
    "objective": "A theremin is played without touch: one hand near the pitch rod bends the oscillator beat note, the other near the volume loop swells or chokes it, and the player body itself is part of the antenna capacitance, so leaning in is already a note.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D theremin map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "THEREMIN: WARM x2 PITCH x1 VOLUME x1 SING x1. WARM REFUSED - COLD TUBES DRIFT. TOUCHED THE ROD AND KILLED IT. VOLUME BEFORE PITCH IS A HUM. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 56 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Tubes Glowing Steady",
      "hint": "Tubes Glowing Steady - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Pitch Hand Found",
      "hint": "Pitch Hand Found - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Volume Loop Open",
      "hint": "Volume Loop Open - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Note Sung Untouched",
      "hint": "Note Sung Untouched - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "theremin",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011461-snake-theremin-antenna-field",
    "✨ Snake Theremin Antenna Field",
    "Warm the tubes, raise the pitch hand, close the volume loop, sing untouched.",
    96,
    5,
    16,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
