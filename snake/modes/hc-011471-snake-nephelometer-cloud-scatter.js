// New era handcrafted per-mode rules file, swarm batch 57 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011471-snake-nephelometer-cloud-scatter",
  "label": "✨ Snake Nephelometer Cloud Scatter",
  "family": "nephelometer",
  "desc": "Darken the box, send the beam, catch the scatter, judge the haze.",
  "tempo": 1.08,
  "rules": {
    "objective": "A nephelometer shines a beam through sampled air and measures light scattered sideways by particles; stray room light or a fogged window reads as haze that is not there.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D nephelometer map geometry in the three.js scene, 6 obstacles, tick 92 ms, flags 4 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "NEPHELOMETER: DARK x1 BEAM x2 SCATTER x1 HAZE x1. DARK REFUSED - LID AJAR. SCATTER CLAIMED IN ROOM LIGHT. JUDGED THE WINDOW, NOT THE AIR. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 57 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Box Darkened Sealed",
      "hint": "Box Darkened Sealed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Beam Sent Straight",
      "hint": "Beam Sent Straight - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Scatter Caught Sideways",
      "hint": "Scatter Caught Sideways - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Haze Judged True",
      "hint": "Haze Judged True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "nephelometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011471-snake-nephelometer-cloud-scatter",
    "✨ Snake Nephelometer Cloud Scatter",
    "Darken the box, send the beam, catch the scatter, judge the haze.",
    92,
    6,
    4,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
