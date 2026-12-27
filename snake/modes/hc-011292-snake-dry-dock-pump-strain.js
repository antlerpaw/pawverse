// New era handcrafted per-mode rules file, swarm batch 27 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011292-snake-dry-dock-pump-strain",
  "label": "🚢 Snake Dry Dock Pump Strain",
  "family": "drydockpump",
  "desc": "Pump the dry dock down, vent the strain, open the gate dry.",
  "tempo": 1.06,
  "rules": {
    "objective": "The dry dock holds a ship over the blocks and every pump stroke lowers the water while straining the gate timbers. Vent the strain before it cracks, and only open the gate on a dry, calm dock.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D drydockpump map geometry in the three.js scene, 7 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "PUMP AND STRAIN: PUMP drops the water one level and adds one strain, VENT sheds two strain, strain of four cracks the gate and floods the dock back. GATE only opens at water zero with strain at most one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 27 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Caisson seated",
      "hint": "Caisson seated - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Pumps running",
      "hint": "Pumps running - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Strain vented",
      "hint": "Strain vented - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Gate open dry",
      "hint": "Gate open dry - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "drydockpump",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011292-snake-dry-dock-pump-strain",
    "🚢 Snake Dry Dock Pump Strain",
    "Pump the dry dock down, vent the strain, open the gate dry.",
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
