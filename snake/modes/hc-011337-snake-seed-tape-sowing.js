// New era handcrafted per-mode rules file, swarm batch 35 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011337-snake-seed-tape-sowing",
  "label": "🎞️ Snake Seed Tape Sowing",
  "family": "seedtape",
  "desc": "Dot the paste thrice, press two seeds, fold the tape, sow the row.",
  "tempo": 1.06,
  "rules": {
    "objective": "The snake is the seed tape maker spacing tiny seeds on paper. Paste dots are laid, seeds are pressed into them, then the tape is folded shut and sown in the row so seedlings emerge evenly spaced. A fourth paste dot smears the whole tape.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D seedtape map geometry in the three.js scene, 6 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "SEEDTAPE: PASTE dots to three, a fourth smears the tape. SEED needs two or more dots and presses one seed per visit. FOLD needs two seeds. SOW banks only a folded tape.",
    "study": "New mechanic, no variant and no reskin, swarm batch 35 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Paste dotted thrice",
      "hint": "Paste dotted thrice - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Seeds pressed in",
      "hint": "Seeds pressed in - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Tape folded shut",
      "hint": "Tape folded shut - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Row sown",
      "hint": "Row sown - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "seedtape",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011337-snake-seed-tape-sowing",
    "🎞️ Snake Seed Tape Sowing",
    "Dot the paste thrice, press two seeds, fold the tape, sow the row.",
    98,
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
