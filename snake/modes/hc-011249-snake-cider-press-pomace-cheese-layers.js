// New era handcrafted per-mode rules file, swarm 2026-12-27 20:36.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011249-snake-cider-press-pomace-cheese-layers",
  "label": "🍎 Snake Cider Press Pomace Cheese Layers",
  "family": "ciderpress",
  "desc": "Pomace cheeses stacked, pressure slow, juice runs clear.",
  "tempo": 0.98,
  "rules": {
    "objective": "A cider press stacks milled pomace in cloth-wrapped cheeses between racks, then squeezes slowly so juice finds channels out instead of sealing the outer layer into an impermeable skin. Rush the screw and the cheese bursts sideways; stack uneven and the pile leans and shears; press too little and the pomace keeps a third of the juice. The second pressing is drier, slower and less forgiving.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D ciderpress map geometry in the three.js scene, 4 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Cheese stacking, rack alignment and slow pressure: rush and the pile bursts.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 20:36. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Mill the apples to pomace",
      "hint": "Mill the apples to pomace - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Wrap cheeses in cloth",
      "hint": "Wrap cheeses in cloth - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Stack racks level",
      "hint": "Stack racks level - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Turn the screw slowly",
      "hint": "Turn the screw slowly - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Rest, then press again",
      "hint": "Rest, then press again - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "ciderpress",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011249-snake-cider-press-pomace-cheese-layers",
    "🍎 Snake Cider Press Pomace Cheese Layers",
    "Pomace cheeses stacked, pressure slow, juice runs clear.",
    110,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
