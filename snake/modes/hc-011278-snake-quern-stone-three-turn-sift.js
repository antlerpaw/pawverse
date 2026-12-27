// New era handcrafted per-mode rules file, swarm 2026-12-27 21:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011278-snake-quern-stone-three-turn-sift",
  "label": "🌾 Snake Quern Stone Three Turn Sift",
  "family": "quernstone",
  "desc": "Feed the eye, turn three times, sift the meal, feed again.",
  "tempo": 1.02,
  "rules": {
    "objective": "A miller feeds grain into the eye of a hand quern, turns the top stone three times so the meal works outward, then sifts it. Sifting early wastes whole grain, feeding mid-turn jams the stones, and the deer keep queueing with sacks.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D quernstone map geometry in the three.js scene, 5 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "FEED, TURN three times, SIFT: every turn must finish before the sift, feeding while the stone turns jams the quern and resets the batch. Round two grinds more batches.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Grain in the eye",
      "hint": "Grain in the eye - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Stone turning",
      "hint": "Stone turning - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Meal working outward",
      "hint": "Meal working outward - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Sifting the meal",
      "hint": "Sifting the meal - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Flour fine and dry",
      "hint": "Flour fine and dry - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "quernstone",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011278-snake-quern-stone-three-turn-sift",
    "🌾 Snake Quern Stone Three Turn Sift",
    "Feed the eye, turn three times, sift the meal, feed again.",
    108,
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
