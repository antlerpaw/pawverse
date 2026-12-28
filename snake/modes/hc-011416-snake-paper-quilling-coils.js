// New era handcrafted per-mode rules file, swarm batch 48 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011416-snake-paper-quilling-coils",
  "label": "✨ Snake Paper Quilling Coils",
  "family": "quilling",
  "desc": "Roll the strips, pinch the teardrops, glue the coils, mount the scroll.",
  "tempo": 1.02,
  "rules": {
    "objective": "Paper quilling rolls narrow strips into tight coils, pinches them into teardrops and scrolls, and glues the shapes edge-on into filigree pictures, and the snake head is the slotted tool. Roll three strip sets, pinch the shapes, glue the coils, then mount the scrollwork. Pinching unrolled strips creases them flat, and mounting unglued coils scatters them across the card.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D quilling map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "QUILLING: ROLL winds one strip set. PINCH shapes one coil. GLUE needs three pinched shapes or the glue floods loose paper. MOUNT banks a filigree scroll and scatters unglued coils.",
    "study": "New mechanic, no variant and no reskin, swarm batch 48 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Strips rolled",
      "hint": "Strips rolled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Teardrops pinched",
      "hint": "Teardrops pinched - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Coils glued",
      "hint": "Coils glued - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Scroll mounted",
      "hint": "Scroll mounted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "quilling",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011416-snake-paper-quilling-coils",
    "✨ Snake Paper Quilling Coils",
    "Roll the strips, pinch the teardrops, glue the coils, mount the scroll.",
    98,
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
