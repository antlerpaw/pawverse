// New era handcrafted per-mode rules file, swarm 2026-12-27 21:39.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011273-snake-horn-comb-tooth-cutting",
  "label": "🪮 Snake Horn Comb Tooth Cutting",
  "family": "horncomb",
  "desc": "Horn split, teeth sawn coarse then fine, polished bright.",
  "tempo": 0.96,
  "rules": {
    "objective": "A comb maker splits heated horn flat, saws the teeth coarse, refines them fine, then polishes the comb until the grain glows. Fine before coarse tears the teeth out, polish before fine seals the scratches in, and the deer all want their manes done.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D horncomb map geometry in the three.js scene, 4 obstacles, tick 114 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "SPLIT, COARSE, FINE, POLISH in strict order per comb: any pad out of order snaps teeth and resets the comb. Each full cycle finishes one comb. Round two cuts more combs.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:39. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Split the horn flat",
      "hint": "Split the horn flat - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Coarse teeth sawn",
      "hint": "Coarse teeth sawn - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Fine teeth refined",
      "hint": "Fine teeth refined - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Polish to a glow",
      "hint": "Polish to a glow - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Comb through the mane",
      "hint": "Comb through the mane - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "horncomb",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011273-snake-horn-comb-tooth-cutting",
    "🪮 Snake Horn Comb Tooth Cutting",
    "Horn split, teeth sawn coarse then fine, polished bright.",
    114,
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
