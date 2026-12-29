// New era handcrafted per-mode rules file, swarm batch 53 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011448-snake-capstan-rope-heave",
  "label": "✨ Snake Capstan Rope Heave",
  "family": "capstan",
  "desc": "Wrap the drum, set the pawl, heave the bars, hold the load fast.",
  "tempo": 1.02,
  "rules": {
    "objective": "A capstan hauls loads no crew could pull straight: the rope wraps several turns round a vertical drum, capstan bars give the crew leverage to turn it, and friction between rope and drum means one hand on the free end holds what the whole crew hauled. The pawl clicking into the ratchet stops the drum unwinding between heaves, and too few wraps let the rope slip instead of grip.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D capstan map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "CAPSTAN: WRAP turns the rope three times, PAWL sets the ratchet, HEAVE only turns a gripped drum, HOLD banks the load, two rounds bank 3 bonus points. Setting the pawl before wrapping locks an empty drum, holding before the heave lets the load run back.",
    "study": "New mechanic, no variant and no reskin, swarm batch 53 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Rope wrapped",
      "hint": "Rope wrapped - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Pawl set",
      "hint": "Pawl set - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Bars heaved",
      "hint": "Bars heaved - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Load held",
      "hint": "Load held - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "capstan",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011448-snake-capstan-rope-heave",
    "✨ Snake Capstan Rope Heave",
    "Wrap the drum, set the pawl, heave the bars, hold the load fast.",
    98,
    5,
    32,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
