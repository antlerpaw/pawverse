// New era handcrafted per-mode rules file, swarm batch 29 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011299-snake-peat-bank-cutting",
  "label": "🟫 Snake Peat Bank Cutting",
  "family": "peatbank",
  "desc": "Cut peat turves, bail the bank water, stack only while the bank stays dry.",
  "tempo": 1.0,
  "rules": {
    "objective": "The peat bank steps down into black water and the snake head is the turf spade. Every cut frees a turf and lets the bank seep faster, so bail the water down before it floods the cuttings, then stack three turves at a time on the dry bank top.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D peatbank map geometry in the three.js scene, 6 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "PEAT BANK: CUT frees one turf and raises the bank water by one. BAIL drops the water by two. STACK banks three turves only while the water is at two or less. Let the water reach five and the bank floods, washing every unstacked turf back into the bog.",
    "study": "New mechanic, no variant and no reskin, swarm batch 29 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bank opened",
      "hint": "Bank opened - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Turves cut",
      "hint": "Turves cut - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Water bailed",
      "hint": "Water bailed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Stack banked",
      "hint": "Stack banked - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "peatbank",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011299-snake-peat-bank-cutting",
    "🟫 Snake Peat Bank Cutting",
    "Cut peat turves, bail the bank water, stack only while the bank stays dry.",
    102,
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
