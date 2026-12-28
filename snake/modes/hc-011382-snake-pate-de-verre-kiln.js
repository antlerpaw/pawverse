// New era handcrafted per-mode rules file, swarm batch 42 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011382-snake-pate-de-verre-kiln",
  "label": "✨ Snake Pate De Verre Kiln",
  "family": "patedeverre",
  "desc": "Grind the frit, pack the mould, fire it low, devest the cast.",
  "tempo": 1.06,
  "rules": {
    "objective": "Crushed glass frit is packed into a mould and fired just enough to sinter, and the snake head is the kiln hand. Grind three measures of frit to sugar, pack the mould layer by layer, fire it low so the grains fuse but keep their sparkle, then devest the cast from its mould. Firing before three layers are packed slumps the mould, and devesting unfired frit crumbles back to sand.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D patedeverre map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "PATE DE VERRE: GRIND makes one frit measure. PACK layers one measure. FIRE needs three layers or the mould slumps. DEVEST banks a fired cast and crumbles an unfired one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 42 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Frit ground",
      "hint": "Frit ground - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Mould packed",
      "hint": "Mould packed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Kiln fired",
      "hint": "Kiln fired - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Cast devested",
      "hint": "Cast devested - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "patedeverre",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011382-snake-pate-de-verre-kiln",
    "✨ Snake Pate De Verre Kiln",
    "Grind the frit, pack the mould, fire it low, devest the cast.",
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
