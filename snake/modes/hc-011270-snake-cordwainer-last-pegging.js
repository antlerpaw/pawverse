// New era handcrafted per-mode rules file, swarm 2026-12-27 21:39.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011270-snake-cordwainer-last-pegging",
  "label": "🥾 Snake Cordwainer Last Pegging",
  "family": "lastpeg",
  "desc": "Wooden pegs pin the sole to the last, more pegs every shoe.",
  "tempo": 0.98,
  "rules": {
    "objective": "A cordwainer pegs a sole onto the last with wooden pegs, trimming the edge flush and burnishing it smooth before the next shoe. Every shoe wants one more peg than the last, so the count climbs while the deer queue barefoot at the bench.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D lastpeg map geometry in the three.js scene, 4 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "LAST starts a shoe, then PEG exactly as many times as the shoe number asks, TRIM, BURNISH: trimming early or pegging past the count splits the sole and resets the shoe. Round two pegs more shoes.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:39. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Sole on the last",
      "hint": "Sole on the last - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Peg the count",
      "hint": "Peg the count - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Trim flush",
      "hint": "Trim flush - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Burnish smooth",
      "hint": "Burnish smooth - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Shoe off the last",
      "hint": "Shoe off the last - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "lastpeg",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011270-snake-cordwainer-last-pegging",
    "🥾 Snake Cordwainer Last Pegging",
    "Wooden pegs pin the sole to the last, more pegs every shoe.",
    112,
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
