// New era handcrafted per-mode rules file, swarm batch 40 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011365-snake-guilloche-engine-turning",
  "label": "✨ Snake Guilloche Engine Turning",
  "family": "guilloche",
  "desc": "Chuck the dial, set the rosette, cut the wave, enamel over it.",
  "tempo": 1,
  "rules": {
    "objective": "A rose engine waits and the snake head is the cutter. Chuck the silver dial blank true, set the rosette cam for the wave you want, cut three engine turned passes that overlap without doubling, then flood translucent enamel over the pattern. Cutting before the rosette is set wanders, and enamelling a single pass hides nothing worth hiding.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D guilloche map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1, clock 120 s.",
    "special": "GUILLOCHE: CHUCK mounts one dial blank, ROSETTE sets one cam phase. CUT needs three set phases or the wave doubles back on itself. ENAMEL banks a three pass dial and drowns a single pass in flat colour.",
    "study": "New mechanic, no variant and no reskin, swarm batch 40 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Dial chucked",
      "hint": "Dial chucked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Rosette set",
      "hint": "Rosette set - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Wave cut",
      "hint": "Wave cut - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Enamel flooded",
      "hint": "Enamel flooded - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "guilloche",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011365-snake-guilloche-engine-turning",
    "✨ Snake Guilloche Engine Turning",
    "Chuck the dial, set the rosette, cut the wave, enamel over it.",
    100,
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
