// New era handcrafted per-mode rules file, swarm batch 36 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011341-snake-shibori-resist-dye",
  "label": "🟦 Snake Shibori Resist Dye",
  "family": "shibori",
  "desc": "Fold the cloth, bind it twice, dip the indigo twice, unbind the pattern.",
  "tempo": 1.02,
  "rules": {
    "objective": "The snake is the shibori dyer folding cloth so the dye cannot reach every part. The cloth is folded, bound tight twice with string, then dipped in indigo twice, so the bound folds stay pale against the deep blue. A third binding snaps the string and the folds spring open, and dyeing an unbound cloth gives flat colour with no pattern at all.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D shibori map geometry in the three.js scene, 7 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "SHIBORI: FOLD first, BIND twice, a third bind snaps the string. DYE needs two binds and two dips. UNBIND only opens a twice dipped cloth.",
    "study": "New mechanic, no variant and no reskin, swarm batch 36 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cloth folded flat",
      "hint": "Cloth folded flat - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bound twice with string",
      "hint": "Bound twice with string - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Indigo dipped twice",
      "hint": "Indigo dipped twice - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pattern unbound",
      "hint": "Pattern unbound - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "shibori",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011341-snake-shibori-resist-dye",
    "🟦 Snake Shibori Resist Dye",
    "Fold the cloth, bind it twice, dip the indigo twice, unbind the pattern.",
    104,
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
