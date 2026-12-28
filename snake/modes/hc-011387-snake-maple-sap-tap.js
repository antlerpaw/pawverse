// New era handcrafted per-mode rules file, swarm batch 43 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011387-snake-maple-sap-tap",
  "label": "✨ Snake Maple Sap Tap",
  "family": "mapletap",
  "desc": "Tap the maple, hang the bucket, boil it down, filter the syrup.",
  "tempo": 0.96,
  "rules": {
    "objective": "Maple sap runs only on freeze thaw days and forty buckets boil down to one of syrup, and the snake head is the sugar maker. Tap three maples on the sunny side, hang a bucket under each spile, boil the sap down in a shallow pan, then filter the finished syrup hot. Boiling before three buckets run scorches the pan, and filtering thin sap just bottles sweet water.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D mapletap map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "MAPLE TAP: TAP sets one spile. HANG catches one bucket. BOIL needs three buckets or the pan scorches. FILTER banks true syrup and bottles sweet water.",
    "study": "New mechanic, no variant and no reskin, swarm batch 43 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Maple tapped",
      "hint": "Maple tapped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bucket hung",
      "hint": "Bucket hung - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sap boiled",
      "hint": "Sap boiled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Syrup filtered",
      "hint": "Syrup filtered - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "mapletap",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011387-snake-maple-sap-tap",
    "✨ Snake Maple Sap Tap",
    "Tap the maple, hang the bucket, boil it down, filter the syrup.",
    104,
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
