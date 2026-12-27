// New era handcrafted per-mode rules file, swarm batch 34 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011329-snake-solar-still-condensate",
  "label": "☀️ Snake Solar Still Condensate",
  "family": "solarstill",
  "desc": "Fill the brine tray, cover the still, let the sun drip twice, collect it.",
  "tempo": 1.02,
  "rules": {
    "objective": "The snake is the still keeper under a glass cover. Fill the brine tray up to three measures, cover the still, then let the sun evaporate one measure of brine per drip. Two drips of condensate must gather before the cup can be collected, and a fourth measure of brine sloshes over the tray edge and is lost.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D solarstill map geometry in the three.js scene, 6 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "SOLARSTILL: BRINE fills the tray to three, a fourth measure spills. COVER seals only on two or more measures. SUN spends one brine per condensate drip and cracks a dry cover. COLLECT banks after two drips.",
    "study": "New mechanic, no variant and no reskin, swarm batch 34 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Brine tray filled",
      "hint": "Brine tray filled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Still covered",
      "hint": "Still covered - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sun drips twice",
      "hint": "Sun drips twice - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Condensate collected",
      "hint": "Condensate collected - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "solarstill",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011329-snake-solar-still-condensate",
    "☀️ Snake Solar Still Condensate",
    "Fill the brine tray, cover the still, let the sun drip twice, collect it.",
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
