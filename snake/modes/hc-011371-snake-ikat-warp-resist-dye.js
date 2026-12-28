// New era handcrafted per-mode rules file, swarm batch 41 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011371-snake-ikat-warp-resist-dye",
  "label": "✨ Snake Ikat Warp Resist Dye",
  "family": "ikat",
  "desc": "Bind the warp bundles, dye the exposed thread, unbind, weave the blur true.",
  "tempo": 1.0,
  "rules": {
    "objective": "The pattern is dyed into the warp before any cloth exists and the snake head is the binding hand. Bind three warp bundles tight where the motif must stay pale, dye the exposed thread between the bindings, unbind only when three dyed bundles are ready, then weave so the feathered edges align into the motif. Dyeing unbound warp floods the whole skein one colour, and weaving before unbinding locks the bindings into the cloth.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D ikat map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "IKAT: BIND wraps one warp bundle. DYE colours one bound bundle. UNBIND needs three dyed bundles or the dye floods the motif. WEAVE banks an unbound warp and tangles a still bound one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 41 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Warp bound",
      "hint": "Warp bound - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Thread dyed",
      "hint": "Thread dyed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Bindings cut",
      "hint": "Bindings cut - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Motif woven",
      "hint": "Motif woven - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "ikat",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011371-snake-ikat-warp-resist-dye",
    "✨ Snake Ikat Warp Resist Dye",
    "Bind the warp bundles, dye the exposed thread, unbind, weave the blur true.",
    100,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
