// New era handcrafted per-mode rules file, swarm batch 29 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011300-snake-ice-harvest-saw-channel",
  "label": "🧊 Snake Ice Harvest Saw Channel",
  "family": "iceharvest",
  "desc": "Saw the channel round a block, hook it, haul twice, store it in sawdust.",
  "tempo": 0.98,
  "rules": {
    "objective": "The frozen pond is marked in squares and the snake head is the ice saw. Saw three sides of a block free, hook it before it drifts, haul it exactly twice up the channel and store it in the sawdust house before a third haul cracks it.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D iceharvest map geometry in the three.js scene, 7 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "ICE HARVEST: SAW three times to free a block, HOOK to catch it, HAUL exactly twice along the channel, then STORE. A third haul cracks the block on the ramp and the square is lost, so count the hauls out loud.",
    "study": "New mechanic, no variant and no reskin, swarm batch 29 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Channel sawn",
      "hint": "Channel sawn - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Block hooked",
      "hint": "Block hooked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Block hauled",
      "hint": "Block hauled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Block stored",
      "hint": "Block stored - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "iceharvest",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011300-snake-ice-harvest-saw-channel",
    "🧊 Snake Ice Harvest Saw Channel",
    "Saw the channel round a block, hook it, haul twice, store it in sawdust.",
    98,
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
