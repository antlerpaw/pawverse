// New era handcrafted per-mode rules file, swarm batch 45 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011397-snake-nalbinding-needle-loop",
  "label": "✨ Snake Nalbinding Needle Loop",
  "family": "nalbinding",
  "desc": "Thread the needle, loop the thumb, join the yarn, felt the seam.",
  "tempo": 0.98,
  "rules": {
    "objective": "Nalbinding makes fabric with one blunt needle and short lengths of yarn, each stitch looped through the previous row so the cloth cannot unravel, and the snake head is the nalbinder. Thread three needles, loop stitches off the thumb, join a new length before the old runs out, then felt the seam shut. Joining with no loop started knots the yarn, and felting an open seam just mats the loose ends.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D nalbinding map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "NALBINDING: THREAD loads one needle. LOOP works one thumb loop. JOIN needs three looped rows or the yarn knots. FELT banks a mitten and mats an open seam.",
    "study": "New mechanic, no variant and no reskin, swarm batch 45 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Needle threaded",
      "hint": "Needle threaded - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Thumb loop worked",
      "hint": "Thumb loop worked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Yarn joined",
      "hint": "Yarn joined - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Seam felted",
      "hint": "Seam felted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "nalbinding",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011397-snake-nalbinding-needle-loop",
    "✨ Snake Nalbinding Needle Loop",
    "Thread the needle, loop the thumb, join the yarn, felt the seam.",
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
