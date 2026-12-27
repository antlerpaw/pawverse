// New era handcrafted per-mode rules file, swarm 2026-12-27 15:15.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011212-snake-funicular-counterbalance",
  "label": "🚠 Snake Funicular Counterbalance",
  "family": "funicular",
  "desc": "Fill the downhill car water tank so both cars pass without stalling.",
  "tempo": 1.02,
  "rules": {
    "objective": "Two funicular cars share one cable over a hill. The uphill car carries passengers whose weight changes each run; fill or drain the downhill car water tank so the counterweight nearly balances, then release. Too light stalls halfway, too heavy runs away and brakes hard. Balance two runs to bank the layer. Reach 12 points before the 120 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D funicular map geometry in the three.js scene, 4 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "Counterweight matching: set ballast against a hidden load, then commit to the run.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:15. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011212-snake-funicular-counterbalance",
    "🚠 Snake Funicular Counterbalance",
    "Fill the downhill car water tank so both cars pass without stalling.",
    102,
    4,
    0,
    1,
    1,
    0,
    120,
    12,
    0
  ]
};
