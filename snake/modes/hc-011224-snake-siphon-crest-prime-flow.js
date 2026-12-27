// New era handcrafted per-mode rules file, swarm 2026-12-27 15:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011224-snake-siphon-crest-prime-flow",
  "label": "💧 Snake Siphon Crest Prime Flow",
  "family": "siphonhead",
  "desc": "Prime the tube, keep the crest low, flow by head.",
  "tempo": 1.02,
  "rules": {
    "objective": "A siphon flows because the outlet sits lower than the source surface, not because the tube is magic: raise the crest too high and the column breaks, leave air in the tube and nothing starts at all. Prime it fully, keep the crest modest, then open the outlet and let head difference set the rate. Second tank sits lower, so the same crest now cavitates.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D siphonhead map geometry in the three.js scene, 4 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "Head difference drives flow, crest height breaks the column, unprimed air blocks the start entirely.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Fill the tube",
      "hint": "Fill the tube - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Cap both ends",
      "hint": "Cap both ends - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Set the crest",
      "hint": "Set the crest - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Open the outlet",
      "hint": "Open the outlet - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Watch the head",
      "hint": "Watch the head - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "siphonhead",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011224-snake-siphon-crest-prime-flow",
    "💧 Snake Siphon Crest Prime Flow",
    "Prime the tube, keep the crest low, flow by head.",
    102,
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
