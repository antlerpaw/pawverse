// New era handcrafted per-mode rules file, swarm batch 43 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011386-snake-gold-pan-swirl",
  "label": "✨ Snake Gold Pan Swirl",
  "family": "goldpan",
  "desc": "Dig the gravel, wash the heavies, swirl it down, pick the colour.",
  "tempo": 1.02,
  "rules": {
    "objective": "A pan of river gravel is washed and swirled so the heavy gold sinks and the light sand spills over the lip, and the snake head is the prospector. Dig three pans of gravel from behind a boulder, wash the clay and pebbles out, swirl the heavies down to a black sand crescent, then pick the gold colour from the tail. Swirling unwashed gravel throws the heavies over the lip, and picking before the swirl loses the colour in the sand.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D goldpan map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "GOLD PAN: DIG fills one pan. WASH cleans one pan. SWIRL needs three washed pans or heavies spill. PICK banks the colour and loses an unswirled pan.",
    "study": "New mechanic, no variant and no reskin, swarm batch 43 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Gravel dug",
      "hint": "Gravel dug - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Pan washed",
      "hint": "Pan washed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Heavies swirled",
      "hint": "Heavies swirled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Colour picked",
      "hint": "Colour picked - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "goldpan",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011386-snake-gold-pan-swirl",
    "✨ Snake Gold Pan Swirl",
    "Dig the gravel, wash the heavies, swirl it down, pick the colour.",
    99,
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
