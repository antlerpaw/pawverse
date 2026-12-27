// New era handcrafted per-mode rules file, swarm batch 35 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011340-snake-bokashi-bran-ferment",
  "label": "🪣 Snake Bokashi Bran Ferment",
  "family": "bokashi",
  "desc": "Layer scraps twice, dust the bran, press and seal, drain the tea.",
  "tempo": 1.04,
  "rules": {
    "objective": "The snake is the bokashi keeper fermenting kitchen scraps without air. Two scrap layers are dusted with inoculated bran, pressed down and sealed, then the fermented tea is drained from the tap. A third scrap layer sours the bucket and the ferment restarts.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D bokashi map geometry in the three.js scene, 9 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "BOKASHI: SCRAPS layer twice, a third layer sours the bucket. BRAN needs scraps down first. SEAL needs two layers and bran. DRAIN banks only a sealed ferment.",
    "study": "New mechanic, no variant and no reskin, swarm batch 35 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Scraps layered twice",
      "hint": "Scraps layered twice - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bran dusted on",
      "hint": "Bran dusted on - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Bucket pressed and sealed",
      "hint": "Bucket pressed and sealed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Tea drained",
      "hint": "Tea drained - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "bokashi",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011340-snake-bokashi-bran-ferment",
    "🪣 Snake Bokashi Bran Ferment",
    "Layer scraps twice, dust the bran, press and seal, drain the tea.",
    108,
    9,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
