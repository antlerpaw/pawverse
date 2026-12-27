// New era handcrafted per-mode rules file, swarm 2026-12-27 20:36.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011248-snake-icehouse-straw-layers-melt-drain",
  "label": "🧊 Snake Icehouse Straw Layers Melt Drain",
  "family": "icehouse",
  "desc": "Straw between blocks, meltwater drained, winter kept till summer.",
  "tempo": 0.94,
  "rules": {
    "objective": "An icehouse keeps winter into summer by packing blocks tight with straw between every layer, because still air in straw insulates and meltwater, if it pools, melts ice ten times faster than air. Leave a gap and warm air circulates; block the drain and the pit becomes a bath; open the door at noon and you spend a week of ice in an hour. The second winter was milder and the blocks came thin.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D icehouse map geometry in the three.js scene, 5 obstacles, tick 116 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 120 s.",
    "special": "Straw insulation, tight packing and melt drainage: pooled water is the enemy.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:36. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cut and haul the blocks",
      "hint": "Cut and haul the blocks - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bed straw under the first layer",
      "hint": "Bed straw under the first layer - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Pack blocks tight, straw between",
      "hint": "Pack blocks tight, straw between - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Clear the melt drain",
      "hint": "Clear the melt drain - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Seal the door against noon",
      "hint": "Seal the door against noon - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "icehouse",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011248-snake-icehouse-straw-layers-melt-drain",
    "🧊 Snake Icehouse Straw Layers Melt Drain",
    "Straw between blocks, meltwater drained, winter kept till summer.",
    116,
    5,
    0,
    1,
    1,
    0,
    120,
    13,
    0
  ]
};
