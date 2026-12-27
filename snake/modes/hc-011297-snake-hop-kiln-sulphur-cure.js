// New era handcrafted per-mode rules file, swarm batch 28 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011297-snake-hop-kiln-sulphur-cure",
  "label": "🌿 Snake Hop Kiln Sulphur Cure",
  "family": "hopcure",
  "desc": "Load the hop kiln, sulphur the cones, cool before they scorch, bale dry.",
  "tempo": 0.96,
  "rules": {
    "objective": "Green hops heap on the kiln floor over a sulphur fire and the cure is a heat budget. Each sulphur burn cures one stage and adds two heat, cooling vents two heat, and five heat scorches the whole load back to green.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D hopcure map geometry in the three.js scene, 7 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "SULPHUR CURE: LOAD fills the kiln, SULPHUR cures one of three stages and adds two heat, COOL vents two heat, BALE only closes at three cures with heat at most one. Heat of five scorches the load empty.",
    "study": "New mechanic, no variant and no reskin, swarm batch 28 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Kiln loaded",
      "hint": "Kiln loaded - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Sulphur burning",
      "hint": "Sulphur burning - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Cones cooling",
      "hint": "Cones cooling - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Hops baled",
      "hint": "Hops baled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "hopcure",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011297-snake-hop-kiln-sulphur-cure",
    "🌿 Snake Hop Kiln Sulphur Cure",
    "Load the hop kiln, sulphur the cones, cool before they scorch, bale dry.",
    96,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
