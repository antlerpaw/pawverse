// New era handcrafted per-mode rules file, swarm batch 39 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011362-snake-tarkashi-wire-inlay",
  "label": "✨ Snake Tarkashi Wire Inlay",
  "family": "tarkashi",
  "desc": "Score the wood, press brass wire in, sand it level, oil the grain.",
  "tempo": 1.02,
  "rules": {
    "objective": "A sheesham box lid and brass wire wait and the snake head is the chisel. Score three channels in the wood, press wire into each score, sand the surface level, and oil the grain. Pressing wire into unscored wood splits the lid, and oiling before sanding raises a fuzzy nap that hides the pattern.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tarkashi map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "TARKASHI: SCORE cuts one channel, PRESS seats wire in one scored channel. SAND needs three pressed wires or it rounds the loose ends. OIL banks a sanded inlay and fuzzes an unsanded one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 39 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Channels scored",
      "hint": "Channels scored - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Wire pressed",
      "hint": "Wire pressed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sanded level",
      "hint": "Sanded level - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Grain oiled",
      "hint": "Grain oiled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tarkashi",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011362-snake-tarkashi-wire-inlay",
    "✨ Snake Tarkashi Wire Inlay",
    "Score the wood, press brass wire in, sand it level, oil the grain.",
    102,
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
