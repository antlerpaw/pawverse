// New era handcrafted per-mode rules file, swarm batch 44 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011392-snake-rush-seat-weave",
  "label": "✨ Snake Rush Seat Weave",
  "family": "rushseat",
  "desc": "Soak the rushes, twist them tight, weave the seat, beat it level.",
  "tempo": 1.02,
  "rules": {
    "objective": "A rush seat is woven from twisted cattail leaves around a chair frame, corner by corner, and the snake head is the seat weaver. Soak three rush bundles until supple, twist each into a tight strand, weave the strands round the rails, then beat the seat level and firm. Weaving dry rush snaps it, and beating before the weave closes opens gaps at the corners.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D rushseat map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "RUSH SEAT: SOAK softens one rush bundle. TWIST spins one strand tight. WEAVE needs three twisted strands or corners gap. BEAT banks a firm seat and splits dry rush.",
    "study": "New mechanic, no variant and no reskin, swarm batch 44 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Rushes soaked",
      "hint": "Rushes soaked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Strands twisted",
      "hint": "Strands twisted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Seat woven",
      "hint": "Seat woven - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Seat beaten level",
      "hint": "Seat beaten level - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "rushseat",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011392-snake-rush-seat-weave",
    "✨ Snake Rush Seat Weave",
    "Soak the rushes, twist them tight, weave the seat, beat it level.",
    99,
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
