// New era handcrafted per-mode rules file, swarm 2026-12-27 15:29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011216-snake-parachute-canopy-flare",
  "label": "🪂 Snake Parachute Canopy Flare",
  "family": "canopyflare",
  "desc": "Steer the canopy into wind and flare once, low and late.",
  "tempo": 1.04,
  "rules": {
    "objective": "You descend under a ram-air canopy that always flies forward. Toggle left and right to turn, both toggles together is the flare, and a flare only trades airspeed for lift once before the wing stalls and drops you. Crosswind pushes the landing spot sideways, the target is a small disc, and flaring high wastes the one soft landing you get. Two jumps, the second with stronger crosswind and a smaller disc.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D canopyflare map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 115 s.",
    "special": "One-shot flare energy trade: flare early and stall from height, flare late and pound in, turn into wind to kill ground speed.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Open and check the canopy",
      "hint": "Open and check the canopy - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Turn onto final into wind",
      "hint": "Turn onto final into wind - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Correct crosswind drift",
      "hint": "Correct crosswind drift - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Flare once at knee height",
      "hint": "Flare once at knee height - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Touch down on the disc",
      "hint": "Touch down on the disc - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "canopyflare",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011216-snake-parachute-canopy-flare",
    "🪂 Snake Parachute Canopy Flare",
    "Steer the canopy into wind and flare once, low and late.",
    96,
    5,
    0,
    1,
    1,
    0,
    115,
    14,
    0
  ]
};
