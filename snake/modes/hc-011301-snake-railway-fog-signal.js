// New era handcrafted per-mode rules file, swarm batch 29 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011301-snake-railway-fog-signal",
  "label": "🚂 Snake Railway Fog Signal",
  "family": "fogsignal",
  "desc": "Place three fog detonators and light the lamp before the train arrives.",
  "tempo": 1.04,
  "rules": {
    "objective": "Fog swallows the railway cutting and the snake head is the platelayer. A train is eight actions away and closing with everything you do, so clip three detonators to the rail head, light the hand lamp and wave the driver down before the distance runs out.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D fogsignal map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "FOG SIGNAL: every pad you touch brings the train one step closer from eight. PLACE three detonators, LIGHT the lamp, then WAVE to bank the warning. If the train arrives first it passes unprotected and the whole warning must be laid again.",
    "study": "New mechanic, no variant and no reskin, swarm batch 29 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Fog thickening",
      "hint": "Fog thickening - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Detonators placed",
      "hint": "Detonators placed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Lamp lit",
      "hint": "Lamp lit - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Train warned",
      "hint": "Train warned - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "fogsignal",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011301-snake-railway-fog-signal",
    "🚂 Snake Railway Fog Signal",
    "Place three fog detonators and light the lamp before the train arrives.",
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
