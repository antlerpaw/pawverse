// New era handcrafted per-mode rules file, swarm batch 58 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011478-snake-rheometer-shear-plate",
  "label": "✨ Snake Rheometer Shear Plate",
  "family": "rheometer",
  "desc": "Load the plate, spin it slow, feel the drag, name the flow.",
  "tempo": 1.16,
  "rules": {
    "objective": "A rheometer shears a sample between plates and reads how it resists; too fast and the edge fractures, throwing the sample out and the reading with it.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D rheometer map geometry in the three.js scene, 8 obstacles, tick 84 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.16, clock 120 s.",
    "special": "RHEOMETER: LOAD x1 SPIN x2 DRAG x1 FLOW x1. LOAD REFUSED - EDGE OVERFILLED. DRAG CLAIMED PAST FRACTURE. NAMED THE SPILL, NOT THE FLOW. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 58 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Plate Loaded Even",
      "hint": "Plate Loaded Even - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Plate Spinning Slow",
      "hint": "Plate Spinning Slow - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Drag Felt Steady",
      "hint": "Drag Felt Steady - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Flow Named True",
      "hint": "Flow Named True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "rheometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011478-snake-rheometer-shear-plate",
    "✨ Snake Rheometer Shear Plate",
    "Load the plate, spin it slow, feel the drag, name the flow.",
    84,
    8,
    8,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
