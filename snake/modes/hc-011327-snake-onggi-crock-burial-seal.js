// New era handcrafted per-mode rules file, swarm batch 33 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011327-snake-onggi-crock-burial-seal",
  "label": "🏺 Snake Onggi Crock Burial Seal",
  "family": "onggi",
  "desc": "Salt the cabbage, pack three layers, seal the onggi, bury it cool.",
  "tempo": 1.04,
  "rules": {
    "objective": "The onggi crock waits by the garden wall and the snake head is the fermenter. Salt the cabbage first, pack it in three tight layers so no air hides, seal the lid, then bury the crock in cool earth. A fourth layer overflows the rim and the pack is wasted.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D onggi map geometry in the three.js scene, 6 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "ONGGI: SALT wilts the cabbage. PACK presses layers, exactly three and a fourth overflows. SEAL needs three layers. BURY banks only a sealed crock.",
    "study": "New mechanic, no variant and no reskin, swarm batch 33 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cabbage salted",
      "hint": "Cabbage salted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Layers packed",
      "hint": "Layers packed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Crock sealed",
      "hint": "Crock sealed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Onggi buried",
      "hint": "Onggi buried - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "onggi",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011327-snake-onggi-crock-burial-seal",
    "🏺 Snake Onggi Crock Burial Seal",
    "Salt the cabbage, pack three layers, seal the onggi, bury it cool.",
    104,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
