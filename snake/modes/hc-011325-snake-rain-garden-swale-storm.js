// New era handcrafted per-mode rules file, swarm batch 33 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011325-snake-rain-garden-swale-storm",
  "label": "🌧️ Snake Rain Garden Swale Storm",
  "family": "raingarden",
  "desc": "Dig the swale twice, berm the edge, plant the sedges, ride the storm.",
  "tempo": 1.0,
  "rules": {
    "objective": "Storm water sheets off the roof and the snake head is the gardener. Dig the swale twice deep, berm its downhill edge, plant sedges to hold the soil, then let the storm fill it. A storm on bare soil washes the berm away, and a third dig hits clay.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D raingarden map geometry in the three.js scene, 6 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "RAINGARDEN: DIG deepens the swale, twice and a third hits clay. BERM needs dug ground. PLANT needs the berm. STORM banks only planted ground, on bare soil it washes the berm away.",
    "study": "New mechanic, no variant and no reskin, swarm batch 33 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Swale dug",
      "hint": "Swale dug - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Berm raised",
      "hint": "Berm raised - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sedges planted",
      "hint": "Sedges planted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Storm held",
      "hint": "Storm held - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "raingarden",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011325-snake-rain-garden-swale-storm",
    "🌧️ Snake Rain Garden Swale Storm",
    "Dig the swale twice, berm the edge, plant the sedges, ride the storm.",
    100,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
