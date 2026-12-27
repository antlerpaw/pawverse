// New era handcrafted per-mode rules file, swarm 2026-12-27 15:29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011215-snake-espresso-extraction-dial-in",
  "label": "☕ Snake Espresso Extraction Dial-In",
  "family": "espresso",
  "desc": "Dial grind and dose so the shot lands in the yield window.",
  "tempo": 0.98,
  "rules": {
    "objective": "Two beans, two dial-ins. Grind finer slows the flow, a bigger dose raises resistance too, and the pump only runs while you hold the brew pad, so yield in the cup is flow integrated over time, not a timer you watch. Land 36 grams in 25 to 32 seconds of pump time: sour and thin if it gushes, bitter and choked if it drips. The second bean is fresher and degasses, so the same settings run faster and must be re-dialed.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D espresso map geometry in the three.js scene, 4 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Coupled extraction: grind and dose both move flow, yield integrates flow, stop window is mass plus time together.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Purge and weigh the dose",
      "hint": "Purge and weigh the dose - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Grind finer or coarser",
      "hint": "Grind finer or coarser - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Start the pump and watch flow",
      "hint": "Start the pump and watch flow - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Stop inside the yield window",
      "hint": "Stop inside the yield window - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Re-dial for the fresher bean",
      "hint": "Re-dial for the fresher bean - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "espresso",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011215-snake-espresso-extraction-dial-in",
    "☕ Snake Espresso Extraction Dial-In",
    "Dial grind and dose so the shot lands in the yield window.",
    104,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
