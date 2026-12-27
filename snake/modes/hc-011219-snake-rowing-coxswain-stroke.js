// New era handcrafted per-mode rules file, swarm 2026-12-27 15:29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011219-snake-rowing-coxswain-stroke",
  "label": "🚣 Snake Rowing Coxswain Stroke",
  "family": "coxswain",
  "desc": "Call the catch on the run, keep eight blades together.",
  "tempo": 1.08,
  "rules": {
    "objective": "Eight rowers, one coxswain, and boat speed that pulses every stroke: fast on the drive, checking down on the recovery if blades catch late. Call catch when the puddles say the boat is running, call finish to release together, and raise rate only while run per stroke holds. Rush the slide and the boat checks, drag the rate and the crew next lane walks away. Two pieces, the second into a headwind.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D coxswain map geometry in the three.js scene, 3 obstacles, tick 94 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 110 s.",
    "special": "Stroke cycle timing against boat run: catch placement decides check, rate only pays while run holds.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Settle at base rate",
      "hint": "Settle at base rate - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Watch puddles and run",
      "hint": "Watch puddles and run - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Call catch together",
      "hint": "Call catch together - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Release clean at finish",
      "hint": "Release clean at finish - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Lift rate, hold the run",
      "hint": "Lift rate, hold the run - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "coxswain",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011219-snake-rowing-coxswain-stroke",
    "🚣 Snake Rowing Coxswain Stroke",
    "Call the catch on the run, keep eight blades together.",
    94,
    3,
    0,
    1,
    1,
    0,
    110,
    14,
    0
  ]
};
