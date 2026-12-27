// New era handcrafted per-mode rules file, swarm batch 30 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011305-snake-copperplate-etching-bite",
  "label": "🖋️ Snake Copperplate Etching Bite",
  "family": "etchbite",
  "desc": "Draw through the ground, bite in acid, stop out, print only at depth two or three.",
  "tempo": 1.0,
  "rules": {
    "objective": "The copper plate lies grounded in wax and the snake head is the etching needle. Draw at least two lines, let the acid bite to depth two or three, paint stop-out varnish to protect finished work from one extra bite, and pull the print before a fourth bite fouls every line into one black smear.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D etchbite map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "ETCH BITE: DRAW lays a line through the ground. BITE deepens every open line by one and a fourth bite fouls the plate unless STOPOUT varnish is on, which eats exactly one bite. PRINT banks the plate only with two or more lines at depth two or three, never at depth one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 30 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ground drawn",
      "hint": "Ground drawn - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Acid biting",
      "hint": "Acid biting - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Stopped out",
      "hint": "Stopped out - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Print pulled",
      "hint": "Print pulled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "etchbite",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011305-snake-copperplate-etching-bite",
    "🖋️ Snake Copperplate Etching Bite",
    "Draw through the ground, bite in acid, stop out, print only at depth two or three.",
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
