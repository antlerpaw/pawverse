// New era handcrafted per-mode rules file, swarm batch 43 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011385-snake-wet-felt-roll",
  "label": "✨ Snake Wet Felt Roll",
  "family": "feltroll",
  "desc": "Lay the batt, wet it down, roll it tight, full it hard.",
  "tempo": 0.98,
  "rules": {
    "objective": "Loose wool fibres lock into felt with only hot soapy water and rolling, no weaving at all, and the snake head is the felter. Lay three thin batts crosswise so the fibres run every way, wet them down with soapy water, roll the bundle tight a hundred turns, then full the sheet hard until it shrinks firm. Rolling a dry batt scatters the fibres, and fulling before three layers lock tears holes in the sheet.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D feltroll map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "WET FELT: LAY spreads one batt. WET soaks one batt. ROLL needs three wet layers or fibres scatter. FULL banks a firm sheet and tears a loose one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 43 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Batt laid",
      "hint": "Batt laid - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Wool wetted",
      "hint": "Wool wetted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Roll tightened",
      "hint": "Roll tightened - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Felt fulled",
      "hint": "Felt fulled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "feltroll",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011385-snake-wet-felt-roll",
    "✨ Snake Wet Felt Roll",
    "Lay the batt, wet it down, roll it tight, full it hard.",
    102,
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
