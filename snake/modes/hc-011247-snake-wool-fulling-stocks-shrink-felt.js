// New era handcrafted per-mode rules file, swarm 2026-12-27 20:36.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011247-snake-wool-fulling-stocks-shrink-felt",
  "label": "🧶 Snake Wool Fulling Stocks Shrink Felt",
  "family": "fullingstocks",
  "desc": "Hammers pound, cloth shrinks, fibres lock into felt.",
  "tempo": 1.04,
  "rules": {
    "objective": "Fulling shrinks woven wool by pounding it wet and warm until the fibres migrate and lock, turning loose cloth into dense felted fabric. Too cold and the fibres stay polite and separate; too long under the stocks and the cloth felts thin at the folds; uneven turning leaves hard and soft stripes. The second piece is finer, greedier for heat, and folds where you least want it.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D fullingstocks map geometry in the three.js scene, 4 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "Heat, moisture and turning: pound evenly or the cloth felts in stripes.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:36. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wet the cloth through",
      "hint": "Wet the cloth through - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Warm the fulling liquor",
      "hint": "Warm the fulling liquor - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Drop the stocks in rhythm",
      "hint": "Drop the stocks in rhythm - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Turn the piece end to end",
      "hint": "Turn the piece end to end - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Stretch on tenterhooks",
      "hint": "Stretch on tenterhooks - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "fullingstocks",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011247-snake-wool-fulling-stocks-shrink-felt",
    "🧶 Snake Wool Fulling Stocks Shrink Felt",
    "Hammers pound, cloth shrinks, fibres lock into felt.",
    104,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
