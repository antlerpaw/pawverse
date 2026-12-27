// New era handcrafted per-mode rules file, swarm batch 32 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011321-snake-lead-came-glazing",
  "label": "🪟 Snake Lead Came Glazing",
  "family": "leadcame",
  "desc": "Cut the quarrels, stretch the came, solder two joints, putty the panel.",
  "tempo": 0.96,
  "rules": {
    "objective": "The glazing bench holds diamond quarrels and soft lead came, and the snake head is the glazier. Cut at least two quarrels, stretch the came straight, solder two joints where the cames meet, then putty the panel weather-tight. A third soldering melts the came through.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D leadcame map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "LEAD CAME: CUT adds a glass quarrel. STRETCH straightens the came once two quarrels are cut. SOLDER joins the cames, twice for a panel and a third melts through. PUTTY banks only a twice-soldered panel.",
    "study": "New mechanic, no variant and no reskin, swarm batch 32 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Quarrels cut",
      "hint": "Quarrels cut - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Came stretched",
      "hint": "Came stretched - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Joints soldered",
      "hint": "Joints soldered - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Panel puttied",
      "hint": "Panel puttied - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "leadcame",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011321-snake-lead-came-glazing",
    "🪟 Snake Lead Came Glazing",
    "Cut the quarrels, stretch the came, solder two joints, putty the panel.",
    96,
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
