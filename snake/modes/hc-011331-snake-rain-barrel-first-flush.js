// New era handcrafted per-mode rules file, swarm batch 34 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011331-snake-rain-barrel-first-flush",
  "label": "🛢️ Snake Rain Barrel First Flush",
  "family": "rainbarrel",
  "desc": "Arm the diverter, flush the roof, fill the barrel, draw twice, seal it.",
  "tempo": 1.04,
  "rules": {
    "objective": "The snake is the rain keeper under the gutter. The first flush diverter must be armed before rain, and the first rain only washes roof grit into the diverter, it never reaches the barrel. Clean rain after that fills the barrel three measures deep, a fourth measure overflows the rim, and two draws from the tap must be taken before the barrel is sealed for the dry week.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D rainbarrel map geometry in the three.js scene, 7 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "RAINBARREL: DIVERTER arms first, unarmed rain fouls the barrel. The first armed RAIN flushes the roof and fills nothing, later rain fills to three and a fourth overflows. TAP draws one measure per visit. SEAL banks after two draws.",
    "study": "New mechanic, no variant and no reskin, swarm batch 34 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Diverter armed",
      "hint": "Diverter armed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Roof flushed clean",
      "hint": "Roof flushed clean - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Barrel drawn twice",
      "hint": "Barrel drawn twice - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Barrel sealed",
      "hint": "Barrel sealed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "rainbarrel",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011331-snake-rain-barrel-first-flush",
    "🛢️ Snake Rain Barrel First Flush",
    "Arm the diverter, flush the roof, fill the barrel, draw twice, seal it.",
    100,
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
