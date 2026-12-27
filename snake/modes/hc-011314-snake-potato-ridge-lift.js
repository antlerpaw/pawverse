// New era handcrafted per-mode rules file, swarm batch 31 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011314-snake-potato-ridge-lift",
  "label": "🥔 Snake Potato Ridge Lift",
  "family": "potatoridge",
  "desc": "Plant the sets, earth up twice, wait for the haulms, lift the ridge clean.",
  "tempo": 1.06,
  "rules": {
    "objective": "Seed potatoes go into the ridge and the snake head is the draw hoe. Plant the sets, earth up twice as the shoots grow so no tuber greens in the light, let the haulms die back, then lift the ridge. Lifting before the haulms die gives green tubers and wastes the row.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D potatoridge map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "POTATO RIDGE: PLANT sets the row. EARTH draws soil up, twice is right and a third buries the shoots. HAULM marks the tops dying back, only after two earthings. LIFT banks the crop only after the haulms, early lifting greens the tubers.",
    "study": "New mechanic, no variant and no reskin, swarm batch 31 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Sets planted",
      "hint": "Sets planted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Ridge earthed",
      "hint": "Ridge earthed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Haulms down",
      "hint": "Haulms down - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Crop lifted",
      "hint": "Crop lifted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "potatoridge",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011314-snake-potato-ridge-lift",
    "🥔 Snake Potato Ridge Lift",
    "Plant the sets, earth up twice, wait for the haulms, lift the ridge clean.",
    106,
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
