// New era handcrafted per-mode rules file, swarm batch 37 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011351-snake-nerikomi-clay-pattern",
  "label": "🧱 Snake Nerikomi Clay Pattern",
  "family": "nerikomi",
  "desc": "Stack three clay layers, slice the loaf, press the slab, reveal the pattern.",
  "tempo": 1.02,
  "rules": {
    "objective": "The snake is the nerikomi potter building pattern from coloured clay itself. Three coloured layers are stacked into a loaf, the loaf is sliced so the pattern shows in cross section, the slab is pressed flat, then the pattern is revealed. A fourth layer muddies every colour, slicing early mixes the layers, and pressing before slicing cracks the loaf.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D nerikomi map geometry in the three.js scene, 7 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "NERIKOMI: STACK three layers, a fourth muddies the colours. SLICE needs all three, early slicing mixes them. PRESS needs the slice, early pressing cracks the loaf. REVEAL only shows a pressed slab.",
    "study": "New mechanic, no variant and no reskin, swarm batch 37 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Layers stacked",
      "hint": "Layers stacked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Loaf sliced",
      "hint": "Loaf sliced - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Slab pressed",
      "hint": "Slab pressed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pattern revealed",
      "hint": "Pattern revealed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "nerikomi",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011351-snake-nerikomi-clay-pattern",
    "🧱 Snake Nerikomi Clay Pattern",
    "Stack three clay layers, slice the loaf, press the slab, reveal the pattern.",
    104,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
