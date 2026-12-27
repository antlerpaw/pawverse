// New era handcrafted per-mode rules file, swarm 2026-12-27 15:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011223-snake-pulley-zdrag-rescue-haul",
  "label": "🪢 Snake Pulley Z-Drag Rescue Haul",
  "family": "zdrag",
  "desc": "Haul, reset the prusik, mind the anchor load.",
  "tempo": 0.98,
  "rules": {
    "objective": "A Z-drag trades rope for force: three rope parts share the load, but friction eats the ideal advantage and every haul stroke is short, so the prusik must be reset before the system runs out of travel. Hauling without resetting slips the load back, and the anchor sees the load plus your pull, so a second anchor is cheap insurance. Second load is heavier and the edge friction worse.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D zdrag map geometry in the three.js scene, 4 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Mechanical advantage versus friction, finite haul stroke with prusik reset, anchor load is load plus pull.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Build the Z",
      "hint": "Build the Z - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Set the prusik",
      "hint": "Set the prusik - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Haul the stroke",
      "hint": "Haul the stroke - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Reset before travel ends",
      "hint": "Reset before travel ends - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Share the anchor",
      "hint": "Share the anchor - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "zdrag",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011223-snake-pulley-zdrag-rescue-haul",
    "🪢 Snake Pulley Z-Drag Rescue Haul",
    "Haul, reset the prusik, mind the anchor load.",
    106,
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
