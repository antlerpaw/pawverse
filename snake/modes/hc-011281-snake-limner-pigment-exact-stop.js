// New era handcrafted per-mode rules file, swarm batch 26 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011281-snake-limner-pigment-exact-stop",
  "label": "🎨 Snake Limner Pigment Exact Stop",
  "family": "pigmentstop",
  "desc": "Grind pigment to the exact count, then stop. One turn over grits the colour.",
  "tempo": 0.98,
  "rules": {
    "objective": "A limner grinds pigment on the slab, counting muller turns, and must stop on the exact count for the colour. One turn over and the pigment turns gritty and grey, and the deer keep licking the slab.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pigmentstop map geometry in the three.js scene, 4 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "EXACT STOP: GRIND adds one turn, STOP only banks the colour when the count is exactly the target shown. Grinding past the target grits the pigment and resets the slab. Round two grinds finer colours.",
    "study": "New mechanic, no variant and no reskin, swarm batch 26 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Slab charged",
      "hint": "Slab charged - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Grinding counted",
      "hint": "Grinding counted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Exact stop",
      "hint": "Exact stop - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Colour true",
      "hint": "Colour true - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pigmentstop",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011281-snake-limner-pigment-exact-stop",
    "🎨 Snake Limner Pigment Exact Stop",
    "Grind pigment to the exact count, then stop. One turn over grits the colour.",
    98,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
