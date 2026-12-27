// New era handcrafted per-mode rules file, swarm 2026-12-27 17:17.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011227-snake-tide-gauge-stilling-well",
  "label": "🌊 Snake Tide Gauge Stilling Well",
  "family": "tidegauge",
  "desc": "Damp the swell, read the mean sea level.",
  "tempo": 0.98,
  "rules": {
    "objective": "A float in a stilling well should ignore every wave and report only the tide. Narrow the intake orifice and the well lags behind a rising tide, open it and chop writes false metres into the chart. Zero the gauge against the benchmark, damp until the float settles, then log the mean over a full swell train. The second tide rises faster and carries harbour wake on top.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tidegauge map geometry in the three.js scene, 4 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Coupled damping and lag: orifice size trades wave noise against tide lag, and a zero offset poisons every reading until re-benchmarked.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 17:17. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Zero to benchmark",
      "hint": "Zero to benchmark - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Set the orifice",
      "hint": "Set the orifice - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Watch the float settle",
      "hint": "Watch the float settle - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Log the mean",
      "hint": "Log the mean - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Check the datum",
      "hint": "Check the datum - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tidegauge",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011227-snake-tide-gauge-stilling-well",
    "🌊 Snake Tide Gauge Stilling Well",
    "Damp the swell, read the mean sea level.",
    110,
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
