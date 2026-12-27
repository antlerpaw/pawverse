// New era handcrafted per-mode rules file, swarm batch 33 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011328-snake-tide-mill-pond-gate",
  "label": "🌊 Snake Tide Mill Pond Gate",
  "family": "tidemill",
  "desc": "Flood the pond, shut the gate, grind twice on stored tide, drain it.",
  "tempo": 1.06,
  "rules": {
    "objective": "The tide mill pond fills with the flood and the snake head is the miller. Flood the pond, shut the gate to store the tide, grind twice as the stored water spends itself, then drain the pond for the next tide. A fourth flood overtops the bank and the pond empties.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tidemill map geometry in the three.js scene, 7 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "TIDEMILL: FLOOD raises the pond, a fourth flood overtops the bank. GATE shuts only on a full pond. GRIND spends one stored level per grinding, gate shut. DRAIN banks after two grindings.",
    "study": "New mechanic, no variant and no reskin, swarm batch 33 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Pond flooded",
      "hint": "Pond flooded - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Gate shut",
      "hint": "Gate shut - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Grain ground twice",
      "hint": "Grain ground twice - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pond drained",
      "hint": "Pond drained - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tidemill",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011328-snake-tide-mill-pond-gate",
    "🌊 Snake Tide Mill Pond Gate",
    "Flood the pond, shut the gate, grind twice on stored tide, drain it.",
    106,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
