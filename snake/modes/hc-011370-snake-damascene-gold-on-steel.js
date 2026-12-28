// New era handcrafted per-mode rules file, swarm batch 40 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011370-snake-damascene-gold-on-steel",
  "label": "✨ Snake Damascene Gold On Steel",
  "family": "damascene",
  "desc": "Crosshatch the steel, lay the gold wire, hammer it home, blue the ground.",
  "tempo": 1.06,
  "rules": {
    "objective": "A blued steel plate waits and the snake head is the hammer. Crosshatch three fields of fine teeth into the steel, lay gold wire and leaf over the teeth, hammer it home so the teeth bite and hold, then blue the exposed ground for contrast. Laying gold on smooth steel sheds at the first touch, and blueing before hammering seals loose wire under scale.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D damascene map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "DAMASCENE: HATCH cuts one toothed field, LAY spreads one gold passage. HAMMER needs three laid passages or the gold sheds. BLUE banks a hammered plate and scales over loose wire.",
    "study": "New mechanic, no variant and no reskin, swarm batch 40 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Steel hatched",
      "hint": "Steel hatched - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Gold laid",
      "hint": "Gold laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Wire hammered",
      "hint": "Wire hammered - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Ground blued",
      "hint": "Ground blued - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "damascene",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011370-snake-damascene-gold-on-steel",
    "✨ Snake Damascene Gold On Steel",
    "Crosshatch the steel, lay the gold wire, hammer it home, blue the ground.",
    97,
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
