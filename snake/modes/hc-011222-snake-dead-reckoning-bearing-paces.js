// New era handcrafted per-mode rules file, swarm 2026-12-27 15:54.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011222-snake-dead-reckoning-bearing-paces",
  "label": "🧭 Snake Dead Reckoning Bearing Paces",
  "family": "deadreckon",
  "desc": "Declination, bearing and slope-shortened paces to the cache.",
  "tempo": 0.96,
  "rules": {
    "objective": "No landmarks, only a compass and your legs. Magnetic north is not true north, so the declination must come off the bearing before you walk it, and uphill paces are shorter than flat paces, so the same count covers less ground. Error compounds with distance: a small bearing mistake is metres at the cache. Second leg has opposite declination and a steeper slope.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D deadreckon map geometry in the three.js scene, 5 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "Dead reckoning error compounding: declination correction plus slope pace shortening, both flip sign or size in round two.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:54. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Set declination",
      "hint": "Set declination - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Take the bearing",
      "hint": "Take the bearing - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Count the paces",
      "hint": "Count the paces - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Correct for slope",
      "hint": "Correct for slope - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Walk the leg",
      "hint": "Walk the leg - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "deadreckon",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011222-snake-dead-reckoning-bearing-paces",
    "🧭 Snake Dead Reckoning Bearing Paces",
    "Declination, bearing and slope-shortened paces to the cache.",
    108,
    5,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
