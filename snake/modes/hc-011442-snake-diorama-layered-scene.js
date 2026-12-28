// New era handcrafted per-mode rules file, swarm batch 52 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011442-snake-diorama-layered-scene",
  "label": "✨ Snake Diorama Layered Scene",
  "family": "diorama",
  "desc": "Paint the backdrop, stand the layers, shift the light, watch it change.",
  "tempo": 1.0,
  "rules": {
    "objective": "A diorama is a scene built in flat painted layers, backdrop at the rear and cut-out figures standing in front of it, lit so that changing the light changes the picture: front light shows a day scene, light behind the translucent backdrop turns the same layers into night. The layers must stand in depth order with air between them, because figures touching the backdrop lose all parallax, and the light shift only works once every layer is in place.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D diorama map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "DIORAMA: BACKDROP paints the rear cloth, LAYERS stands the cut-outs three times, LIGHT only shifts over a complete scene, VIEW banks the change, two rounds bank 3 bonus points. Standing layers without a backdrop resets the scene, viewing before the shift shows only half the trick.",
    "study": "New mechanic, no variant and no reskin, swarm batch 52 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Backdrop painted",
      "hint": "Backdrop painted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Layers standing",
      "hint": "Layers standing - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Light shifted",
      "hint": "Light shifted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Scene viewed",
      "hint": "Scene viewed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "diorama",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011442-snake-diorama-layered-scene",
    "✨ Snake Diorama Layered Scene",
    "Paint the backdrop, stand the layers, shift the light, watch it change.",
    100,
    5,
    8,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
