// New era handcrafted per-mode rules file, swarm 2026-12-27 21:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011259-snake-wheelwright-tyre-shrinking",
  "label": "🛞 Snake Wheelwright Tyre Shrinking",
  "family": "wheeltyre",
  "desc": "Hot iron tyre dropped on the felloes, quenched before it chars.",
  "tempo": 1.06,
  "rules": {
    "objective": "The wheelwright heats the iron tyre until it expands, drops it over the wooden felloes, then quenches it with water so it shrinks and clamps the whole wheel tight. Too cold and the tyre will not go on; left hot too long and it chars the wood it was meant to save. The window is the whole craft.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D wheeltyre map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "Work inside the heat window: HEAT, DROP, QUENCH in order, but only while the tyre glow is in the bright band. Step on a pad while the iron is dull or white-hot and the tyre sticks half on; wait for the band and move fast.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Measure the felloe circle",
      "hint": "Measure the felloe circle - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Heat the tyre to expand",
      "hint": "Heat the tyre to expand - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Drop it over the wheel",
      "hint": "Drop it over the wheel - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Quench to shrink it tight",
      "hint": "Quench to shrink it tight - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Roll the wheel true",
      "hint": "Roll the wheel true - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "wheeltyre",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011259-snake-wheelwright-tyre-shrinking",
    "🛞 Snake Wheelwright Tyre Shrinking",
    "Hot iron tyre dropped on the felloes, quenched before it chars.",
    106,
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
