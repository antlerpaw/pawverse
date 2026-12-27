// New era handcrafted per-mode rules file, swarm 2026-12-27 21:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011260-snake-net-mending-mesh-gauge",
  "label": "🕸️ Snake Net Mending Mesh Gauge",
  "family": "netmend",
  "desc": "Torn meshes rebuilt knot by knot round the gauge stick.",
  "tempo": 1.02,
  "rules": {
    "objective": "Mending a fishing net means rebuilding torn meshes at exactly the gauge of the rest, knot by knot with needle and twine, working row by row so the sheet hangs square. Skip a mesh and the hole grows under load; the mender counts meshes, not wishes, and the deer keep tangling the far corner.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D netmend map geometry in the three.js scene, 6 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "Skip-one counting: the next torn mesh is always two pads ahead, wrapping round the four pads, so the route jumps MESH1 to MESH3 to MESH1 the other way as rows alternate direction. Touch the mesh between and the twine tangles back to the row start.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Hang the net to dry",
      "hint": "Hang the net to dry - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Find the torn meshes",
      "hint": "Find the torn meshes - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Knot round the gauge",
      "hint": "Knot round the gauge - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Work the row square",
      "hint": "Work the row square - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Shake the sheet out true",
      "hint": "Shake the sheet out true - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "netmend",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011260-snake-net-mending-mesh-gauge",
    "🕸️ Snake Net Mending Mesh Gauge",
    "Torn meshes rebuilt knot by knot round the gauge stick.",
    110,
    6,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
