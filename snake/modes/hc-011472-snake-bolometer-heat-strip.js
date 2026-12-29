// New era handcrafted per-mode rules file, swarm batch 57 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011472-snake-bolometer-heat-strip",
  "label": "✨ Snake Bolometer Heat Strip",
  "family": "bolometer",
  "desc": "Shade the strip, warm it gently, watch the drift, trust the signal.",
  "tempo": 1.15,
  "rules": {
    "objective": "A bolometer measures radiant heat by the resistance change of a blackened strip; it must be shaded to zero first, and a hand near the case drifts the reading like a false signal.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D bolometer map geometry in the three.js scene, 7 obstacles, tick 86 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.15, clock 120 s.",
    "special": "BOLOMETER: SHADE x1 WARM x2 DRIFT x1 SIGNAL x1. SHADE REFUSED - SUN ON THE CASE. DRIFT CLAIMED AS SIGNAL. TRUSTED A HAND, NOT THE HEAT. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 57 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Strip Shaded Zero",
      "hint": "Strip Shaded Zero - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Radiation Warming Slow",
      "hint": "Radiation Warming Slow - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Drift Watched Patient",
      "hint": "Drift Watched Patient - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Signal Trusted True",
      "hint": "Signal Trusted True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "bolometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011472-snake-bolometer-heat-strip",
    "✨ Snake Bolometer Heat Strip",
    "Shade the strip, warm it gently, watch the drift, trust the signal.",
    86,
    7,
    64,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
