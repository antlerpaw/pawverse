// New era handcrafted per-mode rules file, swarm batch 34 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011333-snake-saffron-crocus-harvest",
  "label": "🌸 Snake Saffron Crocus Harvest",
  "family": "saffron",
  "desc": "Chill the corms, sprout them twice, bloom the crocus, pick threads twice.",
  "tempo": 1.08,
  "rules": {
    "objective": "The snake is the saffron picker at dawn. Corms need a cold spell before they sprout, two green shoots must stand before the flower opens, and each open crocus gives its red threads in two careful picks, never one rough grab. A third sprout flops the leaves and the shoots must regrow, and picking a closed bud ruins the flower.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D saffron map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "SAFFRON: CHILL first. SPROUT needs chilled corms, a third shoot flops the leaves. BLOOM needs two shoots. PICK needs an open bloom and banks on the second careful pick.",
    "study": "New mechanic, no variant and no reskin, swarm batch 34 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Corms chilled",
      "hint": "Corms chilled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Shoots standing twice",
      "hint": "Shoots standing twice - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Crocus in bloom",
      "hint": "Crocus in bloom - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Threads picked twice",
      "hint": "Threads picked twice - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "saffron",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011333-snake-saffron-crocus-harvest",
    "🌸 Snake Saffron Crocus Harvest",
    "Chill the corms, sprout them twice, bloom the crocus, pick threads twice.",
    96,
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
