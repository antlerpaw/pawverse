// New era handcrafted per-mode rules file, swarm batch 32 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011317-snake-coracle-pitch-seal",
  "label": "🛶 Snake Coracle Pitch Seal",
  "family": "coraclepitch",
  "desc": "Weave the willow frame, stretch the hide, pitch it twice, launch it dry.",
  "tempo": 1.0,
  "rules": {
    "objective": "The willow coracle frame sits on the riverbank and the snake head is the boatwright. Weave the frame first, stretch the hide over it, pitch the seams twice so no water creeps in, then launch it dry. A third coat of pitch cracks as it cools and the hull is wasted.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D coraclepitch map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "CORACLE: WEAVE builds the willow frame. STRETCH only holds over a woven frame. PITCH seals the hide, twice for a dry hull and a third coat cracks it. LAUNCH banks only a twice-pitched coracle.",
    "study": "New mechanic, no variant and no reskin, swarm batch 32 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Frame woven",
      "hint": "Frame woven - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Hide stretched",
      "hint": "Hide stretched - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Hull pitched",
      "hint": "Hull pitched - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Coracle launched",
      "hint": "Coracle launched - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "coraclepitch",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011317-snake-coracle-pitch-seal",
    "🛶 Snake Coracle Pitch Seal",
    "Weave the willow frame, stretch the hide, pitch it twice, launch it dry.",
    100,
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
