// New era handcrafted per-mode rules file, swarm batch 32 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011320-snake-kelp-ash-leach",
  "label": "🌿 Snake Kelp Ash Leach",
  "family": "kelpash",
  "desc": "Gather the kelp, dry it twice, burn it to ash, leach the lye clear.",
  "tempo": 1.02,
  "rules": {
    "objective": "Storm kelp lines the shore and the snake head hauls it to the drying racks. Gather at least two loads, dry the kelp twice until it snaps, burn it down to ash in the pit, then leach the lye clear. A third drying crumbles the kelp to dust.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kelpash map geometry in the three.js scene, 7 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "KELP: GATHER adds a load of storm kelp. DRY cures it, twice to snap-dry and a third drying crumbles it. BURN only takes twice-dried kelp. LEACH banks clear lye only from burned ash.",
    "study": "New mechanic, no variant and no reskin, swarm batch 32 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Kelp gathered",
      "hint": "Kelp gathered - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Kelp dried",
      "hint": "Kelp dried - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Ash burned",
      "hint": "Ash burned - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Lye leached",
      "hint": "Lye leached - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "kelpash",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011320-snake-kelp-ash-leach",
    "🌿 Snake Kelp Ash Leach",
    "Gather the kelp, dry it twice, burn it to ash, leach the lye clear.",
    102,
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
