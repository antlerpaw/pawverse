// New era handcrafted per-mode rules file, swarm batch 28 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011294-snake-survey-chain-sag-correction",
  "label": "⛓️ Snake Survey Chain Sag Correction",
  "family": "chainmeasure",
  "desc": "Lay five survey chains, tension out the sag, correct the measure true.",
  "tempo": 0.98,
  "rules": {
    "objective": "The survey line crosses the field in five chain lengths and every length laid sags under its own weight. Tension pulls sag out two units at a time, but tensioning a chain with no sag snaps it, and only a corrected line counts.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D chainmeasure map geometry in the three.js scene, 6 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "SAG CORRECTION: CHAIN lays a length and adds one sag, TENSION removes two sag but snaps the line if sag is already zero, CORRECT only closes at five chains with sag at most one. Sag of four drags a chain back.",
    "study": "New mechanic, no variant and no reskin, swarm batch 28 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Line pinned",
      "hint": "Line pinned - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Chains laid",
      "hint": "Chains laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sag tensioned out",
      "hint": "Sag tensioned out - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Measure corrected",
      "hint": "Measure corrected - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "chainmeasure",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011294-snake-survey-chain-sag-correction",
    "⛓️ Snake Survey Chain Sag Correction",
    "Lay five survey chains, tension out the sag, correct the measure true.",
    98,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
