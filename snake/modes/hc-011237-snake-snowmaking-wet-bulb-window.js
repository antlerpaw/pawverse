// New era handcrafted per-mode rules file, swarm 2026-12-27 18:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011237-snake-snowmaking-wet-bulb-window",
  "label": "❄️ Snake Snowmaking Wet-Bulb Window",
  "family": "snowmaking",
  "desc": "Wet-bulb cold plus hang time makes snow.",
  "tempo": 1.06,
  "rules": {
    "objective": "Snow guns spray water into cold air and droplets must freeze before they land: the wet-bulb temperature, not the dry thermometer, sets whether that is possible, more water makes more snow only while droplets still freeze, and wind steals hang time. Push water in marginal air and you make slush or rain. The second night warms up and the window narrows.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D snowmaking map geometry in the three.js scene, 4 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "Wet-bulb window: water flow, nucleation and hang time trade snow volume against slush.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 18:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Read the wet bulb",
      "hint": "Read the wet bulb - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Nucleate the droplets",
      "hint": "Nucleate the droplets - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Set water to air ratio",
      "hint": "Set water to air ratio - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Aim for hang time",
      "hint": "Aim for hang time - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Groom the fresh snow",
      "hint": "Groom the fresh snow - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "snowmaking",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011237-snake-snowmaking-wet-bulb-window",
    "❄️ Snake Snowmaking Wet-Bulb Window",
    "Wet-bulb cold plus hang time makes snow.",
    102,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
